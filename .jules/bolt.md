## 2026-08-03 - [Early Short-Circuit for Entity-less Devices]
**Learning:** Devices without any registered entities in Home Assistant (`!deviceEntitiesRaw || deviceEntitiesRaw.length === 0`) can never match entity columns, meta last_changed columns, or anchor entity filters. By evaluating `if (!deviceEntitiesRaw || deviceEntitiesRaw.length === 0)` immediately after fetching device entities in `processDevices`, we bypass metadata extractions (`name_by_user`, `name`, `area_id`, `manufacturer`), map cache lookups, and filter evaluations for all entity-less devices in the system.
**Action:** Always short-circuit processing for devices with no registered child entities at the top of device iteration loops.

## 2026-08-01 - [Fast-Path HTML Escaping for Hot Cell Rendering Paths]
**Learning:** HTML escaping in hot-path column cell renderers can become a major bottleneck during table redraws. Standard string escaping libraries perform extensive regex testing and string allocation even on totally safe strings and numeric values. By implementing a custom `fastEscape` helper that directly casts numbers and booleans (preserving `0` and `false` values) and uses a fast regex check (`/[&<>"']/`) to bypass the full escaping library call for safe values, we completely avoid expensive regular expression replacements and redundant allocations on the hot path of DataTable cell, header, and tooltip rendering passes.
**Action:** Implement a fast-path HTML escaping check using a quick character class test on safe values to skip library/regex overhead in cell renderers.

## 2026-08-02 - [Lazy Metadata Extraction on Memoized Cache Verification]
**Learning:** When checking object cache validity in high-frequency loops (like `processDevices` in `src/data-processor.ts`), pre-extracting metadata properties (`d.name_by_user`, `d.name`, `d.area_id`, `d.manufacturer`) before evaluating the cache condition creates redundant property lookups and type checks on every hot hit. By deferring property extractions until after the object reference check (`d === cached.deviceRef`) fails or cache misses occur, short-circuit evaluation completely bypasses property extractions on hot memoized passes.
**Action:** Always place fast reference equality checks (`d === cached.ref`) at the beginning of cache verification conditions to short-circuit property extractions.

## 2026-07-31 - [Connection-Keyed Registry Cache & Test Isolation]
**Learning:** Multiple custom card instances rendering on the same dashboard all call `_fetchRegistries` concurrently during initial load. We can coalesce overlapping API requests and share constructed maps by caching the active `Promise` and parsed `SharedRegistryData` in a module-level `WeakMap` keyed on the HA WebSocket connection object (`this.hass.connection`). However, to maintain robust test isolation when mock connection objects are reused across tests with different callWS responses, the cache must validate that the `this.hass.callWS` helper reference has not changed, invalidating the entry on any reference drift.
**Action:** Always key dashboard-wide shared registry data caches on the WebSocket connection and validate the fetch helper's reference equality to guarantee correct isolated test environments.

## 2026-07-30 - [Direct Type-Check Fast Paths in Sorting Redraws]
**Learning:** During sorting passes in custom cell renderers, coercing numeric or already-parsed values (such as UNIX timestamps) with `parseFloat()` is extremely expensive because JS engines convert the value to a string first and then parse it back. Adding an explicit `typeof data === 'number'` type-guard fast-path totally avoids string coercion, reducing CPU and GC overhead in table redraws. If the input is indeed a serialized string, it can safely fall back to the standard `parseFloat()` path.
**Action:** Always type-guard raw numeric properties to skip `parseFloat` coercion during hot path loops like table sorting renderers.

## 2026-07-29 - [Multi-Criteria Early Exit in High-Frequency Loops]
**Learning:** In loops processing many child objects (such as entities of a device), we can break early if all query criteria (such as required column classes and suffixes) are fully matched. However, the early-exit condition must explicitly verify that any anchor criteria (e.g., `hasAnchor`) are met and that we do not need any aggregate properties (e.g., `needsLastChanged` for finding the latest timestamp across all children) to guarantee correct data resolution.
**Action:** Always include complete, explicit state verification checks (like `hasAnchor` and `!needsLastChanged`) in loop early-exit conditions to prevent premature terminations.

