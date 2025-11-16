# AdsCampaignPro Changelog

## Version 2.0.0 (Rewrite)

This version is a complete architectural rewrite based on the `feature/ui-embed-rewrite` branch.

### M1: Admin UI & Embed Persistence
* Re-architected plugin to use a Custom Post Type (CPT) `adcp_campaign` instead of custom database tables.
* The CPT uses the standard WordPress editor (`post_content`) to store ad embed codes.
* **FIX:** Embed codes (`<iframe>`, `<script>`, `<ins>`) are no longer stripped or sanitized on save.
* Added "Placement & Controls" meta box to the CPT editor for managing ad behavior.
* Added meta fields for: `placement`, `selector`, `zindex`, `controls_minimize`, `controls_close`, `controls_info`, `info_text`, and `persistence_mode`.
* Added "Admin Help" meta box with example embed codes.
* Added "Shortcode" meta box to display the `[adcp_campaign]` shortcode.

### M2: Safe Output & Sanitization
* Implemented the `[adcp_campaign id="..."]` shortcode as the primary render method.
* **SECURITY:** Ad embed code (`post_content`) is now sanitized *on output* using `wp_kses()`.
* Created a custom allowlist (`adcp_get_kses_allowlist`) to safely permit `iframe`, `script[src]`, and `ins[data-ad-*]` tags, while stripping dangerous inline scripts or attributes.
* The shortcode output is wrapped in a `<div>` with all meta settings attached as `data-*` attributes (e.g., `data-placement`, `data-zindex`).
* All `data-*` attributes are securely escaped using `esc_attr()`.

### M3: Frontend Placement Logic
* Created `public/js/tracker.js` to handle all frontend ad logic.
* Implemented all placement modes:
    * `inline`: Renders in place.
    * `fixed-top`: Attaches to top of viewport and adds `body` padding.
    * `fixed-bottom`: Attaches to bottom of viewport.
    * `before-selector`: Injects ad before a CSS selector.
    * `after-selector`: Injects ad after a CSS selector.
* **FIX:** Added fallback to `fixed-top` if a `before/after` selector is not found, preventing the ad from disappearing.
* Added `public/css/tracker.css` for placement styling.

### M4: Ad Controls & Persistence
* The `tracker.js` script now dynamically injects ad controls (Minimize, Info, Close) based on `data-*` attributes.
* Buttons are accessible (`<button>` tags with `aria-label`).
* **FIX:** Implemented client-side persistence for "Close" and "Minimize" states.
* Admin can select `localStorage` (persistent) or `sessionStorage` (per-session) for persistence.
* Ad "Close" state is checked on page load, preventing the ad from ever appearing if previously closed.
* Added CSS for controls, info panel, and state classes (`.adcp-closed`, `.adcp-minimized`).

### M5: Robustness & Security
* **PERFORMANCE:** Scripts and styles are now loaded *conditionally*. They are only enqueued on pages where the `[adcp_campaign]` shortcode is actively used.
* **SECURITY:** Added a secure AJAX endpoint (`wp_ajax_adcp_dismiss_ad`) for optionally recording ad dismissals. The endpoint is protected with a WP Nonce.
* Created `TESTING.md` for a full manual test plan.
* Created this `CHANGELOG.md`.