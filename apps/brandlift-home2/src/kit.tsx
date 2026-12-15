import type {PhotoSlot} from "./data";
import type {ReactNode} from "react";

import {ArrowRight, Check, ChevronDown, CircleCheck, Comment} from "@gravity-ui/icons";
import {Accordion, Breadcrumbs, Card, Chip} from "@heroui/react";

import {ParticleField} from "./fx";
import {Container, CountUp, Eyebrow, LinkButton, Photo, Reveal, cx} from "./ui";

export type IconType = typeof Check;
export type Cta = {href: string; label: string};

/* ---------- headings ---------- */

export const Grad = ({children}: {children: ReactNode}) => (
  <span className="bl-accent-text">{children}</span>
);

export const Heading = ({
  align = "center",
  className,
  dark,
  eyebrow,
  lead,
  title,
}: {
  title: ReactNode;
  eyebrow?: string;
  lead?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}) => (
  <div
    className={cx(
      "mb-14 flex max-w-2xl flex-col gap-4",
      align === "center" ? "mx-auto items-center text-center" : "items-start",
      className,
    )}
  >
    {eyebrow ? (
      dark ? (
        <Chip className="gap-2 bg-white/10 px-3 py-1 font-semibold text-violet-200" size="md">
          <span className="size-1.5 rounded-full bg-violet-300" />
          {eyebrow}
        </Chip>
      ) : (
        <Eyebrow>{eyebrow}</Eyebrow>
      )
    ) : null}
    <h2
      className={cx(
        "text-3xl leading-[1.12] font-extrabold sm:text-[2.6rem]",
        dark ? "text-white" : "text-ink",
      )}
    >
      {title}
    </h2>
    {lead ? (
      <p className={cx("text-lg leading-relaxed", dark ? "text-white/70" : "text-muted")}>{lead}</p>
    ) : null}
  </div>
);

/* ---------- section shells ---------- */

const tones = {
  dark: "bl-noise-dark text-white",
  soft: "bg-soft",
  white: "bg-page",
} as const;

export const Section = ({
  children,
  className,
  id,
  tone = "white",
}: {
  children: ReactNode;
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
}) => (
  <section
    className={cx("relative isolate overflow-hidden py-24 sm:py-28", tones[tone], className)}
    id={id}
  >
    {tone === "dark" ? (
      <div aria-hidden="true" className="bl-grid-dark absolute inset-0 -z-10" />
    ) : null}
    <Container className="relative">{children}</Container>
  </section>
);

/* ---------- page hero ---------- */

