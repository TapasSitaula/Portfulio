const preloader = document.querySelector("#preloader");
const skipLoader = document.querySelector("#skipLoader");
const fullNameRevealTime = 1900;
const holdAfterRevealTime = 5000;
let preloaderTimer;

function hidePreloader() {
  preloader?.classList.add("is-hidden");
  window.clearTimeout(preloaderTimer);
}

skipLoader?.addEventListener("click", hidePreloader);
window.addEventListener("load", () => {
  preloaderTimer = window.setTimeout(
    hidePreloader,
    fullNameRevealTime + holdAfterRevealTime,
  );
});
