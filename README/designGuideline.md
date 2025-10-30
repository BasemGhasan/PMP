# UI Style Guide
This guide defines the visual and functional reference for the application, ensuring a consistent look and feel across all screens.

## Design System Location
The design system is centrally located in `src/ui/design/` with the following structure:
- `src/ui/design/index.js` - Main design tokens export
- `src/ui/design/theme/` - Color schemes and sizing tokens
- `src/ui/design/styles/` - Component and screen stylesheets
- `src/ui/design/assets.js` - Centralized asset imports

Components import design tokens from `../../design` (relative to their location).

## Color Palette
- **Primary**: `#1E3A5F` (For headers, navbars, and key accents)
- **Secondary**: `#2C5E99` (Buttons, highlights, and bottom navigation bars)
- **Background**: `#DCE6F2` (Page background)
- **Surface**: `#F4F6F8` (Cards, containers)
- **Text**: `#000000` (Dark), `#FFFFFF` (Light), `#6C757D` (Secondary)
- **Semantic**:
    - **Success**: `#28A745`
    - **Warning**: `#FFC107`
    - **Error**: `#DC3545`
    - **Info**: `#17A2B8`

## Typography
- **Font Sizes (in px)**:
    - `sm`: 14
    - `base`: 16
    - `lg`: 18
    - `xl`: 26
    - `xxl`: 32
    - `xxxl`: 40
- **Font Weights**:
    - `light`: '300'
    - `normal`: '400'
    - `medium`: '500'
    - `semibold`: '600'
    - `bold`: '700'
    - `heavy`: '800'

## Spacing
This project uses a T-shirt sizing system for spacing (all values in pixels):
- `none`: 0
- `xxs`: 4
- `xs`: 5
- `sm`: 8
- `md`: 10
- `lg`: 12
- `xl`: 15
- `xxl`: 20
- `xxxl`: 35
- `large`: 40
- `xxxxl`: 50

## Iconography
The project uses icons from a library called **Ionicons**. The following icons are used:
- `eye`
- `eye-off`
- `chevron-back-outline`
- `person-circle-outline`
- `trash-outline`
- `log-out-outline`
- `notifications-outline`
- `person-circle`
- `add`
- `chevron-forward`
- `people`
- `people-outline`
- `bar-chart`
- `bar-chart-outline`
- `list`
- `list-outline`
- `chevron-down-outline`
- `chevron-up-outline`
- `close`
- `cloud-upload`
- `cloud-upload-outline`
