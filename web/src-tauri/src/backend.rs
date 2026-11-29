use std::{
    env, fs,
    io::{BufRead, BufReader, Write},
    path::PathBuf,
    process::{Child, Command, Stdio},
    sync::{
        atomic::{AtomicBool, Ordering},
        mpsc::{self, RecvTimeoutError, Sender},
        Mutex,
    },
    thread,
    time::{Duration, Instant},
};

pub type SmokeSignal = Sender<Result<(), String>>;

#[derive(Clone)]
pub struct Credentials {
    pub session: String,
    pub picker: String,
}

pub struct Backend {
    data_dir: PathBuf,
    smoke: Option<SmokeSignal>,
    child: Mutex<Option<BackendProcess>>,
    closing: AtomicBool,
}

impl Backend {
    pub fn new(data_dir: PathBuf, smoke: Option<SmokeSignal>) -> Self {
        Self {
            data_dir,
            smoke,
            child: Mutex::new(None),
            closing: AtomicBool::new(false),
        }
    }

    pub fn directory(&self) -> &std::path::Path {
        &self.data_dir
    }

    pub fn session(&self) -> Result<Credentials, String> {
        let mut child = self
            .child
            .lock()
            .map_err(|_| "Local API state is unavailable.")?;
        if self.closing.load(Ordering::Acquire) {
            return Err("Study Hub is closing.".into());
        }
        if let Some(process) = child.as_mut() {
            if process
                .child
                .try_wait()
                .map_err(|error| error.to_string())?
                .is_none()
            {
                return Ok(process.credentials.clone());
            }
        }
        match BackendProcess::start(&self.data_dir, self.smoke.clone()) {
            Ok(process) => {
                let credentials = process.credentials.clone();
                *child = Some(process);
                Ok(credentials)
            }
            Err(error) => {
                if let Some(signal) = &self.smoke {
                    let _ = signal.send(Err(error.clone()));
                }
                Err(error)
            }
        }
    }

    pub fn shutdown(&self) -> Result<(), String> {
        self.closing.store(true, Ordering::Release);
        if let Some(mut process) = self
            .child
            .lock()
            .map_err(|_| "Local API state is unavailable.")?
            .take()
        {
            process.stop()?;
        }
        Ok(())
    }
}

struct BackendProcess {
    child: Child,
    credentials: Credentials,
}

impl BackendProcess {
    fn start(data_dir: &std::path::Path, smoke: Option<SmokeSignal>) -> Result<Self, String> {
        fs::create_dir_all(data_dir)
            .map_err(|error| format!("Could not open the local workspace. {error}"))?;
        let mut token_bytes = [0; 64];
        getrandom::fill(&mut token_bytes).map_err(|error| error.to_string())?;
        let token: String = token_bytes
            .iter()
            .map(|byte| format!("{byte:02x}"))
            .collect();
        let (session, picker) = token.split_at(64);
        let credentials = Credentials {
            session: session.to_owned(),
            picker: picker.to_owned(),
        };

        let executable = env::current_exe().map_err(|error| error.to_string())?;
        let backend_name = format!("studyhub-backend{}", env::consts::EXE_SUFFIX);
        let mut command = Command::new(executable.with_file_name(backend_name));
        command
            .arg("--data-dir")
            .arg(data_dir)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::inherit());
        if smoke.is_some() {
            command.arg("--smoke");
        }
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            const CREATE_NO_WINDOW: u32 = 0x08000000;
            command.creation_flags(CREATE_NO_WINDOW);
        }
        let child = command
            .spawn()
            .map_err(|error| format!("Could not open the bundled backend. {error}"))?;
        let mut process = Self { child, credentials };

        let stdout = process
            .child
            .stdout
            .take()
            .ok_or("Could not read the backend status.")?;
        let (ready, startup) = mpsc::channel();
        thread::spawn(move || {
            for line in BufReader::new(stdout).lines().map_while(Result::ok) {
                if line == "READY" {
                    let _ = ready.send(Ok(()));
                } else if line == "SNAPSHOT" {
                    if let Some(signal) = &smoke {
                        let _ = signal.send(Ok(()));
                    }
                } else if let Some(error) = line.strip_prefix("ERROR ") {
                    let _ = ready.send(Err(error.to_owned()));
                }
            }
        });
        let input = process
            .child
            .stdin
            .as_mut()
            .ok_or("Could not open the backend session.")?;
        writeln!(
            input,
            "{}\n{}",
            process.credentials.session, process.credentials.picker
        )
        .and_then(|()| input.flush())
        .map_err(|error| format!("Could not open the backend session. {error}"))?;

        match startup.recv_timeout(Duration::from_secs(10)) {
            Ok(result) => result?,
            Err(RecvTimeoutError::Timeout) => {
                return Err("The local backend took too long to start.".into())
            }
            Err(RecvTimeoutError::Disconnected) => {
                return Err("The local backend stopped before it was ready.".into())
            }
        }
        Ok(process)
    }

    fn stop(&mut self) -> Result<(), String> {
        drop(self.child.stdin.take());
        let deadline = Instant::now() + Duration::from_secs(6);
        loop {
            if let Some(status) = self.child.try_wait().map_err(|error| error.to_string())? {
                return if status.success() {
                    Ok(())
                } else {
                    Err(format!("The local backend exited with {status}."))
                };
            }
            if Instant::now() >= deadline {
                self.child.kill().map_err(|error| error.to_string())?;
                self.child.wait().map_err(|error| error.to_string())?;
                return Err("The local backend did not shut down cleanly.".into());
            }
            thread::sleep(Duration::from_millis(50));
        }
    }
}

impl Drop for BackendProcess {
    fn drop(&mut self) {
        let _ = self.stop();
    }
}
