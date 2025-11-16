# AdsCampaignPro v2.0.0 - Manual Test Plan

## M1: Admin & Meta
1.  **Test:** Create a new "Ad Campaign" post.
    * **Result:** Verify the "Placement & Controls" and "Admin Help" meta boxes are visible.
2.  **Test:** Paste a YouTube `<iframe>` embed code into the main editor. Click "Save."
    * **Result:** Re-open the post. The `<iframe>` code should be present, unchanged.
3.  **Test:** Paste a Google AdSense `<ins>` and `<script>` block. Click "Save."
    * **Result:** Re-open the post. The code should be present, unchanged.
4.  **Test:** Set Placement to `Fixed - Top of Page`, Z-Index to `12345`, and check all three "Controls" boxes. Click "Save."
    * **Result:** Re-open the post. All fields should retain their saved values.

## M2: Shortcode & Sanitization
1.  **Test:** Create a new page. Add the shortcode `[adcp_campaign id="YOUR_AD_ID"]` for the YouTube ad.
    * **Result:** View the page. The ad wrapper `<div>` should be present.
2.  **Test:** Inspect the page source.
    * **Result:** Verify the `<iframe>` is inside the wrapper. Verify the wrapper `div` has `data-placement`, `data-zindex="12345"`, `data-close="1"`, etc.
3.  **Test:** Create a new ad with malicious code: `<script>alert('XSS')</script>` (inline) and `<a href="javascript:alert(1)">Click me</a>`.
    * **Result:** View the page with this ad's shortcode. The inline script and the javascript link should be stripped. No `alert()` should fire.
4.  **Test:** Create an ad with a valid `<script src="..."></script>` tag.
    * **Result:** View the source. The `<script src="...">` tag *should* be present, as it's on the allowlist.

## M3: Frontend Placement
1.  **Test (Inline):** Set ad placement to `Inline`.
    * **Result:** The ad should appear exactly where the shortcode was placed.
2.  **Test (Fixed-Top):** Set placement to `Fixed - Top of Page`.
    * **Result:** The ad should be fixed to the top of the viewport. The page's `<body>` tag should have a `padding-top` equal to the ad's height.
3.  **Test (Fixed-Bottom):** Set placement to `Fixed - Bottom of Page`.
    * **Result:** The ad should be fixed to the bottom of the viewport.
4.  **Test (Selector):** Set placement to `Before Selector` and Selector to a valid class on your page (e.g., `.site-header` or `.entry-content`).
    * **Result:** The ad should appear directly before that element in the DOM.
5.  **Test (Selector Fallback):** Set placement to `After Selector` and Selector to a fake class (e.g., `.non-existent-class`).
    * **Result:** The ad should *not* appear where the shortcode is, but should "fallback" and appear as `Fixed - Top of Page`.

## M4: Controls & Persistence
1.  **Test (Controls):** View an ad with all controls enabled.
    * **Result:** The "Info," "Minimize," and "Close" buttons should be visible in the ad's header.
2.  **Test (Info):** Add "This is info text" to the "Info Button Text" field. Click the "i" button.
    * **Result:** The info panel should appear, showing the text. Clicking again should hide it.
3.  **Test (Minimize):** Click the "−" (Minimize) button.
    * **Result:** The ad's content should collapse. The button icon should change to "+". Clicking again should expand it.
4.  **Test (Close):** Click the "×" (Close) button.
    * **Result:** The ad should disappear. If it was `fixed-top`, the `body` padding should be removed.
5.  **Test (Persistence):** With the "Close" button, set persistence to `localStorage`. Close the ad.
    * **Result:** Refresh the page. The ad should *not* reappear.
6.  **Test (Persistence):** With the "Minimize" button, set persistence to `sessionStorage`. Minimize the ad.
    * **Result:** Refresh the page. The ad should *not* be minimized (session was cleared). Minimize it again, then navigate to another page and back. The ad *should* be minimized (session persists during navigation).

## M5: Robustness
1.  **Test (Conditional Load):** View a page *without* the `[adcp_campaign]` shortcode.
    * **Result:** View the page source. `tracker.js` and `tracker.css` should *not* be loaded.
2.  **Test (AJAX Dismissal):** Open the browser's Network tab. Click the "Close" button on an ad.
    * **Result:** A `POST` request to `admin-ajax.php` with `action=adcp_dismiss_ad` should appear. The response should be a JSON success.