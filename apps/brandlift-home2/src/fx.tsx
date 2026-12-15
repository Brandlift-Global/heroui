/**
 * Decorative motion components. All are aria-hidden or keep their text accessible, pause when
 * off-screen or in a hidden tab, and fall back to a still frame for prefers-reduced-motion.
 */
import {Fragment, useEffect, useRef, useState} from "react";

import {cx} from "./ui";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `onVisible(true|false)` as the element enters/leaves the viewport and the tab hides. */
const watchVisibility = (el: Element, onVisible: (visible: boolean) => void) => {
  let inView = false;
  const update = () => onVisible(inView && document.visibilityState === "visible");
  const io = new IntersectionObserver(([entry]) => {
    inView = Boolean(entry?.isIntersecting);
    update();
  });

  io.observe(el);
  document.addEventListener("visibilitychange", update);

  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
};

type Dot = {x: number; y: number; vx: number; vy: number; r: number};

/**
 * Interactive constellation: drifting nodes linked by faint lines, drawn toward the cursor.
 * Colour follows the theme through the --bl-particle custom property.
 */
export const ParticleField = ({className, density = 1}: {className?: string; density?: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const host = canvas?.parentElement?.parentElement ?? canvas?.parentElement;

    if (!canvas || !ctx || !host) return;
    const still = reducedMotion();
    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let raf = 0;
    let running = false;
    let rgb = "124, 92, 255";
    let alpha = 0.3;
    let frame = 0;
    const pointer = {active: false, x: 0, y: 0};

    const readColor = () => {
      const style = getComputedStyle(canvas);

      rgb = style.getPropertyValue("--bl-particle").trim() || rgb;
      alpha = Number(style.getPropertyValue("--bl-particle-alpha")) || alpha;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();

      w = box.width;
      h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(28, (w * h) / 14000)) * density);

      dots = Array.from({length: count}, () => ({
        r: Math.random() * 1.6 + 0.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        x: Math.random() * w,
        y: Math.random() * h,
      }));
    };

    const draw = () => {
      if (frame++ % 60 === 0) readColor();
      ctx.clearRect(0, 0, w, h);
      const link = Math.min(150, Math.max(110, w / 9));

      for (const d of dots) {
        if (!still) {
          if (pointer.active) {
            const dx = pointer.x - d.x;
            const dy = pointer.y - d.y;
            const dist = Math.hypot(dx, dy);

            if (dist < 200 && dist > 1) {
              d.vx += (dx / dist) * 0.012;
              d.vy += (dy / dist) * 0.012;
            }
          }
          d.vx *= 0.985;
          d.vy *= 0.985;
          if (Math.hypot(d.vx, d.vy) < 0.12) {
            d.vx += (Math.random() - 0.5) * 0.05;
            d.vy += (Math.random() - 0.5) * 0.05;
          }
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < -20) d.x = w + 20;
          if (d.x > w + 20) d.x = -20;
          if (d.y < -20) d.y = h + 20;
          if (d.y > h + 20) d.y = -20;
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]!;

        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j]!;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);

          if (dist < link) {
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / link) * alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y);

          if (dist < 180) {
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 180) * alpha * 1.8})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.9, alpha * 2.6)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();

      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    readColor();
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw();
    });

    ro.observe(canvas);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const stopWatching = still
      ? () => {}
      : watchVisibility(canvas, (visible) => {
          if (visible && !running) {
            running = true;
            raf = requestAnimationFrame(draw);
          } else if (!visible) {
            running = false;
            cancelAnimationFrame(raf);
          }
        });

    if (still) draw();
    const themeObserver = new MutationObserver(() => {
      readColor();
      if (!running) draw();
    });

    themeObserver.observe(document.documentElement, {attributeFilter: ["data-theme"]});

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      stopWatching();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cx("bl-particles pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
};

/** Bar chart that keeps "receiving data": heights drift every couple of seconds. */
export const LiveBars = ({initial}: {initial: number[]}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [bars, setBars] = useState(initial);

  useEffect(() => {
    const el = ref.current;

    if (!el || reducedMotion()) return;
    let timer = 0;
    const stop = watchVisibility(el, (visible) => {
      window.clearInterval(timer);
      if (visible) {
        timer = window.setInterval(() => {
          setBars((prev) =>
            prev.map((h) => Math.max(22, Math.min(96, h + (Math.random() - 0.45) * 34))),
          );
        }, 1800);
      }
    });

    return () => {
      window.clearInterval(timer);
      stop();
    };
  }, []);

  return (
    <div ref={ref} className="flex h-14 items-end gap-1.5">
      {bars.map((h, i) => (
        <div
          key={i}
          className={cx(
            "bl-bar bl-live-bar flex-1 rounded-md",
            i > 0 && i < bars.length - 1
              ? "from-brand bg-gradient-to-t to-violet-400"
              : "bg-slate-200",
          )}
          style={{animationDelay: `${500 + i * 80}ms`, height: `${h}%`}}
        />
      ))}
    </div>
  );
};

/** Typewriter that cycles through short status lines. Decorative: screen readers get the first. */
export const TypeLine = ({className, lines}: {lines: string[]; className?: string}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(lines[0] ?? "");

  useEffect(() => {
    const el = ref.current;

    if (!el || reducedMotion() || lines.length < 2) return;
    let line = 0;
    let chars = lines[0]!.length;
    let deleting = true;
    let timer = 0;
    let active = false;
    const step = () => {
      if (!active) return;
      const current = lines[line]!;
      let delay = deleting ? 28 : 55;

      if (deleting) {
        chars--;
        if (chars <= 0) {
          deleting = false;
          line = (line + 1) % lines.length;
          delay = 350;
        }
      } else {
        chars++;
        if (chars >= lines[line]!.length) {
          deleting = true;
          delay = 2200;
        }
      }
      setText((deleting ? current : lines[line]!).slice(0, Math.max(0, chars)));
      timer = window.setTimeout(step, delay);
    };
    const stop = watchVisibility(el, (visible) => {
      window.clearTimeout(timer);
      active = visible;
      if (visible) timer = window.setTimeout(step, 2200);
    });

    return () => {
      active = false;
      window.clearTimeout(timer);
      stop();
    };
  }, [lines]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{lines[0]}</span>
      <span aria-hidden="true" className="bl-caret" />
    </span>
  );
};

/** Splits text into words that blur-and-rise in one after another (pure CSS, works without JS). */
export const SplitWords = ({
  delay = 0,
  step = 60,
  text,
}: {
  text: string;
  delay?: number;
  step?: number;
}) => {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="bl-word" style={{animationDelay: `${delay + i * step}ms`}}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
};
