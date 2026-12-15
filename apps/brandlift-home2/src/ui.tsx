import type {PhotoSlot} from "./data";
import type {ButtonVariants} from "@heroui/react";
import type {ComponentProps, ReactNode} from "react";

import {Chip, buttonVariants} from "@heroui/react";
import {useEffect, useRef, useState} from "react";

import {photos} from "./data";

export const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

export const Container = ({className, ...props}: ComponentProps<"div">) => (
  <div className={cx("mx-auto w-full max-w-7xl px-5 sm:px-8", className)} {...props} />
);

export const Eyebrow = ({children}: {children: ReactNode}) => (
  <Chip className="gap-2 px-3 py-1 font-semibold" color="accent" size="md" variant="soft">
    <span className="bl-ping size-1.5 rounded-full bg-accent" />
    {children}
  </Chip>
);

export const SectionHeading = ({
  eyebrow,
  lead,
  title,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
}) => (
  <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center gap-4 text-center">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="text-ink text-3xl leading-tight font-extrabold sm:text-[2.75rem]">{title}</h2>
    {lead ? <p className="text-lg leading-relaxed text-muted">{lead}</p> : null}
  </div>
);

/** Anchor styled with HeroUI's button recipe, so navigation stays a real link. */
export const LinkButton = ({
  className,
  size = "md",
  variant = "primary",
  ...props
}: ComponentProps<"a"> & Pick<ButtonVariants, "variant" | "size">) => (
  <a className={buttonVariants({className, size, variant})} {...props} />
);

export const Reveal = ({
  as: Tag = "div",
  children,
  className,
  delay = 0,
}: {
  as?: "div" | "li" | "article";
  className?: string;
  delay?: number;
  children: ReactNode;
}) => {
  const ref = useRef<HTMLElement>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;

    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsIn(true);
          io.disconnect();
        }
      },
      {rootMargin: "0px 0px -8% 0px", threshold: 0.12},
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cx("bl-reveal", isIn && "is-in", className)}
      style={delay ? {transitionDelay: `${delay}ms`} : undefined}
    >
      {children}
    </Tag>
  );
};

const socialPaths: Record<string, string> = {
  Facebook:
    "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.2-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z",
  Instagram:
    "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.3c-.1-1.5-.4-2.8-1.5-3.8S17.2 3.1 15.7 3c-1.5-.1-6-.1-7.4 0-1.5.1-2.8.4-3.8 1.5S3.1 6.8 3 8.3c-.1 1.5-.1 6 0 7.4.1 1.5.4 2.8 1.5 3.8s2.3 1.4 3.8 1.5c1.5.1 6 .1 7.4 0 1.5-.1 2.8-.4 3.8-1.5s1.4-2.3 1.5-3.8c.1-1.5.1-5.9 0-7.4Zm-2 9.1a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3a3 3 0 0 1 1.7-1.7c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.3Z",
  LinkedIn:
    "M6.9 21H3.3V9.3h3.6V21ZM5.1 7.7A2.1 2.1 0 1 1 5.1 3.5a2.1 2.1 0 0 1 0 4.2ZM21 21h-3.6v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.7V9.3h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21Z",
};

export const SocialIcon = ({name}: {name: string}) => (
  <svg aria-hidden="true" fill="currentColor" height="18" viewBox="0 0 24 24" width="18">
    <path d={socialPaths[name]} />
  </svg>
);

export const photoUrl = (slot: PhotoSlot) => `${import.meta.env.BASE_URL}img/${slot}.webp`;

/** Pre-cropped, pre-masked photo: the file already has its final shape, so no object-fit games. */
export const Photo = ({
  alt,
  className,
  priority,
  slot,
}: {
  slot: PhotoSlot;
  alt: string;
  className?: string;
  priority?: boolean;
}) => {
  const [w, h] = photos[slot];

  return (
    <img
      alt={alt}
      className={cx("bl-photo", className)}
      decoding="async"
      draggable={false}
      fetchPriority={priority ? "high" : undefined}
      height={h}
      loading={priority ? "eager" : "lazy"}
      src={photoUrl(slot)}
      width={w}
    />
  );
};

const splitValue = (value: string) => {
  const m = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);

  return m
    ? {decimals: m[2]!.split(".")[1]?.length ?? 0, n: Number(m[2]), prefix: m[1]!, suffix: m[3]!}
    : null;
};

/** Counts up once when scrolled into view; SSR and no-JS render the final value. */
export const CountUp = ({className, value}: {value: string; className?: string}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const parts = splitValue(value);
    const el = ref.current;

    if (!parts || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const {decimals, n, prefix, suffix} = parts;
    let raf = 0;
    let armed = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!entry.isIntersecting) {
          if (!armed) {
            armed = true;
            setShown(`${prefix}${(0).toFixed(decimals)}${suffix}`);
          }

          return;
        }
        io.disconnect();
        if (!armed) return;
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / 1400);
          const eased = 1 - Math.pow(1 - p, 3);

          setShown(`${prefix}${(n * eased).toFixed(decimals)}${suffix}`);
          if (p < 1) raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
      },
      {threshold: 0.4},
    );

    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  );
};
