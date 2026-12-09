---
version: "alpha"
name: "Portfolio — Interactive macOS Desktop Hub"
description: "Interactive macOS-style desktop environment portfolio & 22-project EcosystemFloorplanView showcase with glassmorphic dock, draggable grid icons, and live iframe app windows."
colors:
  background: "#0F1733"
  surface-header: "rgba(245, 247, 255, 0.5)"
  glass-bg: "rgba(255, 255, 255, 0.2)"
  glass-border: "rgba(255, 255, 255, 0.45)"
  dock-bg-top: "rgba(208, 218, 232, 0.1)"
  dock-bg-bottom: "rgba(94, 108, 128, 0.05)"
  dock-tooltip-bg: "rgba(31, 36, 50, 0.82)"
  text-primary: "#121826"
  text-light: "#F7F9FF"
  menu-text: "#EEF4FF"
  label-text: "#F6FAFF"
  accent: "#3B82F6"
typography:
  sans: "'Outfit', 'SF Pro Text', 'SF Pro Display', 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif"
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
  root-size: "10px (1rem = 10px)"
  scale: "1.2"
rounded:
  window: "14px"
  dock: "20px"
  icon-tile: "14px"
  pill: "9999px"
spacing:
  unit: "4px"
  menu-bar-height: "28px"
  dock-gap: "12px"
  window-padding: "16px"
components:
  - "MenuBar"
  - "DesktopDock"
  - "DesktopIcon"
  - "AppWindow"
  - "EcosystemFloorplanView"
  - "TerminalEmulator"
---

# Portfolio Design System

## Overview

`portfolio` (`os.ofmaos.com`) is an interactive macOS-style desktop environment built with React 19, TypeScript, and CSS Modules. It presents live production applications inside draggable windows (`AppWindow`), an animated glassmorphic `DesktopDock` with magnification physics, a 22-project `EcosystemFloorplanView` (`Plain` / `Architect` topology map), and Stripe / Telegram Stars consulting & sponsorship flows.

## Colors

| Token | Value | Usage |
| :--- | :--- | :--- |
| `body background` | `#0F1733` | Deep midnight navy canvas behind desktop wallpaper |
| `--bg-color-header` | `rgba(245, 247, 255, 0.5)` | Translucent top menu bar & window chrome |
| `--glass-bg` | `rgba(255, 255, 255, 0.2)` | Frosted glass panels and overlays |
| `--glass-border` | `rgba(255, 255, 255, 0.45)` | Crisp specular glass edge |
| `--text-primary` | `#121826` | Primary dark ink inside light glass / window content |
| `--text-light` | `#F7F9FF` | Light text on dark desktop / dark mode |
| `--menu-text` | `#EEF4FF` | Top macOS menu bar items |
| `--label-text` | `#F6FAFF` | Desktop icon labels over wallpaper |
| `--dock-tooltip-bg` | `rgba(31, 36, 50, 0.82)` | Dock hover tooltip surface (dark) |
| `--dock-tooltip-text` | `rgba(242, 246, 255, 0.96)` | Dock tooltip label |

## Typography

- **Primary (`body`):** `"Outfit", "SF Pro Text", "SF Pro Display", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif` — zero external Google Fonts/CDN requests (Axis 5 privacy).
- **Root Scale:** `font-size: 10px` on `:root` (`1rem = 10px` for clean rem math).
- **Terminal & Architecture Map:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` inside `Terminal.tsx` and `EcosystemFloorplanView.tsx`.

## Layout

- **Full-Viewport Desktop (`100vh`):** Sticky top `MenuBar`, free-grid `DesktopIcon` canvas with screen-edge clamping (`layout.ts`), floating draggable `AppWindow` layers, and centered bottom `DesktopDock`.
- **Responsive Mobile Fallback:** Collapses draggable windows into full-width stacked project cards with screenshot previews on narrow viewports.

## Elevation & Depth

- **Soft Glass Shadow (`--shadow-soft`):** `0 12px 30px rgba(14, 21, 38, 0.24)` for active windows.
- **Label Legibility (`--label-shadow`):** `0 2px 10px rgba(7, 16, 39, 0.55)` behind desktop icon titles.
- **Glassmorphism:** `backdrop-filter: blur(16px–24px)` with top specular sheen (`--dock-sheen-top: rgba(255, 255, 255, 0.26–0.38)`).

## Shapes

- **AppWindow:** `14px` outer radius with macOS traffic-light window controls (`12px` circles).
- **DesktopDock:** `20px` floating pill-bar radius with `14px` squircle icon tiles.
- **Tooltips & Pills:** `8px` tooltips; `9999px` active status dots and filter pills.

## Components

- **MenuBar:** Top system bar with brand mark (`logo.webp`), clock, system theme toggle (`themeLight` / `themeDark`), and quick actions.
- **DesktopDock:** Bottom glassmorphic dock with distance-based scale magnification and active-app dot indicators.
- **DesktopIcon:** Draggable grid-snapped app icon with boundary clamping.
- **AppWindow:** Draggable/resizable window hosting live iframe embeds, fallback spinners, and Stripe / Telegram Stars inquiry actions.
- **EcosystemFloorplanView:** Interactive 22-project topology map with `Plain` / `Architect` mode toggle and cross-repo edge inspector.

## Do's and Don'ts

- **Do** preserve `1px` specular glass borders (`rgba(255, 255, 255, 0.45)`) and `--label-shadow` so text stays readable over wallpapers.
- **Do** support both `.themeLight` and `.themeDark` glassmorphic palettes matching system `prefers-color-scheme`.
- **Do** keep `60fps` `requestAnimationFrame`-throttled drag/dock animations and zero external CDN font requests.
- **Don't** render external `<iframe>` previews without `rel="noopener noreferrer"` on outbound links and CSP-safe fallbacks.
- **Don't** show visible scrollbars (`*::-webkit-scrollbar { width: 0px }`) on the desktop canvas.