## 2026-07-15 - [Static Filter Cache Bypassing]
**Learning:** Devices that are excluded from display by static configuration filters (such as `manufacturer`, `area`, or `integration`) do not need to track dynamic entity state updates. Marking these cached entries with an `isStaticFilter` flag and setting `entityStates` to `undefined` allows us to skip the high-frequency entity iteration loop during device processing and avoid redundant state-checking lookups on consecutive updates. This yields a ~1.87x speedup for cards with highly targeted static filters.
**Action:** Skip dynamic attribute or state tracking for elements that fail static pre-filtering steps to eliminate GC and iteration overhead.

## 2026-07-16 - [Dynamic Property Traversal Overhead]
**Learning:** Optimizing list equality checking (`_areDeviceDataListsEqual`) by pre-extracting keys once into arrays (`Object.keys` or `for...in` loop) can surprisingly be slower (up to 2x) than a simple direct `for...in` traversal on the objects. Modern JS engines heavily optimize hot `for...in` loops over similarly-shaped stable objects, making manual key-caching micro-optimizations a pessimization.
**Action:** Rely on standard direct `for...in` property loops for matching object state records instead of extracting keys to arrays.

## 2026-07-15 - [Fast-Path Identification in Shallow List Comparisons]
**Learning:** When performing element-by-element shallow equality checking on complex datasets (such as lists of custom objects representing devices), nested loops checking properties and sub-records are slow. Adding a fast-path unique identifier check (`da.id !== db.id`) as the very first operation inside the loop avoids costly property iterations when the list has changed order, items were added/deleted, or we are comparing different elements.
**Action:** When comparing lists of records, always short-circuit with a fast unique ID comparison check first.

## 2026-07-15 - [RegExp Cache for Repeated Text Processing]
**Learning:** Standard RegExp `replace` and matching patterns are expensive when executed repeatedly on every rendering cycle or for every cell. Using a simple, fast-lookup `Map` to cache the inputs and output of sanitization helpers (like `_sanitizeColor`) yields significant rendering speedups with almost zero memory overhead.
**Action:** Cache the results of regex-based validation/sanitization functions using a Map keyed by input strings.

## 2026-07-26 - [Column Renderer Early Exit]
**Learning:** For table libraries like DataTables, column renderers are invoked multiple times per cell for different purposes (e.g., `'display'`, `'sort'`, `'filter'`, `'type'`). By adding a fast-path early exit `if (type !== 'display') return data;` for non-display passes, we can bypass expensive operations like string escaping, threshold color styling, and sanitization regex lookups, resulting in a ~14x speedup during column search and sort calculations.
**Action:** Always return raw unformatted data early in render callbacks for non-display type requests to speed up sorting and search.

## 2026-07-26 - [Device Cache Invalidation Correctness]
**Learning:** While attempting to optimize device caching in `src/data-processor.ts` by tracking only displayed/matched entities (and skipping un-matched ones) during `processDevices`, the change was determined to introduce cache-invalidation bugs. All dynamic states must be tracked because unmatched entities could dynamically update or match configurative criteria. Robust memoization in `processDevices` must check states of all associated device entities (`deviceEntitiesRaw`) to maintain strict correctness.
**Action:** Ensure cache validation tracks states of all associated entities even if they are not currently matched or displayed.

## 2026-07-27 - [Fragile Cache Structures & Fast Null-Prototype Lookups]
**Learning:** State-based caching optimizations utilizing positional arrays or index-based matching of entity lists are highly fragile, introducing risk of dynamic update misses or cache corruption if the lists are updated, filtered, or reordered dynamically. Instead, safe and performant lookups are best achieved by using null-prototype lookup maps (`Object.create(null)`). These totally eliminate security prototype clashes and allow hot-path iterations to use direct, fast property checks (`!== undefined`) rather than slow, high-overhead `Object.prototype.hasOwnProperty.call(...)` lookup methods.
**Action:** Use null-prototype maps for robust lookup dictionaries to safely enable fast direct undefined checks in hot loop paths instead of hasOwnProperty invocations.

## 2026-07-28 - [Preserving DOM Side Effects in Hot-Path Optimization]
**Learning:** When extracting and pre-calculating/pre-sanitizing properties (like colors or text) out of high-frequency loop paths to optimize rendering, ensure that empty/neutralized values (e.g. sanitized empty strings) do not inadvertently short-circuit conditional rendering blocks (such as conditional HTML element generation `if (color)`). Failing to preserve the presence of these elements can cause unit/security tests evaluating sanitization states to fail because they expect the DOM element to exist but contain the sanitized/cleared properties.
**Action:** Always track highlight match states independently of the sanitized property values, preserving both original matching indicators and pre-sanitized rendering parameters.
