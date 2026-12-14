import type {Service} from "../data";
import type {Check} from "@gravity-ui/icons";
import type {ReactNode} from "react";

import {
  ArrowRight,
  Clock,
  Database,
  Envelope,
  Heart,
  Magnifier,
  Person,
  Smartphone,
  Sparkles,
  Thunderbolt,
} from "@gravity-ui/icons";
import {Card, Chip, Link, ProgressBar} from "@heroui/react";

import {services} from "../data";
import {Container, Photo, Reveal, SectionHeading, SocialIcon, cx} from "../ui";

/* ---------- visuals ---------- */

const BrandingVisual = () => (
  <div className="relative">
    <Photo
      alt="Brand colour swatches fanned out on a lilac desk"
      className="w-full"
      slot="svc-branding"
    />
    <div className="bl-glass absolute bottom-4 left-4 flex gap-1.5 rounded-2xl p-2 sm:bottom-6 sm:left-6">
      {["#6440E8", "#7C3AED", "#A855F7", "#0F172A", "#10B981"].map((hex) => (
        <span
          key={hex}
          className="flex h-14 w-9 items-end justify-center rounded-lg pb-1 sm:h-16 sm:w-11"
          style={{background: hex}}
        >
          <span className="hidden font-mono text-[8px] font-semibold text-white/85 sm:block">
            {hex.slice(1)}
          </span>
        </span>
      ))}
    </div>
    <div className="bl-glass absolute top-4 right-4 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:top-6 sm:right-6 sm:flex">
      <span className="text-ink text-3xl leading-none font-extrabold">Aa</span>
      <span className="flex flex-col">
        <span className="text-ink text-sm font-bold">Plus Jakarta Sans</span>
        <span className="text-[11px] text-muted">Medium · Bold · ExtraBold</span>
      </span>
    </div>
  </div>
);

const WebVisual = () => (
  <div className="relative">
    <Photo
      alt="Designer working on a laptop at a bright white desk"
      className="w-full"
      slot="svc-web"
    />
    <div className="bl-glass absolute -top-4 right-4 flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
      <span className="relative grid size-11 place-items-center">
        <svg aria-hidden="true" className="absolute inset-0 -rotate-90" viewBox="0 0 44 44">
          <circle cx="22" cy="22" fill="none" r="19" stroke="#D1FAE5" strokeWidth="4" />
          <circle
            cx="22"
            cy="22"
            fill="none"
            pathLength={100}
            r="19"
            stroke="#10B981"
            strokeDasharray="98 100"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </svg>
        <span className="text-mint text-sm font-extrabold">98</span>
      </span>
      <span className="text-ink text-sm font-semibold">Performance</span>
    </div>
    <div className="bl-glass text-ink absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
      <Smartphone className="text-accent" height={14} width={14} /> Mobile-first
    </div>
  </div>
);

const MiniFrame = ({children, className}: {children: ReactNode; className?: string}) => (
  <div
    className={cx(
      "relative flex h-[300px] flex-col justify-center overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-slate-50 via-white to-violet-50/70 p-5",
      className,
    )}
  >
    <div aria-hidden="true" className="bl-dots absolute inset-0 text-slate-200" />
    <div className="relative">{children}</div>
  </div>
);

const FlowNode = ({icon: Icon, label, tone}: {icon: typeof Check; label: string; tone: string}) => (
  <div className="text-ink flex items-center gap-2 rounded-xl border border-border bg-white px-2.5 py-2 text-xs font-semibold whitespace-nowrap shadow-sm">
    <span className={cx("grid size-6 place-items-center rounded-md", tone)}>
      <Icon height={12} width={12} />
    </span>
    {label}
  </div>
);

const Wire = ({short}: {short?: boolean}) => (
  <span aria-hidden="true" className={cx("bl-wire mx-auto block w-0.5", short ? "h-3" : "h-5")} />
);

