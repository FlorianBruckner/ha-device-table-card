## 2025-05-18 - Deterministic Form Input IDs in Shadow DOM Lit Components
**Learning:** Generating native `<input id="...">` using `Math.random()` inside Lit render methods breaks persistent `<label for="...">` and `aria-describedby` focus/screen-reader bindings on re-render.
**Action:** Pass explicit, deterministic field context/suffixes (e.g. `col-0-hl-0-below`) to `_renderInput` helpers so generated element IDs remain consistent across state updates.

## 2025-05-19 - Interactive Clear Search Link in Table Empty States
**Learning:** When table filters yield zero matching records, providing an inline keyboard-accessible action link (`role="button"`, `tabindex="0"`) inside the empty state message (`zeroRecords`) reduces user friction by allowing immediate search recovery without having to navigate back up to the search input manually.
**Action:** Include interactive action links in empty states with explicit ARIA role/tabindex and handle click/keydown delegation on the parent container to clear search and restore focus.
