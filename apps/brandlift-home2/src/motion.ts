/**
 * Site-wide pointer and scroll effects, attached once with delegated listeners so they work on
 * every page without touching component code:
 *
 * - Spotlight: cards (`.card`, `.bl-spot`) get a soft glow that follows the cursor.
 * - Glow: sections with `data-glow` get a large cursor-following light.
 * - Tilt: `data-tilt` elements lean toward the cursor in 3D.
 * - Magnet: primary buttons drift slightly toward the cursor.
 * - Scroll progress: a thin brand-gradient bar at the top of long pages.
 *
 * Everything only writes CSS custom properties; styles.css decides what they do, and turns the
 * movement off for prefers-reduced-motion and touch-only devices.
 */
const SPOT = ".card, .bl-spot";
const MAGNET = ".button--primary";

export const initMotion = () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  let tilted: HTMLElement | null = null;
  let magnet: HTMLElement | null = null;
  let frame = 0;
  let last: PointerEvent | null = null;

  const release = (el: HTMLElement | null, props: string[]) => {
    if (el) for (const p of props) el.style.removeProperty(p);
  };

  const apply = () => {
    frame = 0;
    const e = last;

    if (!e) return;
    const target = e.target as Element | null;

    const spot = target?.closest?.<HTMLElement>(SPOT);

    if (spot) {
      const box = spot.getBoundingClientRect();

      spot.style.setProperty("--mx", `${e.clientX - box.left}px`);
      spot.style.setProperty("--my", `${e.clientY - box.top}px`);
    }

    const glow = target?.closest?.<HTMLElement>("[data-glow]");

    if (glow) {
      const box = glow.getBoundingClientRect();

      glow.style.setProperty("--gx", `${e.clientX - box.left}px`);
      glow.style.setProperty("--gy", `${e.clientY - box.top}px`);
    }

    if (reduced.matches || !finePointer.matches) return;

    const tilt = target?.closest?.<HTMLElement>("[data-tilt]") ?? null;

    if (tilt !== tilted) {
      release(tilted, ["--rx", "--ry"]);
      tilted = tilt;
    }
    if (tilt) {
      const box = tilt.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width - 0.5;
      const py = (e.clientY - box.top) / box.height - 0.5;

      tilt.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
      tilt.style.setProperty("--ry", `${(px * 9).toFixed(2)}deg`);
    }

    const button = target?.closest?.<HTMLElement>(MAGNET) ?? null;

    if (button !== magnet) {
      release(magnet, ["--tx", "--ty"]);
      magnet = button;
    }
    if (button) {
      const box = button.getBoundingClientRect();

      button.style.setProperty(
        "--tx",
        `${((e.clientX - box.left - box.width / 2) * 0.18).toFixed(1)}px`,
      );
      button.style.setProperty(
        "--ty",
        `${((e.clientY - box.top - box.height / 2) * 0.3).toFixed(1)}px`,
      );
    }
  };

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    },
    {passive: true},
  );
  document.documentElement.addEventListener("pointerleave", () => {
    release(tilted, ["--rx", "--ry"]);
    release(magnet, ["--tx", "--ty"]);
    tilted = magnet = null;
  });

  // Scroll progress bar, outside the React root so hydration never sees it.
  const bar = document.createElement("div");

  bar.className = "bl-scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      bar.classList.toggle("is-on", max > 400 && window.scrollY > 8);
    });
  };

  window.addEventListener("scroll", onScroll, {passive: true});
  window.addEventListener("resize", onScroll, {passive: true});
  onScroll();
};
