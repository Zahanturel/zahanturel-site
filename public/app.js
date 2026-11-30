// Calm motion: story lines sharpen as they arrive, rows slide in once, the island shrinks a little on scroll.
// Without JavaScript everything is simply visible (the .js class is only added here).
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var island = document.querySelector(".island");
  var items = Array.prototype.slice.call(document.querySelectorAll(".story .l, .pillar, .built a, .shots .ph, .os"));
  items.forEach(function (el) { if (!el.classList.contains("l")) el.classList.add("rv"); });
  if (calm) { items.forEach(function (el) { el.classList.add("in"); }); return; }
  var pending = items.slice();
  function check() {
    var limit = window.innerHeight * 0.88, n = 0;
    pending = pending.filter(function (el) {
      var r = el.getClientRects()[0];
      if (r && r.top < limit && r.bottom > 0) {
        el.style.transitionDelay = (n++ % 3) * 90 + "ms";
        el.classList.add("in");
        return false;
      }
      return true;
    });
    if (island) island.classList.toggle("sm", window.scrollY > 40);
  }
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check);
  check();
})();
