(function () {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches, calm = !matchMedia("(prefers-reduced-motion: reduce)").matches;
// sticky nav: shrink, scroll progress, active link
const nav = $(".nav");
if (nav) {
  nav.insertAdjacentHTML("beforeend", '<div class="progress" aria-hidden="true"></div>');
  const bar = $(".progress", nav); let tick = false;
  const onScroll = () => { if (tick) return; tick = true; requestAnimationFrame(() => { const y = scrollY, h = document.documentElement.scrollHeight - innerHeight; nav.classList.toggle("scrolled", y > 40); bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")"; tick = false; }); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const links = new Map($$("#nav a").map(a => [a.getAttribute("href"), a]));
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.remove("active")); const a = links.get("#" + e.target.id); if (a) a.classList.add("active"); } }), { rootMargin: "-45% 0px -50% 0px" });
  ["work", "design", "build", "about", "contact"].forEach(id => { const s = document.getElementById(id); if (s && !s.hidden) spy.observe(s); });
}
// scroll reveal variants (the base fade-in comes from fun.js)
$$(".photo").forEach(e => e.classList.add("rv-l"));
$$("#aboutText p,.cert").forEach(e => e.classList.add("rv-r"));
$$(".kit > div,.boxes > div").forEach(e => e.classList.add("rv-z"));
if (fine && calm) {
  // cursor spotlight
  document.body.insertAdjacentHTML("beforeend", '<div class="spot" aria-hidden="true"></div>');
  const spot = $(".spot"); let px = 0, py = 0, raf = 0;
  addEventListener("pointermove", e => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(() => { spot.style.setProperty("--x", px + "px"); spot.style.setProperty("--y", py + "px"); raf = 0; }); }, { passive: true });
  // magnetic buttons
  const mag = el => {
    if (el._m) return; el._m = 1;
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); el.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.4).toFixed(1) + "px)"; });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    el.addEventListener("pointerdown", () => { el.style.transform += " scale(.96)"; });
  };
  document.addEventListener("pointerover", e => { const b = e.target.closest && e.target.closest(".btn"); if (b) mag(b); });
  // tilt cards with a light that follows the cursor
  const sel = ".card[data-id]";
  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(sel); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.classList.add("tilting"); c.style.setProperty("--rx", ((0.5 - y) * 8).toFixed(2) + "deg"); c.style.setProperty("--ry", ((x - 0.5) * 8).toFixed(2) + "deg");
    c.style.setProperty("--cx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--cy", (y * 100).toFixed(1) + "%");
  }, { passive: true });
  document.addEventListener("pointerout", e => { const c = e.target.closest && e.target.closest(sel); if (c && !c.contains(e.relatedTarget)) { c.classList.remove("tilting"); c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); } });
}
})();
