/* GitHub Pages + Next.js static export: after a new UI deploy, an already-open tab still runs the old build.
   When it soft-navigates (sidebar / in-app link), Next.js fetches <route>/index.txt, sees a different build id,
   and falls back to a full browser navigation to that index.txt URL, which shows raw RSC text.
   This listener catches any browser navigation to a *.txt route payload and sends it to the real HTML page instead.
   Normal soft navigation (history.pushState) never fires a navigate event for a document, so it is untouched. */
(function () {
  if (!window.navigation || !window.navigation.addEventListener) return;
  function htmlUrlFor(raw) {
    try {
      var u = new URL(raw, location.href);
      if (u.origin !== location.origin) return null;
      if (/\/index\.txt$/.test(u.pathname)) u.pathname = u.pathname.slice(0, -"index.txt".length);
      else if (/\.txt$/.test(u.pathname)) u.pathname = u.pathname.slice(0, -".txt".length) + "/";
      else return null;
      u.searchParams.delete("_rsc");
      return u.href;
    } catch (e) {
      return null;
    }
  }
  window.navigation.addEventListener("navigate", function (e) {
    if (!e.canIntercept || e.hashChange || e.downloadRequest) return;
    var to = htmlUrlFor(e.destination.url);
    if (!to) return;
    e.preventDefault();
    if (e.navigationType === "replace") location.replace(to);
    else location.assign(to);
  });
})();
