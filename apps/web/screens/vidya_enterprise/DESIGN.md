# Design System Strategy: The Scholarly Canvas

## 1. Overview & Creative North Star
The **Creative North Star** for this design system is **"The Digital Gurukul."** This concept bridges the gap between the storied tradition of Indian education and the high-performance demands of modern enterprise. We are moving away from the "clunky portal" aesthetic toward an editorial, high-end experience that feels both authoritative and airy.

The system breaks the standard "box-and-line" template by utilizing **Intentional Asymmetry** and **Tonal Depth**. Instead of rigid grids, we use breathing room (whitespace) as a functional element to reduce cognitive load—a critical factor for multilingual users navigating complex educational content. By layering surfaces rather than boxing them in, we create a UI that feels premium, fast, and inherently "trustworthy" without being "stuffy."

---

## 2. Colors: Tonal Architecture
We utilize a Material 3-inspired palette, but we apply it with an editorial eye. Our Navy (`primary`) provides the bedrock of professional trust, while Saffron (`secondary`) acts as the "light" that guides the user’s eye to progress and action.

### The "No-Line" Rule
To ensure the UI feels modern and high-performance, **1px solid borders are prohibited for sectioning.** Boundaries must be defined through background color shifts.
*   **Example:** A `surface-container-low` (#F3F4F5) section sitting on a `surface` (#F8F9FA) background defines a region without adding visual "noise."

### Surface Hierarchy & Nesting
Treat the interface as physical layers of fine paper.
*   **Level 0 (Base):** `surface` (#F8F9FA)
*   **Level 1 (Sections):** `surface-container-low` (#F3F4F5)
*   **Level 2 (Cards):** `surface-container-lowest` (#FFFFFF)
*   **Level 3 (Popovers/Overlays):** `surface-bright` (#F8F9FA) with Glassmorphism.

### The "Glass & Gradient" Rule
Standard flat colors can feel sterile. For Hero sections or primary Call-to-Actions (CTAs), use a **Signature Texture**:
*   **Primary CTA Gradient:** A subtle transition from `primary` (#002452) to `primary-container` (#1B3A6B) at a 135-degree angle.
*   **Floating Navigation:** Use `surface-container-lowest` at 85% opacity with a `backdrop-blur` of 12px to create a sophisticated "frosted glass" effect that keeps the user grounded in their context.

---

## 3. Typography: The Multilingual Voice
The typography scale is designed to balance the weight of Latin and Devanagari scripts, ensuring Marathi and Hindi text carries the same visual authority as English.

*   **Display & Headlines (Public Sans):** Used for large, impactful statements. High-contrast sizing (e.g., `display-lg` at 3.5rem) creates an editorial feel that commands attention.
*   **Body & Titles (Work Sans / Noto Sans Devanagari):** Work Sans provides a technical, clean feel for English, while Noto Sans Devanagari is the fallback for Indian scripts to ensure perfect legibility at low resolutions.
*   **Labels (Inter):** Small-scale metadata (like "Time Remaining") uses Inter for its high x-height and exceptional clarity at `0.75rem`.

**Rule:** Always maintain a 1.5x line-height for Devanagari text to prevent vowel markers (matras) from clashing between lines.

---

## 4. Elevation & Depth
We convey hierarchy through **Tonal Layering** and **Ambient Light** rather than structural lines.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a soft, natural "lift."
*   **Ambient Shadows:** For floating elements (Modals/Dropdowns), use an extra-diffused shadow: `0px 8px 24px rgba(25, 28, 29, 0.06)`. The shadow is a tinted version of `on-surface`, never pure black.
*   **The Ghost Border Fallback:** If a border is required for accessibility (e.g., Input Fields), use `outline-variant` (#C4C6D0) at **20% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Cards & Progress Indicators
*   **Content Cards:** Use `rounded-xl` (0.75rem). No dividers allowed. Use `spacing-6` (1.5rem) to separate internal headers from body text.
*   **Progress Indicators:** Use a thick 6px stroke for circular indicators. Use `secondary` (Saffron) for the "active" state and `secondary-container` (#FE932C) at 20% opacity for the track.

### Buttons & Interaction
*   **Primary (The "Saffron Action"):** Background `secondary` (#904D00), Text `on-secondary` (#FFFFFF). Use a subtle 4px corner radius (`md`) for a professional, "enterprise" feel.
*   **Secondary (The "Navy Outline"):** Transparent background with a `ghost border` (outline-variant at 20%). Text is `primary`.
*   **Tertiary:** Pure text buttons using `primary` weight 600.

### Input Fields
*   **Styling:** Background `surface-container-low`, `rounded-md`, with a `ghost border` that transforms into a 2px `primary` bottom-border on focus. This reduces visual clutter on pages with multiple forms.

### Trust Markers (Verified Badge)
*   **Visual:** A small `surface-container-highest` circle containing a `secondary` checkmark. The badge should be accompanied by `label-md` text in `on-surface-variant` to maintain a humble yet authoritative presence.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical padding in Hero sections (e.g., more padding on the left than the right) to create an editorial, modern flow.
*   **Do** leverage `surface-container` tiers to group related items instead of using lines.
*   **Do** ensure all Saffron CTAs have a minimum contrast ratio of 4.5:1 against their background.

### Don't
*   **Don't** use 1px solid gray borders to separate list items; use `spacing-4` vertical gaps or alternating `surface-container` subtle fills.
*   **Don't** use standard "Drop Shadows" (dark/heavy). If it looks like a shadow from 2005, it’s too dark.
*   **Don't** mix more than two font weights in a single component. Use size and color (e.g., `on-surface` vs `on-surface-variant`) for hierarchy instead.