export const PageHero = ({
  aside,
  children,
  crumbs,
  eyebrow,
  lead,
  primary,
  secondary,
  title,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  crumbs?: Cta[];
  primary?: Cta;
  secondary?: Cta;
  aside?: ReactNode;
  children?: ReactNode;
}) => (
  <section data-glow className="bg-soft relative isolate overflow-hidden">
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="bl-grid-bg absolute inset-0" />
      <ParticleField className="opacity-60" density={0.7} />
      <div className="bl-orb top-[-20%] left-[-8%] size-[440px] bg-violet-300" />
      <div
        className="bl-orb top-[10%] right-[-12%] size-[480px] bg-indigo-200"
        style={{animationDelay: "-6s"}}
      />
    </div>
    <Container
      className={cx(
        "grid items-center gap-14 pt-10 pb-20 sm:pt-14 lg:pb-28",
        aside ? "lg:grid-cols-[1.05fr_1fr] lg:gap-12" : "",
      )}
    >
      <div
        className={cx(
          "flex flex-col gap-6",
          aside ? "items-start" : "mx-auto max-w-3xl items-center text-center",
        )}
      >
        {crumbs ? (
          <Breadcrumbs className="bl-enter mb-2 text-sm">
            <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
            {crumbs.map((c, i) => (
              <Breadcrumbs.Item key={c.label} href={i < crumbs.length - 1 ? c.href : undefined}>
                {c.label}
              </Breadcrumbs.Item>
            ))}
          </Breadcrumbs>
        ) : null}
        <div className="bl-enter" style={{animationDelay: "40ms"}}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1
          className="bl-enter text-ink text-[2.4rem] leading-[1.07] font-extrabold tracking-[-0.035em] sm:text-[3.4rem] lg:text-[3.75rem]"
          style={{animationDelay: "100ms"}}
        >
          {title}
        </h1>
        <p
          className="bl-enter text-body max-w-[560px] text-lg leading-[1.7]"
          style={{animationDelay: "160ms"}}
        >
          {lead}
        </p>
        {primary || secondary ? (
          <div className="bl-enter flex flex-wrap gap-3" style={{animationDelay: "220ms"}}>
            {primary ? (
              <LinkButton
                className="h-13 rounded-2xl px-7 text-[15px]"
                href={primary.href}
                size="lg"
              >
                {primary.label} <ArrowRight height={16} width={16} />
              </LinkButton>
            ) : null}
            {secondary ? (
              <LinkButton
                className="bg-card/70 h-13 rounded-2xl border-[1.5px] px-7 text-[15px] backdrop-blur hover:border-accent hover:text-accent"
                href={secondary.href}
                size="lg"
                variant="outline"
              >
                {secondary.label}
              </LinkButton>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
      {aside ? (
        <div
          className="bl-enter relative mx-auto w-full max-w-[540px]"
          style={{animationDelay: "180ms"}}
        >
          <div data-tilt className="relative">
            {aside}
          </div>
        </div>
      ) : null}
    </Container>
  </section>
);

/* ---------- cards & grids ---------- */

const iconTones = [
  "bg-violet-100 text-violet-700",
  "bg-indigo-100 text-indigo-600",
  "bg-fuchsia-100 text-fuchsia-600",
  "bg-sky-100 text-sky-600",
  "bg-emerald-100 text-emerald-600",
  "bg-amber-100 text-amber-600",
];

export const IconTile = ({icon: Icon, index = 0}: {icon: IconType; index?: number}) => (
  <span
    className={cx(
      "grid size-12 shrink-0 place-items-center rounded-2xl",
      iconTones[index % iconTones.length],
    )}
  >
    <Icon height={22} width={22} />
  </span>
);

export type Feature = {
  title: string;
  body: string;
  icon?: IconType;
  kicker?: string;
  tags?: string[];
  list?: string[];
};

export const FeatureGrid = ({cols = 3, items}: {items: Feature[]; cols?: 2 | 3 | 4}) => (
  <div
    className={cx(
      "grid gap-5 sm:grid-cols-2",
      cols === 3 && "lg:grid-cols-3",
      cols === 4 && "lg:grid-cols-4",
    )}
  >
    {items.map((f, i) => (
      <Reveal key={f.title} className="flex" delay={(i % cols) * 80}>
        <Card className="group bg-card flex w-full gap-4 rounded-[24px] border border-border p-7 shadow-[0_1px_2px_rgb(15_23_42/0.04)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_24px_50px_rgb(83_49_201/0.1)]">
          <div className="flex items-center justify-between">
            {f.icon ? <IconTile icon={f.icon} index={i} /> : null}
            {f.kicker ? (
              <span className="bl-accent-text font-display text-sm font-extrabold tracking-widest">
                {f.kicker}
              </span>
            ) : null}
          </div>
          <h3 className="text-ink text-xl leading-snug font-bold">{f.title}</h3>
          <p className="text-[15px] leading-relaxed text-muted">{f.body}</p>
          {f.list ? <CheckList className="mt-1" items={f.list} /> : null}
          {f.tags ? (
            <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {f.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </Card>
      </Reveal>
    ))}
  </div>
);

export const CheckList = ({
  className,
  columns,
  dark,
  items,
}: {
  items: ReactNode[];
  className?: string;
  dark?: boolean;
  columns?: boolean;
}) => (
  <ul className={cx(columns ? "grid gap-3 sm:grid-cols-2" : "flex flex-col gap-2.5", className)}>
    {items.map((item, i) => (
      <li
        key={i}
        className={cx("flex items-start gap-2.5 text-[15px]", dark ? "text-white/85" : "text-body")}
      >
        <span
          className={cx(
            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
            dark ? "bg-emerald-400/20 text-emerald-300" : "bg-emerald-100 text-emerald-600",
          )}
        >
          <Check height={12} width={12} />
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/* ---------- process ---------- */

export type Step = {title: string; body: string; tags?: string[]};

export const Steps = ({items}: {items: Step[]}) => (
  <ol
    className={cx(
      "relative grid gap-6 sm:grid-cols-2",
      items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
    )}
  >
    <span
      aria-hidden="true"
      className="bl-dashed-x absolute top-8 right-[10%] left-[10%] hidden h-[2px] lg:block"
    />
    {items.map((s, i) => (
      <Reveal key={s.title} as="li" className="relative flex" delay={i * 90}>
        <Card className="bg-card flex w-full gap-4 rounded-[24px] border border-border p-7 shadow-[0_1px_2px_rgb(15_23_42/0.04)]">
          <span className="font-display grid size-16 place-items-center rounded-2xl bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-2xl font-extrabold text-white shadow-[0_12px_28px_rgb(100_64_232/0.3)] ring-8 ring-white">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-ink text-xl font-bold">{s.title}</h3>
          <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
          {s.tags ? (
            <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
              {s.tags.map((t) => (
                <Chip key={t} color="accent" size="sm" variant="soft">
                  {t}
                </Chip>
              ))}
            </div>
          ) : null}
        </Card>
      </Reveal>
    ))}
  </ol>
);

/* ---------- numbers ---------- */

export type Stat = {value: string; label: string};

export const StatGrid = ({className, items}: {items: Stat[]; className?: string}) => (
  <dl
    className={cx(
      "grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2",
      items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
      className,
    )}
  >
    {items.map((s, i) => (
      <Reveal key={s.label} className="flex" delay={i * 90}>
        <div className="bg-card/80 flex w-full flex-col-reverse gap-2 px-8 py-10 backdrop-blur">
          <dt className="text-sm font-semibold text-white/65">{s.label}</dt>
          <dd className="font-display bg-gradient-to-br from-white to-violet-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
            <CountUp value={s.value} />
          </dd>
        </div>
      </Reveal>
    ))}
  </dl>
);

export const StatBand = ({
  eyebrow,
  items,
  lead,
  title,
}: {
  items: Stat[];
  title?: ReactNode;
  eyebrow?: string;
  lead?: string;
}) => (
  <Section tone="dark">
    {title ? <Heading dark eyebrow={eyebrow} lead={lead} title={title} /> : null}
    <StatGrid items={items} />
  </Section>
);

/* ---------- faq ---------- */

export type Qa = {q: string; a: string};

export const FaqSection = ({
  footer,
  items,
  lead = "Can't find the answer you're looking for? Our team is happy to help.",
  title = "Everything you need to know",
  tone = "white",
}: {
  items: Qa[];
  title?: ReactNode;
  lead?: string;
  tone?: "white" | "soft";
  footer?: ReactNode;
}) => (
  <Section id="faq" tone={tone}>
    <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:self-start">
        <Eyebrow>Common questions</Eyebrow>
        <h2 className="text-ink text-3xl leading-tight font-extrabold sm:text-[2.5rem]">{title}</h2>
        <p className="text-lg leading-relaxed text-muted">{lead}</p>
        <LinkButton className="rounded-xl" href="/contact/" variant="outline">
          <Comment height={16} width={16} /> Talk to our team
        </LinkButton>
      </div>
      <Accordion className="w-full" defaultExpandedKeys={["faq-0"]} variant="surface">
        {items.map((f, i) => (
          <Accordion.Item key={f.q} id={`faq-${i}`}>
            <Accordion.Heading>
              <Accordion.Trigger className="text-ink py-5 text-left text-base font-bold sm:text-lg">
                {f.q}
                <Accordion.Indicator>
                  <ChevronDown />
                </Accordion.Indicator>
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body className="text-body pb-5 text-[15px] leading-relaxed">
                {f.a}
              </Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
    {footer ? <div className="mt-16">{footer}</div> : null}
  </Section>
);

/* ---------- closing banner ---------- */

export const CtaBanner = ({
  lead,
  points = ["No commitment", "100% free audit", "Reply within one business day"],
  primary = {href: "/free-audit/", label: "Get your free audit"},
  secondary = {href: "/contact/", label: "Talk to our team"},
  title,
}: {
  title: ReactNode;
  lead: string;
  primary?: Cta;
  secondary?: Cta;
  points?: string[];
}) => (
  <section className="bg-page py-24 sm:py-28">
    <Container>
      <Reveal>
        <div
          data-glow
          className="bl-deep-grad bl-on-brand bl-beam relative isolate overflow-hidden rounded-[32px] px-6 py-16 text-center text-white sm:px-12 lg:py-20"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="bl-grid-dark absolute inset-0" />
            <ParticleField className="opacity-50" density={0.5} />
            <div className="bl-orb top-[-40%] right-[5%] size-[380px] bg-fuchsia-500/50" />
            <div
              className="bl-orb bottom-[-45%] left-[-5%] size-[420px] bg-indigo-400/50"
              style={{animationDelay: "-6s"}}
            />
          </div>
          <h2 className="mx-auto max-w-3xl text-4xl leading-[1.1] font-extrabold sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">{lead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton
              className="h-13 rounded-2xl !bg-white !bg-none px-7 !text-slate-900 !shadow-[0_10px_30px_rgb(0_0_0/0.2)]"
              href={primary.href}
              size="lg"
            >
              {primary.label} <ArrowRight height={16} width={16} />
            </LinkButton>
            <LinkButton
              className="h-13 rounded-2xl border-white/40 px-7 text-white hover:bg-white/10"
              href={secondary.href}
              size="lg"
              variant="outline"
            >
              {secondary.label}
            </LinkButton>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/85">
            {points.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CircleCheck className="text-emerald-300" height={15} width={15} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Container>
  </section>
);

/* ---------- misc ---------- */

export const MetricCard = ({
  className,
  label,
  value,
}: {
  value: string;
  label: string;
  className?: string;
}) => (
  <div className={cx("bl-glass rounded-2xl px-4 py-3", className)}>
    <p className="font-display text-ink text-2xl leading-none font-extrabold">{value}</p>
    <p className="mt-1 text-xs font-medium text-muted">{label}</p>
  </div>
);

/** Hero-side photo with soft glow + dot texture; overlays go in children. */
export const PhotoAside = ({
  alt,
  children,
  slot,
}: {
  slot: PhotoSlot;
  alt: string;
  children?: ReactNode;
}) => (
  <div className="relative mx-auto w-full max-w-[480px]">
    <div aria-hidden="true" className="bl-dots absolute -top-8 -right-8 size-44 text-violet-300" />
    <div
      aria-hidden="true"
      className="absolute -inset-6 rounded-[56px] bg-gradient-to-br from-violet-300/45 via-indigo-200/35 to-fuchsia-200/45 blur-3xl"
    />
    <Photo
      priority
      alt={alt}
      className="relative w-full drop-shadow-[0_30px_45px_rgb(83_49_201/0.22)]"
      slot={slot}
    />
    {children}
  </div>
);
