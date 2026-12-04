/* Carrossel 3D ("Uma amostrinha") + corações flutuantes */
(function () {
  "use strict";

  /* ---------- Carrossel ---------- */
  var cover = document.getElementById("cover");
  var dotsBox = document.getElementById("cdots");
  if (cover) {
    var slides = Array.prototype.slice.call(cover.querySelectorAll(".cslide"));
    var dots = dotsBox ? Array.prototype.slice.call(dotsBox.children) : [];
    var total = slides.length;
    var current = Math.floor(total / 2); // começa no meio, como na página original
    var INTERVAL = 3200;
    var timer = null;

    function mod(n) { return ((n % total) + total) % total; }

    function render() {
      var l = mod(current - 1), r = mod(current + 1);
      slides.forEach(function (s, i) {
        s.classList.remove("is-left", "is-center", "is-right");
        if (i === current) s.classList.add("is-center");
        else if (i === l) s.classList.add("is-left");
        else if (i === r) s.classList.add("is-right");
      });
      dots.forEach(function (d, i) { d.classList.toggle("on", i === current); });
    }

    function go(i) { current = mod(i); render(); }
    function start() {
      stop();
      timer = setInterval(function () { go(current + 1); }, INTERVAL);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    // toque/arraste
    var startX = null;
    cover.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
    cover.addEventListener("touchcancel", function () { startX = null; start(); }, { passive: true });
    cover.addEventListener("touchend", function (e) {
      if (startX !== null) {
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 30) go(current + (dx < 0 ? 1 : -1));
      }
      startX = null; start();
    });
    // clique nos slides laterais
    slides.forEach(function (s, i) {
      s.addEventListener("click", function () { if (i !== current) { go(i); start(); } });
    });
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });

    render();
    start();
  }

  /* ---------- Corações flutuantes ---------- */
  var box = document.getElementById("embers");
  if (box && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    var HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-10.3-9.4C.4 8.9 1.6 5.6 4.6 4.9c1.9-.4 3.8.4 5 1.9l2.4 2.9 2.4-2.9c1.2-1.5 3.1-2.3 5-1.9 3 .7 4.2 4 2.9 6.7C20 15.7 12 21 12 21z"/></svg>';
    var COUNT = 30;
    function rnd(a, b) { return a + Math.random() * (b - a); }
    for (var i = 0; i < COUNT; i++) {
      var el = document.createElement("span");
      el.className = "ember";
      var size = rnd(9, 21);
      el.style.left = rnd(1, 96).toFixed(2) + "%";
      el.style.width = el.style.height = size.toFixed(1) + "px";
      el.style.setProperty("--sway", Math.round(rnd(-55, 55)) + "px");
      el.style.animationDuration = rnd(8, 16).toFixed(1) + "s";
      el.style.animationDelay = "-" + rnd(0, 12).toFixed(1) + "s";
      el.innerHTML = HEART;
      box.appendChild(el);
    }
  }
})();
