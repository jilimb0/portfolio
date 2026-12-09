# Portfolio — Design Tool Instructions

Copy and paste the prompt below into **Additional instructions** in your AI design tool:

> Design for **Portfolio** (`os.ofmaos.com`), an interactive macOS-style desktop environment portfolio & 22-project `EcosystemFloorplanView` showcase.
>
> - **Theme Mode:** Dual **Light & Dark glassmorphic themes** over a deep `#0F1733` midnight canvas (`rgba(255, 255, 255, 0.2)` frosted glass, `rgba(255, 255, 255, 0.45)` specular borders, `#121826` dark ink / `#F7F9FF` light ink).
> - **Target Platform:** Desktop web (`1440x900` macOS desktop simulation) + mobile responsive fallback (`390x844` stacked project cards).
> - **Key Screens / Components:**
>   1. **macOS Desktop & Glassmorphic Dock:** Sticky top `MenuBar`, grid-snapped `DesktopIcon` shortcuts, and bottom `DesktopDock` with magnification physics and active-app dots.
>   2. **AppWindow (Live Project Frame):** Draggable window with traffic-light controls, live iframe preview / fallback state, and Stripe / Telegram Stars sponsorship CTA.
>   3. **EcosystemFloorplanView:** Interactive 22-project architecture map with `Plain` / `Architect` toggle and cross-repo edge inspector.
> - **Attached Assets:** Use `design/assets/logos/logo.webp` as the portfolio brand mark and `design/assets/code/index.css` for exact root CSS variables (`:root` `font-size: 10px`, `--glass-bg`, `--shadow-soft`).
> - **Typography & Privacy:** Use **zero external CDN fonts** (`"Outfit", "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif` local stack).
> - **Accessibility:** Meet **WCAG 2.1 AA** contrast on all glass surfaces (use `--label-shadow` over wallpapers) and keyboard-accessible window controls.
