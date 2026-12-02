/* Northfield PWA registration: no private pages or API data are cached. */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js").catch((error) => {
      console.warn("Northfield app installation support unavailable:", error);
    });
  });
}
