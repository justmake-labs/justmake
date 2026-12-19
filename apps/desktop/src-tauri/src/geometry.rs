use std::fs;
use tauri::{Manager, PhysicalPosition, PhysicalSize, WebviewWindow};

#[derive(Debug, PartialEq)]
struct Bounds {
    x: i32,
    y: i32,
    width: u32,
    height: u32,
}

impl Bounds {
    fn parse(value: &str) -> Option<Self> {
        let mut fields = value.split_whitespace();
        let bounds = Self {
            x: fields.next()?.parse().ok()?,
            y: fields.next()?.parse().ok()?,
            width: fields.next()?.parse().ok()?,
            height: fields.next()?.parse().ok()?,
        };
        (fields.next().is_none() && bounds.width >= 200 && bounds.height >= 120).then_some(bounds)
    }

    fn fits(&self, area: &Self) -> bool {
        self.x >= area.x
            && self.y >= area.y
            && i64::from(self.x) + i64::from(self.width)
                <= i64::from(area.x) + i64::from(area.width)
            && i64::from(self.y) + i64::from(self.height)
                <= i64::from(area.y) + i64::from(area.height)
    }
}

pub fn restore(window: &WebviewWindow) -> tauri::Result<()> {
    let path = window.path().app_config_dir()?.join("window-bounds");
    let Some(bounds) = fs::read_to_string(path)
        .ok()
        .and_then(|s| Bounds::parse(&s))
    else {
        return Ok(());
    };

    let outer = window.outer_size()?;
    let inner = window.inner_size()?;
    let usable = |monitor: &tauri::Monitor| {
        let area = monitor.work_area();
        Bounds {
            x: area.position.x,
            y: area.position.y,
            width: area
                .size
                .width
                .saturating_sub(outer.width.saturating_sub(inner.width)),
            height: area
                .size
                .height
                .saturating_sub(outer.height.saturating_sub(inner.height)),
        }
    };
    if window
        .available_monitors()?
        .iter()
        .any(|monitor| bounds.fits(&usable(monitor)))
    {
        window.set_size(PhysicalSize::new(bounds.width, bounds.height))?;
        window.set_position(PhysicalPosition::new(bounds.x, bounds.y))?;
    } else if let Some(primary) = window.primary_monitor()? {
        let area = usable(&primary);
        let width = bounds.width.min(area.width);
        let height = bounds.height.min(area.height);
        window.set_size(PhysicalSize::new(width, height))?;
        window.set_position(PhysicalPosition::new(area.x, area.y))?;
    }
    Ok(())
}

pub fn save(window: &WebviewWindow) -> Result<(), Box<dyn std::error::Error>> {
    if window.is_minimized()? || window.is_fullscreen()? || window.is_maximized()? {
        return Ok(());
    }
    let dir = window.path().app_config_dir()?;
    let PhysicalPosition { x, y } = window.outer_position()?;
    let PhysicalSize { width, height } = window.inner_size()?;
    fs::create_dir_all(&dir)?;
    fs::write(
        dir.join("window-bounds"),
        format!("{x} {y} {width} {height}"),
    )?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_incomplete_or_invalid_geometry() {
        for data in ["", "1 2 3", "0 0 0 740", "0 0 1100 740 extra"] {
            assert!(Bounds::parse(data).is_none());
        }
    }

    #[test]
    fn detects_unplugged_displays_and_offscreen_edges() {
        let left = Bounds::parse("-1920 0 1920 1080").unwrap();
        let primary = Bounds::parse("0 0 1440 900").unwrap();
        let saved = Bounds::parse("-1800 50 1100 740").unwrap();
        assert!(saved.fits(&left));
        assert!(!saved.fits(&primary));
        assert!(!Bounds::parse("400 100 1100 740").unwrap().fits(&primary));
        assert!(Bounds::parse("340 160 1100 740").unwrap().fits(&primary));
    }
}
