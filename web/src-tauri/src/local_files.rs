use crate::backend::Backend;
use serde_json::{json, Value};
use std::{process::Command, time::Duration};
use tauri::Manager;
use tauri_plugin_dialog::DialogExt;

#[tauri::command]
pub async fn desktop_pick_pdfs(
    app: tauri::AppHandle,
    mode: String,
    course_id: Option<String>,
    week_number: Option<u8>,
    kind: String,
    exam_paper_id: Option<String>,
    resource_id: Option<String>,
) -> Result<Option<Value>, String> {
    if !matches!(mode.as_str(), "link" | "copy") {
        return Err("Choose how to store the selected PDFs.".into());
    }
    if let Some(id) = &resource_id {
        if id.is_empty()
            || id.len() > 80
            || !id
                .bytes()
                .all(|byte| byte.is_ascii_alphanumeric() || byte == b'-' || byte == b'_')
        {
            return Err("Invalid PDF link.".into());
        }
    }
    let relocating = resource_id.is_some();
    let single = relocating || exam_paper_id.is_some();
    let handle = app.clone();
    let paths = tauri::async_runtime::spawn_blocking(move || {
        let dialog = handle.dialog().file().add_filter("PDF documents", &["pdf"]);
        if single {
            dialog
                .set_title(if relocating {
                    "Locate the linked PDF"
                } else {
                    "Choose the solution PDF"
                })
                .blocking_pick_file()
                .map(|path| vec![path])
        } else {
            dialog
                .set_title("Choose PDFs for Study Hub")
                .blocking_pick_files()
        }
    })
    .await
    .map_err(|error| error.to_string())?;
    let Some(paths) = paths else { return Ok(None) };
    if paths.len() > 30 {
        return Err("Choose up to 30 PDFs at a time.".into());
    }
    let paths: Vec<_> = paths
        .into_iter()
        .map(|file| {
            let path = file.into_path().map_err(|error| error.to_string())?;
            path.to_str()
                .map(str::to_owned)
                .ok_or_else(|| "The PDF name could not be read.".to_owned())
        })
        .collect::<Result<_, String>>()?;
    let (path, body) = match resource_id {
        Some(id) => (
            format!("/api/desktop/pdfs/{id}/relink"),
            json!({ "path": paths.first() }),
        ),
        None => (
            "/api/desktop/pdfs".to_owned(),
            json!({
                "paths": paths, "mode": mode, "course_id": course_id, "week_number": week_number,
                "kind": kind, "exam_paper_id": exam_paper_id
            }),
        ),
    };
    let credentials =
        tauri::async_runtime::spawn_blocking(move || app.state::<Backend>().session())
            .await
            .map_err(|error| error.to_string())??;
    let client = reqwest::Client::builder()
        .no_proxy()
        .redirect(reqwest::redirect::Policy::none())
        .connect_timeout(Duration::from_secs(3))
        .timeout(Duration::from_secs(120))
        .build()
        .map_err(|error| error.to_string())?;
    let origin = if cfg!(windows) {
        "http://tauri.localhost"
    } else {
        "tauri://localhost"
    };
    let response = client
        .post(format!("http://127.0.0.1:8766{path}"))
        .header("Origin", origin)
        .header("X-Study-Hub-Desktop", "prototype-5.5a")
        .header("X-Study-Hub-Session", credentials.session)
        .header("X-Study-Hub-Picker", credentials.picker)
        .json(&body)
        .send()
        .await
        .map_err(|error| error.to_string())?;
    let status = response.status();
    let result: Value = response.json().await.map_err(|error| error.to_string())?;
    if !status.is_success() {
        return Err(result
            .get("detail")
            .and_then(Value::as_str)
            .unwrap_or("Study Hub could not add these PDFs. Check the selection and retry.")
            .to_owned());
    }
    Ok(Some(result))
}

#[tauri::command]
pub fn desktop_open_data_folder(app: tauri::AppHandle) -> Result<(), String> {
    let state = app.state::<Backend>();
    let program = if cfg!(windows) {
        "explorer.exe"
    } else {
        "/usr/bin/open"
    };
    Command::new(program)
        .arg(state.directory())
        .spawn()
        .map(|_| ())
        .map_err(|error| format!("Could not open the workspace folder. {error}"))
}