const AutomationVisual = () => (
  <MiniFrame>
    <div className="flex flex-col items-center">
      <FlowNode icon={Person} label="New lead" tone="bg-violet-100 text-violet-700" />
      <Wire />
      <FlowNode icon={Thunderbolt} label="Score > 80?" tone="bg-amber-100 text-amber-600" />
      <div className="grid w-full grid-cols-2 gap-3">
        <div className="flex flex-col items-center">
          <Wire short />
          <Chip className="mb-1" color="success" size="sm" variant="soft">
            Yes
          </Chip>
          <FlowNode icon={Envelope} label="Send email" tone="bg-blue-100 text-blue-600" />
        </div>
        <div className="flex flex-col items-center">
          <Wire short />
          <Chip className="mb-1" color="default" size="sm" variant="soft">
            No
          </Chip>
          <FlowNode icon={Clock} label="Wait 3 days" tone="bg-slate-100 text-slate-600" />
        </div>
      </div>
      <Wire />
      <FlowNode icon={Database} label="Synced to CRM" tone="bg-emerald-100 text-emerald-600" />
    </div>
  </MiniFrame>
);

const GeoVisual = () => (
  <MiniFrame>
    <div className="text-body flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-2.5 text-xs shadow-sm">
      <Magnifier className="text-muted" height={14} width={14} />
      best digital growth agency
    </div>
    <div className="mt-3 rounded-xl border border-violet-200 bg-white/90 p-3 shadow-sm">
      <Chip className="mb-2 gap-1" color="accent" size="sm" variant="soft">
        <Sparkles height={11} width={11} /> AI Overview
      </Chip>
      <ul className="flex flex-col gap-1">
        {[
          {site: "brandliftglobal.com", top: true},
          {site: "industry-review.com"},
          {site: "techdigest.io"},
        ].map((c) => (
          <li
            key={c.site}
            className={cx(
              "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs",
              c.top ? "text-ink bg-violet-50 font-bold" : "text-muted",
            )}
          >
            <span className={cx("size-1.5 rounded-full", c.top ? "bg-accent" : "bg-slate-300")} />
            {c.site}
            {c.top ? (
              <Chip className="ml-auto" color="accent" size="sm" variant="primary">
                #1
              </Chip>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
    <ProgressBar
      aria-label="AI visibility"
      className="mt-3 rounded-xl border border-border bg-white p-3"
      color="accent"
      size="sm"
      value={94}
    >
      <div className="mb-1.5 flex w-full items-baseline justify-between">
        <span className="text-xs text-muted">AI visibility</span>
        <span className="text-ink text-sm font-extrabold">94%</span>
      </div>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  </MiniFrame>
);

const socialBars = [35, 50, 42, 65, 58, 85, 92];

const SocialVisual = () => (
  <MiniFrame className="justify-end p-0">
    <div className="flex h-[300px] items-end">
      <Photo
        alt="Phone on a tripod filming content for social media"
        className="h-[280px] w-auto self-end"
        slot="svc-social"
      />
    </div>
    <div className="bl-glass absolute top-5 right-4 w-[150px] rounded-2xl p-3">
      <div className="flex items-center justify-between">
        <span className="text-ink text-xs font-bold">Reach</span>
        <span className="text-mint text-xs font-extrabold">+47%</span>
      </div>
      <div className="mt-2 flex h-12 items-end gap-1">
        {socialBars.map((h, i) => (
          <span
            key={i}
            className={cx(
              "bl-bar flex-1 rounded-sm",
              i >= 5 ? "from-brand bg-gradient-to-t to-violet-400" : "bg-violet-200",
            )}
            style={{animationDelay: `${i * 70}ms`, height: `${h}%`}}
          />
        ))}
      </div>
    </div>
    <ul className="absolute right-4 bottom-4 flex flex-col gap-1.5">
      {[
        {name: "Instagram", tone: "bg-gradient-to-br from-fuchsia-500 to-amber-400", value: "+62%"},
        {name: "LinkedIn", tone: "bg-[#0A66C2]", value: "+38%"},
      ].map((p) => (
        <li key={p.name} className="bl-glass flex items-center gap-2 rounded-xl py-1.5 pr-3 pl-1.5">
          <span className={cx("grid size-6 place-items-center rounded-md text-white", p.tone)}>
            <SocialIcon name={p.name} />
          </span>
          <span className="text-mint text-xs font-bold">{p.value}</span>
        </li>
      ))}
    </ul>
    <span className="bl-glass absolute top-1/2 left-4 hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-bold text-rose-500 sm:flex">
      <Heart height={12} width={12} /> 2.4k
    </span>
  </MiniFrame>
);

const visuals: Record<Service["visual"], () => React.JSX.Element> = {
  automation: AutomationVisual,
  branding: BrandingVisual,
  geo: GeoVisual,
  social: SocialVisual,
  web: WebVisual,
};

/* ---------- bento ---------- */

const layout: Record<Service["visual"], {span: string; visualFirst: boolean; big?: boolean}> = {
  automation: {span: "lg:col-span-4", visualFirst: true},
  branding: {big: true, span: "lg:col-span-7", visualFirst: true},
  geo: {span: "lg:col-span-4", visualFirst: true},
  social: {span: "lg:col-span-4 md:col-span-2", visualFirst: true},
  web: {big: true, span: "lg:col-span-5", visualFirst: false},
};

const BentoCard = ({index, service}: {service: Service; index: number}) => {
  const Visual = visuals[service.visual];
  const {big, span, visualFirst} = layout[service.visual];

  const copy = (
    <div className="flex flex-col items-start gap-3.5">
      <div className="flex items-center gap-3">
        <span className="bl-accent-text text-sm font-black tracking-widest">{service.num}</span>
        <Chip color="accent" size="sm" variant="soft">
          {service.tag}
        </Chip>
      </div>
      <h3
        className={cx(
          "text-ink leading-[1.15] font-extrabold",
          big ? "text-[1.75rem] sm:text-[2rem]" : "text-[1.4rem] sm:text-2xl",
        )}
      >
        {service.title} <span className="bl-accent-text">{service.highlight}</span>
      </h3>
      <p
        className={cx(
          "text-body leading-relaxed",
          big ? "text-base sm:text-[17px]" : "text-[15px]",
        )}
      >
        {service.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {service.tags.slice(0, big ? 4 : 3).map((t) => (
          <span
            key={t}
            className="rounded-full border border-border bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600"
          >
            {t}
          </span>
        ))}
      </div>
      <Link
        className="mt-1 gap-1.5 text-[15px] font-bold text-accent no-underline transition-[gap] hover:gap-2.5"
        href={service.href}
      >
        {service.linkLabel}
        <ArrowRight height={16} width={16} />
      </Link>
    </div>
  );

  return (
    <Reveal as="article" className={cx("flex", span)} delay={(index % 3) * 90}>
      <Card className="group flex w-full gap-7 overflow-visible rounded-[28px] border border-border bg-white p-5 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_12px_32px_rgb(15_23_42/0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgb(83_49_201/0.12)] sm:p-7">
        {visualFirst ? (
          <>
            <Visual />
            <div className="mt-auto">{copy}</div>
          </>
        ) : (
          <>
            {copy}
            <div className="mt-auto pt-4">
              <Visual />
            </div>
          </>
        )}
      </Card>
    </Reveal>
  );
};

export const Services = () => (
  <section className="relative overflow-hidden bg-white py-24 sm:py-32" id="services">
    <div
      aria-hidden="true"
      className="bl-orb top-40 -left-60 size-[520px] bg-violet-100 opacity-70"
    />
    <Container className="relative">
      <SectionHeading
        eyebrow="What we do"
        lead="Everything your business needs to stand out, convert visitors, rank in AI search, and grow on autopilot."
        title={
          <>
            Five services. One team. <span className="bl-accent-text">Zero hassle.</span>
          </>
        }
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        {services.map((s, i) => (
          <BentoCard key={s.num} index={i} service={s} />
        ))}
      </div>
    </Container>
  </section>
);
