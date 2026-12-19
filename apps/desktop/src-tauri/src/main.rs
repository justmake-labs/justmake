#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::tray::TrayIconBuilder;

#[cfg(not(target_os = "macos"))]
fn tray_icon(theme: tauri::Theme) -> tauri::image::Image<'static> {
    match theme {
        tauri::Theme::Dark => tauri::include_image!("icons/tray-dark.png"),
        _ => tauri::include_image!("icons/tray-light.png"),
    }
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            let builder = TrayIconBuilder::new().tooltip("JustMake");

            #[cfg(target_os = "macos")]
            builder
                .icon(tauri::include_image!("icons/tray-template.png"))
                .icon_as_template(true)
                .build(app)?;

            #[cfg(not(target_os = "macos"))]
            {
                use tauri::Manager;

                let window = app
                    .get_webview_window("main")
                    .ok_or("Missing main window")?;
                let tray = builder.icon(tray_icon(window.theme()?)).build(app)?;
                window.on_window_event(move |event| {
                    let tauri::WindowEvent::ThemeChanged(theme) = event else {
                        return;
                    };
                    if let Err(error) = tray.set_icon(Some(tray_icon(*theme))) {
                        eprintln!("Failed to update tray icon: {error}");
                    }
                });
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("failed to run JustMake");
}
