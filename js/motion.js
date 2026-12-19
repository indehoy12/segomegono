/* Animasi situs: pintu pembuka, muncul saat scroll (naik/turun), progres scroll, tombol ke atas, transisi antar halaman. */
(function () {
"use strict";
var d = document, root = d.documentElement;
var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
var seen = new WeakSet(), io = null, ready = false, queue = [], started = false;

/* ---------- muncul saat scroll, dua arah ---------- */
function pos(a, b) {
  var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  return (Math.round(ra.top / 10) - Math.round(rb.top / 10)) || (ra.left - rb.left);
}
function onIO(entries) {
  var enter = [];
  entries.forEach(function (e) {
    var el = e.target;
    if (e.isIntersecting) { if (!el.classList.contains("in")) enter.push(el); }
    else {
      el.classList.remove("in");
      el.style.removeProperty("--d");
      el.classList.toggle("up-side", e.boundingClientRect.top < 0); /* keluar lewat atas: nanti masuk dari atas */
    }
  });
  enter.sort(pos).forEach(function (el, i) {
    el.style.setProperty("--d", Math.min(i, 6) * 0.08 + "s");
    el.classList.add("in");
  });
}
function watch(el) {
  if (seen.has(el)) return;
  seen.add(el);
  if (reduce || !("IntersectionObserver" in window)) { el.classList.add("in"); return; }
  if (!ready) { queue.push(el); return; }
  io.observe(el);
}
function scan(scope) {
  var list = (scope || d).querySelectorAll(".rv");
  for (var i = 0; i < list.length; i++) watch(list[i]);
}
function start() {
  if (started) return; started = true;
  if ("IntersectionObserver" in window) io = new IntersectionObserver(onIO, { threshold: 0.08, rootMargin: "-4% 0px -8% 0px" });
  ready = true; root.classList.add("ready");
  var q = queue; queue = [];
  q.forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
}
window.SegoMotion = { scan: scan };
scan();

/* ---------- animasi pembuka ---------- */
var curtain = d.getElementById("curtain");
if (root.classList.contains("intro") && curtain) {
  var t0 = Date.now(), opened = false;
  var open = function () {
    if (opened) return; opened = true;
    root.classList.add("intro-open");
    setTimeout(start, 650);
    setTimeout(function () { root.classList.remove("intro"); if (curtain.parentNode) curtain.parentNode.removeChild(curtain); }, 1800);
  };
  var go = function () { setTimeout(open, Math.max(0, 1200 - (Date.now() - t0))); };
  if (d.readyState === "complete") go(); else window.addEventListener("load", go);
  setTimeout(open, 3200);
  try { sessionStorage.setItem("sm_intro", "1"); } catch (e) {}
} else {
  if (curtain && curtain.parentNode) curtain.parentNode.removeChild(curtain);
  start();
}

/* ---------- progres scroll, tombol ke atas, parallax ---------- */
var bar = d.createElement("div");
bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i></i>";
d.body.appendChild(bar);
var barI = bar.firstChild;
var up = d.createElement("button");
up.type = "button"; up.className = "totop"; up.setAttribute("aria-label", "Kembali ke atas");
up.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>';
up.onclick = function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); };
d.body.appendChild(up);
var heroImg = d.querySelector(".hero-art img"), wide = window.matchMedia && matchMedia("(min-width: 900px)");
var tick = false;
function frame() {
  tick = false;
  var y = window.scrollY || window.pageYOffset, h = root.scrollHeight - window.innerHeight;
  barI.style.setProperty("--p", h > 0 ? Math.min(1, y / h).toFixed(4) : 0);
  up.classList.toggle("show", y > 700);
  if (heroImg && !reduce && wide && wide.matches && y < 900) heroImg.style.translate = "0 " + Math.round(y * 0.05) + "px";
}
window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
window.addEventListener("resize", frame);
frame();

/* ---------- transisi saat pindah halaman ---------- */
d.addEventListener("click", function (e) {
  if (reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var a = e.target.closest && e.target.closest("a[href]");
  if (!a || a.target || a.hasAttribute("download")) return;
  var u;
  try { u = new URL(a.href, location.href); } catch (x) { return; }
  if (u.origin !== location.origin || u.pathname === location.pathname || !/(\.html|\/)$/.test(u.pathname)) return;
  e.preventDefault();
  root.classList.add("leaving");
  setTimeout(function () { location.href = a.href; }, 240);
});
window.addEventListener("pageshow", function (ev) { if (ev.persisted) root.classList.remove("leaving"); });
})();
