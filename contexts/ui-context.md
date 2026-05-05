# GLOBAL DESIGN SYSTEM & TAILWIND CONFIGURATION

**Visual Theme:** Premium Light Mode (MD3-inspired). The aesthetic is clean, airy, and highly trustworthy. Backgrounds are a soft, icy off-white (`#f6fafd`), with pure white (`#ffffff`) for the lowest surface containers. The primary accent is a deep, sophisticated cyan/teal (`#00647c`). 

**Typography (Font Family: 'Inter', sans-serif):**
*   **display-xl:** 3.75rem (60px), Line Height 1.1, Weight 700, Tracking -0.02em
*   **headline-lg:** 2.25rem (36px), Line Height 1.2, Weight 600, Tracking -0.01em
*   **headline-md:** 1.5rem (24px), Line Height 1.3, Weight 600
*   **body-lg:** 1.125rem (18px), Line Height 1.6, Weight 400
*   **body-md:** 1rem (16px), Line Height 1.5, Weight 400
*   **label-md:** 0.875rem (14px), Line Height 1.25, Weight 500
*   **label-sm:** 0.75rem (12px), Line Height 1, Weight 600, Tracking 0.02em

**Core Color Palette:**
*   **Backgrounds & Surfaces:** 
    *   `background` / `surface`: `#f6fafd` (Soft off-white base)
    *   `surface-container-lowest`: `#ffffff` (Pure white for top-level cards)
    *   `surface-container`: `#eaeef1` (Slightly darker for panels)
    *   `surface-variant`: `#dfe3e6` (Borders and dividers)
*   **Primary (Cyan/Teal Theme):** 
    *   `primary`: `#00647c` (Main buttons and active states)
    *   `on-primary`: `#ffffff` (Text on primary buttons)
    *   `primary-container`: `#007f9d` (Secondary active zones)
*   **Secondary (Muted Slate):** 
    *   `secondary`: `#565e74` (Secondary buttons/icons)
    *   `secondary-container`: `#dae2fd` (Soft highlight backgrounds)
*   **Text & Content:**
    *   `on-background` / `on-surface`: `#171c1e` (Main dark text)
    *   `on-surface-variant`: `#3e484d` (Subtitles and metadata)
    *   `outline`: `#6e797e` (Strong borders/icons)
*   **Semantic:**
    *   `error`: `#ba1a1a` (Rejection/Delete actions)
    *   `on-error`: `#ffffff`

**UI Component Styling:**
*   **Border Radius:** Standardized around `rounded-xl` (0.5rem) for cards and `rounded-full` (0.75rem) for pill-buttons.
*   **Shadows/Elevation:** Subtle shadows (`shadow-sm`, `shadow-md`) to lift white cards off the `#f6fafd` background. No heavy dark drop shadows.