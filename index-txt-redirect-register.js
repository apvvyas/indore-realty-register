/* Registers the index.txt redirect service worker (index-txt-redirect-sw.js) for this site's folder
   (/indore-realty-register/ on GitHub Pages, / elsewhere).
   Loaded as a normal <script> in <head> by layout.tsx, so it runs while the page loads. */
(function () {
  "use strict";
  if (!("serviceWorker" in navigator)) return;
  var script = document.currentScript;
  var path = script && script.src ? new URL(script.src, location.href).pathname : "";
  var slash = path.lastIndexOf("/");
  // Without currentScript, fall back to the GitHub Pages folder when the page is inside it.
  var scope = slash >= 0 ? path.slice(0, slash + 1)
    : (location.pathname.indexOf("/indore-realty-register/") === 0 ? "/indore-realty-register/" : "/");
  window.addEventListener("load", function () {
    navigator.serviceWorker.register(scope + "index-txt-redirect-sw.js", { scope: scope, updateViaCache: "none" })
      .catch(function () { /* private mode or blocked storage: nav-txt-fix.js still covers loaded pages */ });
  });
})();
