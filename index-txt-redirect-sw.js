/* GitHub Pages + Next.js static export: keep browsers off raw .../index.txt pages.
   After a new UI deploy, an already-open tab still runs the old build. On a sidebar / in-app navigation Next.js
   fetches <route>/index.txt, sees a different build id and falls back to a full browser navigation to that
   index.txt URL. GitHub Pages serves it as text/plain, so the browser shows raw RSC text and no page script runs.
   Tabs opened before the earlier nav-txt-fix.js shipped do not have that fix, and a reload / typed / restored
   index.txt URL never runs page script either.
   This service worker intercepts only top-level document navigations (request.mode === "navigate") to an
   .../index.txt route payload and redirects them to the matching HTML page. Next.js background fetches of
   index.txt (mode "cors" / "same-origin") are not touched. Nothing is cached: every other request goes to the network. */
(function () {
  "use strict";

  function htmlUrlFor(raw) {
    var url = new URL(raw);
    if (!/\/index\.txt$/.test(url.pathname)) return null;
    url.pathname = url.pathname.slice(0, -"index.txt".length);
    url.searchParams.delete("_rsc");
    return url.href;
  }

  self.addEventListener("install", function () {
    self.skipWaiting();
  });

  self.addEventListener("activate", function (event) {
    event.waitUntil(self.clients.claim());
  });

  self.addEventListener("fetch", function (event) {
    var request = event.request;
    if (request.mode !== "navigate" || request.method !== "GET") return;
    var target = htmlUrlFor(request.url);
    if (!target) return;
    event.respondWith(Promise.resolve(Response.redirect(target, 302)));
  });
})();
