// PhoneBox YouTube Ad Skipper
// 1. Clicks the "Skip" / "Skip Ad" button when YouTube shows it. Matches by class name
//    and by visible text, so it still works when YouTube renames classes.
// 2. If an ad is playing with no skip button, jumps the ad video to its end.
(function () {
  "use strict";

  const SKIP_CLASS_SELECTORS = [
    ".ytp-ad-skip-button",
    ".ytp-ad-skip-button-modern",
    ".ytp-skip-ad-button",
    ".ytp-ad-skip-button-slot button",
    "button.ytp-ad-skip-button-slot",
  ];
  const CLOSE_SELECTORS = [".ytp-ad-overlay-close-button", ".ytp-ad-overlay-close-container"];
  const SKIP_TEXT = /^\s*skip( ad)?\b/i;

  function isVisible(el) {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function clickSkipButton() {
    const player = document.querySelector(".html5-video-player");
    if (!player) return false;

    for (const sel of SKIP_CLASS_SELECTORS) {
      const el = player.querySelector(sel);
      if (el && isVisible(el)) {
        el.click();
        return true;
      }
    }

    // Fallback: any visible element inside the player whose text or label says "Skip".
    const candidates = player.querySelectorAll(
      "button, [role='button'], div, span, [class*='skip'], [aria-label*='Skip' i]"
    );
    // Several nested elements can carry the same text; take the innermost (last in document order).
    let match = null;
    for (const el of candidates) {
      const label = el.getAttribute("aria-label") || "";
      const text = (el.textContent || "").trim();
      if (text.length < 30 && (SKIP_TEXT.test(text) || /^skip/i.test(label)) && isVisible(el)) {
        match = el;
      }
    }
    if (match) {
      const target = match.closest("button, [role='button']") || match;
      target.click();
      return true;
    }
    return false;
  }

  function clickCloseButtons() {
    for (const sel of CLOSE_SELECTORS) {
      const el = document.querySelector(sel);
      if (el && isVisible(el)) el.click();
    }
  }

  function fastForwardAd() {
    const player = document.querySelector(".html5-video-player");
    if (!player || !player.classList.contains("ad-showing")) return;
    const video = player.querySelector("video");
    if (video && isFinite(video.duration) && video.duration > 0) {
      video.muted = true;
      video.currentTime = video.duration;
    }
  }

  function trySkip() {
    try {
      clickSkipButton();
      clickCloseButtons();
      fastForwardAd();
    } catch (err) {
      // Never let a page change break the page itself.
    }
  }

  const observer = new MutationObserver(trySkip);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setInterval(trySkip, 300);
  trySkip();
})();
