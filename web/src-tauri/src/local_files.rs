use crate::backend::Backend;
use serde::Deserialize;
use serde_json::{json, Value};
use std::{path::Path, sync::Mutex, time::Duration};
use tauri::Manager;
use tauri_plugin_dialog::DialogExt;

#[derive(Default)]
pub struct PdfSelection {
    id: u32,
    paths: Vec<String>,
}

pub type SelectedPdfs = Mutex<PdfSelection>;

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Destination {
    course_id: Option<String>,
    week_number: Option<u8>,
    kind: String,
    exam_paper_id: Option<String>,
}

async fn pick(
    app: tauri::AppHandle,
    single: Option<&'static str>,
) -> Result<Option<Vec<String>>, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let dialog = app.dialog().file().add_filter("PDF documents", &["pdf"]);
        let dialog = match app.get_webview_window("main") {
            Some(window) => dialog.set_parent(&window),
            None => dialog,
        };
        let paths = match single {
            Some(title) => dialog
                .set_title(title)
                .blocking_pick_file()
                .map(|path| vec![path]),
            None => dialog
                .set_title("Choose PDFs for Study Hub")
                .blocking_pick_files(),
        };
        let Some(paths) = paths else { return Ok(None) };
        if paths.len() > 30 {
            return Err("Choose up to 30 PDFs at a time.".into());
        }
        paths
            .into_iter()
            .map(|file| {
                let path = file.into_path().map_err(|error| error.to_string())?;
                path.to_str()
                    .map(str::to_owned)
                    .ok_or_else(|| "The PDF name could not be read.".to_owned())
            })
            .collect::<Result<Vec<_>, _>>()
            .map(Some)
    })
    .await
    .map_err(|error| error.to_string())?
}

#[tauri::command]
pub async fn desktop_select_pdfs(
    app: tauri::AppHandle,
    single: bool,
) -> Result<Option<Value>, String> {
    let Some(paths) = pick(app.clone(), single.then_some("Choose the solution PDF")).await? else {
        return Ok(None);
    };
    let names: Vec<_> = paths
        .iter()
        .map(|path| {
            Path::new(path)
                .file_name()
                .and_then(|name| name.to_str())
                .unwrap_or("Selected PDF")
        })
        .collect();
    let state = app.state::<SelectedPdfs>();
    let mut selection = state
        .lock()
        .map_err(|_| "Could not read the file selection.")?;
    selection.id = selection.id.wrapping_add(1);
    let result = json!({ "id": selection.id, "names": names });
    selection.paths = paths;
    Ok(Some(result))
}

#[tauri::command]
pub async fn desktop_add_pdfs(
    app: tauri::AppHandle,
    selection_id: u32,
    file_indices: Vec<usize>,
    mode: String,
    destination: Destination,
) -> Result<Value, String> {
    if !matches!(mode.as_str(), "link" | "copy") {
        return Err("Choose how to store the selected PDFs.".into());
    }
    let paths = {
        let state = app.state::<SelectedPdfs>();
        let selection = state
            .lock()
            .map_err(|_| "Could not read the file selection.")?;
        if selection.id != selection_id || file_indices.is_empty() || file_indices.len() > 30 {
            return Err("Choose the PDFs again before adding them.".into());
        }
        file_indices
            .iter()
            .map(|&index| {
                selection
                    .paths
                    .get(index)
                    .cloned()
                    .ok_or("Choose the PDFs again before adding them.")
            })
            .collect::<Result<Vec<_>, _>>()?
    };
    post(app, "/api/desktop/pdfs".to_owned(), json!({
        "paths": paths, "mode": mode, "course_id": destination.course_id,
        "week_number": destination.week_number, "kind": destination.kind, "exam_paper_id": destination.exam_paper_id
    })).await
}

#[tauri::command]
pub async fn desktop_relink_pdf(
    app: tauri::AppHandle,
    resource_id: String,
) -> Result<bool, String> {
    if resource_id.is_empty()
        || resource_id.len() > 80
        || !resource_id
            .bytes()
            .all(|byte| byte.is_ascii_alphanumeric() || byte == b'-' || byte == b'_')
    {
        return Err("Invalid PDF link.".into());
    }
    let Some(paths) = pick(app.clone(), Some("Locate the linked PDF")).await? else {
        return Ok(false);
    };
    post(
        app,
        format!("/api/desktop/pdfs/{resource_id}/relink"),
        json!({ "path": paths.first() }),
    )
    .await?;
    Ok(true)
}

async fn post(app: tauri::AppHandle, path: String, body: Value) -> Result<Value, String> {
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
    Ok(result)
}
