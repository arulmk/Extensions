// PhoneBox YouTube Ad Skipper
// Clicks the "Skip Ad" button and closes overlay ads as soon as they appear.
(function () {
  "use strict";

  const SKIP_SELECTORS = [
    ".ytp-ad-skip-button",
    ".ytp-ad-skip-button-modern",
    ".ytp-skip-ad-button",
    "button.ytp-ad-skip-button-slot",
  ];
  const CLOSE_SELECTORS = [".ytp-ad-overlay-close-button"];

  function clickFirst(selectors) {
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && el.offsetParent !== null) {
        el.click();
        return true;
      }
    }
    return false;
  }

  function trySkip() {
    try {
      clickFirst(SKIP_SELECTORS);
      clickFirst(CLOSE_SELECTORS);
    } catch (err) {
      // Never let a page change break the page itself.
    }
  }

  // Watch for the button being added to the page.
  const observer = new MutationObserver(trySkip);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Backup check in case a mutation is missed.
  setInterval(trySkip, 500);
  trySkip();
})();
