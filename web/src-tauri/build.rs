fn main() {
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&[
            "desktop_backend",
            "desktop_pick_pdfs",
            "desktop_open_data_folder",
        ]),
    ))
    .expect("failed to prepare the desktop app");
}
