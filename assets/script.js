(function () {
  var list = document.querySelector("nav ul"),
    links = [].slice.call(list.querySelectorAll("a")),
    secs = links.map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    }),
    now = -1,
    queued = false;
  function update() {
    queued = false;
    var i = -1,
      end =
        innerHeight + scrollY >=
        document.documentElement.scrollHeight - 2;
    secs.forEach(function (s, n) {
      if (s.getBoundingClientRect().top < innerHeight * 0.35) i = n;
    });
    if (end) i = secs.length - 1;
    if (i === now) return;
    now = i;
    links.forEach(function (a, n) {
      n === i
        ? a.setAttribute("aria-current", "true")
        : a.removeAttribute("aria-current");
    });
    list.scrollLeft =
      i < 0
        ? 0
        : links[i].offsetLeft -
          (list.clientWidth - links[i].offsetWidth) / 2;
  }
  addEventListener(
    "scroll",
    function () {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  addEventListener("resize", update);
  update();
})();
