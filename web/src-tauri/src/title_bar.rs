#[tauri::command]
pub fn desktop_title_bar(window: tauri::WebviewWindow, dark: bool) -> Result<(), String> {
    #[cfg(windows)]
    {
        let handle = window.clone();
        window
            .run_on_main_thread(move || apply(&handle, dark))
            .map_err(|error| error.to_string())?;
    }
    #[cfg(not(windows))]
    let _ = (window, dark);
    Ok(())
}

#[cfg(windows)]
pub fn apply(window: &tauri::WebviewWindow, dark: bool) {
    use std::mem::size_of;
    use windows_sys::Win32::{
        Graphics::Dwm::{DwmSetWindowAttribute, DWMWA_CAPTION_COLOR, DWMWA_TEXT_COLOR},
        UI::{
            Accessibility::{HCF_HIGHCONTRASTON, HIGHCONTRASTW},
            WindowsAndMessaging::{SystemParametersInfoW, SPI_GETHIGHCONTRAST},
        },
    };

    let Ok(handle) = window.hwnd() else { return };
    let mut contrast = HIGHCONTRASTW {
        cbSize: size_of::<HIGHCONTRASTW>() as u32,
        dwFlags: 0,
        lpszDefaultScheme: std::ptr::null_mut(),
    };
    let (caption, text) = if dark {
        ([56, 39, 55], [255, 245, 251])
    } else {
        ([239, 226, 236], [45, 30, 46])
    };
    // Keep the non-client frame system-drawn so dragging, the system menu and Snap remain native.
    unsafe {
        let system_contrast = SystemParametersInfoW(
            SPI_GETHIGHCONTRAST,
            contrast.cbSize,
            (&mut contrast as *mut HIGHCONTRASTW).cast(),
            0,
        ) != 0
            && contrast.dwFlags & HCF_HIGHCONTRASTON != 0;
        for (attribute, [r, g, b]) in [(DWMWA_CAPTION_COLOR, caption), (DWMWA_TEXT_COLOR, text)] {
            let color = if system_contrast {
                u32::MAX // DWMWA_COLOR_DEFAULT
            } else {
                u32::from_le_bytes([r, g, b, 0])
            };
            DwmSetWindowAttribute(
                handle.0,
                attribute as u32,
                (&color as *const u32).cast(),
                size_of::<u32>() as u32,
            );
        }
    }
}
