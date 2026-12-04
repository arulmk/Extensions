// PhoneBox YouTube Ad Skipper
// 1. Clicks the "Skip Ad" button when YouTube shows it.
// 2. If an ad is playing with no skip button, jumps the ad video to its end.
(function () {
  "use strict";

  const SKIP_SELECTORS = [
    ".ytp-ad-skip-button",
    ".ytp-ad-skip-button-modern",
    ".ytp-skip-ad-button",
    ".ytp-ad-skip-button-slot button",
    "button.ytp-ad-skip-button-slot",
    "[class*='skip-button'] button",
  ];
  const CLOSE_SELECTORS = [".ytp-ad-overlay-close-button", ".ytp-ad-overlay-close-container"];

  function clickFirst(selectors) {
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) {
        el.click();
        return true;
      }
    }
    return false;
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
      clickFirst(SKIP_SELECTORS);
      clickFirst(CLOSE_SELECTORS);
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
