## 2025-05-18 - Deterministic Form Input IDs in Shadow DOM Lit Components
**Learning:** Generating native `<input id="...">` using `Math.random()` inside Lit render methods breaks persistent `<label for="...">` and `aria-describedby` focus/screen-reader bindings on re-render.
**Action:** Pass explicit, deterministic field context/suffixes (e.g. `col-0-hl-0-below`) to `_renderInput` helpers so generated element IDs remain consistent across state updates.

## 2026-08-11 - [Explicit ARIA Labels on Interactive Table Cells]
**Learning:** For interactive grid/table cells that serve as button triggers (`role="button"`, `tabindex="0"`), relying solely on hover `title` attributes can result in inconsistent voicing across screen readers. Setting explicit, descriptive `aria-label` attributes alongside `title` ensures screen reader users receive clear, explicit action descriptions (e.g., "Navigate to Device 1 details", "View sensor.battery details") when traversing table rows.
**Action:** When making table cells or plain HTML elements interactive with `role="button"`, always set matching `aria-label` and `title` attributes describing the exact action.
