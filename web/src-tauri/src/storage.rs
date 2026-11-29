use crate::backend::{self, Backend};
use std::ffi::OsStr;
use tauri::Manager;
use tauri_plugin_dialog::DialogExt;

#[tauri::command]
pub async fn desktop_switch_workspace(
    app: tauri::AppHandle,
    workspace: String,
) -> Result<(), String> {
    if !backend::beta() || !matches!(workspace.as_str(), "personal" | "sample") {
        return Err("Workspace switching is available in the beta only.".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        app.state::<Backend>()
            .change_workspace("--activate-workspace", OsStr::new(&workspace))
    })
    .await
    .map_err(|error| error.to_string())?
}

#[tauri::command]
pub async fn desktop_move_workspace(app: tauri::AppHandle) -> Result<bool, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let dialog = app
            .dialog()
            .file()
            .set_title("Choose a location for your personal workspace");
        let dialog = match app.get_webview_window("main") {
            Some(window) => dialog.set_parent(&window),
            None => dialog,
        };
        let Some(folder) = dialog.blocking_pick_folder() else {
            return Ok(false);
        };
        let path = folder.into_path().map_err(|error| error.to_string())?;
        app.state::<Backend>()
            .change_workspace("--move-workspace", path.as_os_str())?;
        Ok(true)
    })
    .await
    .map_err(|error| error.to_string())?
}
