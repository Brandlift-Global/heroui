import type {Service} from "../data";

import {
  ArrowRight,
  Check,
  Clock,
  Database,
  Envelope,
  Lock,
  Magnifier,
  Person,
  Smartphone,
  Sparkles,
  Thunderbolt,
} from "@gravity-ui/icons";
import {Card, Chip, Link, ProgressBar} from "@heroui/react";

import {services} from "../data";
import {Container, Reveal, SectionHeading, SocialIcon, cx} from "../ui";

const VisualFrame = ({children, className}: {children: React.ReactNode; className?: string}) => (
  <Card
    className={cx(
      "relative overflow-visible rounded-3xl border border-border bg-gradient-to-br from-white to-slate-50 p-6 shadow-[0_14px_36px_rgb(20_24_36/0.08)] sm:p-8",
      className,
    )}
  >
    {children}
  </Card>
);

const Lines = ({widths}: {widths: string[]}) => (
  <div className="flex flex-col gap-1.5">
    {widths.map((w, i) => (
      <span key={i} className="h-1.5 rounded-full bg-slate-200" style={{width: w}} />
    ))}
  </div>
);

const BrandingVisual = () => (
  <VisualFrame>
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-xl font-black text-white">
          A
        </span>
        <div>
          <p className="text-ink text-lg font-extrabold">Acme</p>
          <p className="text-xs text-muted">Build better</p>
        </div>
      </div>
      <div className="flex gap-2">
        {[
          "bg-ink text-white",
          "bg-white text-brand border border-border",
          "bg-slate-200 text-slate-500",
        ].map((c) => (
          <span
            key={c}
            className={cx("grid size-9 place-items-center rounded-xl text-sm font-black", c)}
          >
            A
          </span>
        ))}
      </div>
    </div>
    <div className="mt-6 grid grid-cols-5 gap-2">
      {["#6440E8", "#7C3AED", "#0F172A", "#F8FAFC", "#10B981"].map((hex) => (
        <div
          key={hex}
          className="flex h-20 items-end rounded-xl border border-black/5 p-1.5"
          style={{background: hex}}
        >
          <span
            className={cx(
              "font-mono text-[9px] font-semibold",
              hex === "#F8FAFC" ? "text-slate-500" : "text-white/85",
            )}
          >
            {hex}
          </span>
        </div>
      ))}
    </div>
    <div className="mt-4 grid grid-cols-2 gap-3">
      {[
        {family: "Inter", serif: false, weights: "Regular · Medium · Bold"},
        {family: "Georgia", serif: true, weights: "Regular · Bold"},
      ].map((f) => (
        <div key={f.family} className="rounded-xl border border-border bg-white p-3">
          <p className={cx("text-ink text-3xl font-bold", f.serif && "font-serif")}>Aa</p>
          <p className="text-ink text-sm font-semibold">{f.family}</p>
          <p className="text-[11px] text-muted">{f.weights}</p>
        </div>
      ))}
    </div>
    <div className="mt-4 grid grid-cols-3 gap-3">
      <div className="rounded-xl border border-border bg-white p-2.5">
        <div className="from-brand to-brand-2 mb-2 h-3 rounded bg-gradient-to-r" />
        <Lines widths={["100%", "80%", "60%"]} />
      </div>
      <div className="rounded-xl border border-border bg-white p-2.5">
        <div className="mb-2 h-8 rounded bg-violet-100" />
        <Lines widths={["90%", "60%"]} />
      </div>
      <div className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2.5">
        {["bg-violet-500", "bg-indigo-400", "bg-fuchsia-400"].map((c) => (
          <span key={c} className={cx("size-5 rounded-full", c)} />
        ))}
      </div>
    </div>
  </VisualFrame>
);

const WebVisual = () => (
  <VisualFrame className="pb-10">
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-border bg-slate-50 px-3 py-2.5">
        {["bg-red-300", "bg-amber-300", "bg-emerald-300"].map((c) => (
          <span key={c} className={cx("size-2.5 rounded-full", c)} />
        ))}
        <span className="ml-3 flex flex-1 items-center gap-1.5 rounded-md bg-white px-2 py-1 text-[11px] text-muted">
          <Lock height={10} width={10} /> acme.com
        </span>
      </div>
      <div className="p-4">
        <div className="mb-4 flex items-center gap-3">
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className="h-1.5 w-8 rounded-full bg-slate-200" />
          ))}
          <span className="from-brand to-brand-2 ml-auto h-5 w-14 rounded-md bg-gradient-to-r" />
        </div>
        <div className="from-brand-soft mb-4 rounded-xl bg-gradient-to-br to-violet-50 p-4">
          <div className="mb-3 flex flex-col gap-2">
            <span className="h-2.5 w-4/5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-3/5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-2/5 rounded-full bg-slate-200" />
          </div>
          <span className="from-brand to-brand-2 block h-6 w-24 rounded-lg bg-gradient-to-r" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg border border-border p-2">
              <span className="mb-2 block h-8 rounded bg-slate-100" />
              <Lines widths={["90%", "60%"]} />
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="bl-glass absolute -top-5 -right-3 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-right-6">
      <span className="border-mint text-mint grid size-11 place-items-center rounded-full border-[3px] text-base font-extrabold">
        98
      </span>
      <span className="text-ink text-sm font-semibold">Performance</span>
    </div>
    <div className="bl-glass text-ink absolute -bottom-4 left-6 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
      <Smartphone className="text-accent" height={14} width={14} /> Mobile-first
    </div>
  </VisualFrame>
);

const FlowNode = ({icon: Icon, label, tone}: {icon: typeof Check; label: string; tone: string}) => (
  <div className="text-ink flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5 text-sm font-semibold shadow-sm">
    <span className={cx("grid size-7 place-items-center rounded-lg", tone)}>
      <Icon height={14} width={14} />
    </span>
    {label}
  </div>
);

const Connector = ({short}: {short?: boolean}) => (
  <span
    className={cx(
      "from-brand/50 to-brand/10 mx-auto block w-0.5 bg-gradient-to-b",
      short ? "h-4" : "h-6",
    )}
  />
);

const AutomationVisual = () => (
  <VisualFrame className="items-center">
    <div className="flex w-full max-w-sm flex-col items-center">
      <FlowNode icon={Person} label="New Lead" tone="bg-violet-100 text-violet-700" />
      <Connector />
      <FlowNode icon={Thunderbolt} label="Score > 80?" tone="bg-amber-100 text-amber-600" />
      <div className="grid w-full grid-cols-2 gap-4">
        <div className="flex flex-col items-center">
          <Connector short />
          <Chip className="mb-1" color="success" size="sm" variant="soft">
            Yes
          </Chip>
          <FlowNode icon={Envelope} label="Send email" tone="bg-blue-100 text-blue-600" />
          <Connector short />
          <FlowNode icon={Database} label="Add to CRM" tone="bg-indigo-100 text-indigo-600" />
        </div>
        <div className="flex flex-col items-center">
          <Connector short />
          <Chip className="mb-1" color="default" size="sm" variant="soft">
            No
          </Chip>
          <FlowNode icon={Clock} label="Wait 3 days" tone="bg-slate-100 text-slate-600" />
        </div>
      </div>
      <Connector />
      <FlowNode icon={Check} label="Done" tone="bg-emerald-100 text-emerald-600" />
    </div>
  </VisualFrame>
);

const GeoVisual = () => (
  <VisualFrame>
    <div className="text-body flex items-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm shadow-sm">
      <Magnifier className="text-muted" height={16} width={16} />
      best digital growth agency
    </div>
    <div className="mt-4 rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-4">
      <Chip className="mb-3 gap-1" color="accent" size="sm" variant="soft">
        <Sparkles height={12} width={12} /> AI Overview
      </Chip>
      <Lines widths={["100%", "92%", "70%"]} />
      <ul className="mt-4 flex flex-col gap-2">
        {[
          {site: "brandliftglobal.com", top: true},
          {site: "industry-review.com"},
          {site: "techdigest.io"},
        ].map((c) => (
          <li
            key={c.site}
            className={cx(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
              c.top ? "text-ink bg-white font-semibold shadow-sm" : "text-muted",
            )}
          >
            <span className={cx("size-2 rounded-full", c.top ? "bg-accent" : "bg-slate-400")} />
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
    <div className="mt-4 grid grid-cols-2 gap-3">
      <div className="rounded-xl border border-border bg-white p-4">
        <ProgressBar aria-label="AI Visibility" color="accent" size="sm" value={94}>
          <div className="mb-2 flex w-full flex-col">
            <span className="text-ink text-2xl font-extrabold">94%</span>
            <span className="text-xs text-muted">AI Visibility</span>
          </div>
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
      </div>
      <div className="rounded-xl border border-border bg-white p-4">
        <p className="text-ink text-2xl font-extrabold">3x</p>
        <p className="text-xs text-muted">Citation Rate</p>
      </div>
    </div>
  </VisualFrame>
);

const socialBars = [35, 50, 42, 65, 58, 85, 92];

const SocialVisual = () => (
  <VisualFrame>
    <div className="flex items-center justify-between">
      <span className="text-ink text-base font-bold">Social Performance</span>
      <Chip color="success" size="sm" variant="soft">
        +47%
      </Chip>
    </div>
    <div className="mt-5 flex h-36 items-end gap-2.5 rounded-xl bg-slate-50 p-3">
      {socialBars.map((h, i) => (
        <span
          key={i}
          className={cx(
            "bl-bar flex-1 rounded-md",
            i >= 5 ? "from-brand bg-gradient-to-t to-violet-400" : "bg-violet-200",
          )}
          style={{animationDelay: `${i * 70}ms`, height: `${h}%`}}
        />
      ))}
    </div>
    <ul className="mt-4 flex flex-col gap-2">
      {[
        {name: "Instagram", tone: "bg-gradient-to-br from-fuchsia-500 to-amber-400", value: "+62%"},
        {name: "LinkedIn", tone: "bg-[#0A66C2]", value: "+38%"},
        {name: "Facebook", tone: "bg-[#1877F2]", value: "+41%"},
      ].map((p) => (
        <li
          key={p.name}
          className="flex items-center gap-3 rounded-xl border border-border bg-white px-3 py-2.5"
        >
          <span className={cx("grid size-8 place-items-center rounded-lg text-white", p.tone)}>
            <SocialIcon name={p.name === "LinkedIn" ? "LinkedIn" : p.name} />
          </span>
          <span className="text-ink text-sm font-semibold">{p.name}</span>
          <span className="text-mint ml-auto text-sm font-bold">{p.value}</span>
        </li>
      ))}
    </ul>
  </VisualFrame>
);

const visuals: Record<Service["visual"], () => React.JSX.Element> = {
  automation: AutomationVisual,
  branding: BrandingVisual,
  geo: GeoVisual,
  social: SocialVisual,
  web: WebVisual,
};

const ServiceRow = ({reverse, service}: {service: Service; reverse: boolean}) => {
  const Visual = visuals[service.visual];

  return (
    <Reveal as="article" className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div className={cx("flex flex-col items-start gap-4", reverse && "lg:order-2")}>
        <div className="flex items-center gap-3">
          <span className="bl-accent-text text-5xl font-black opacity-90">{service.num}</span>
          <Chip color="accent" variant="soft">
            {service.tag}
          </Chip>
        </div>
        <h3 className="text-ink text-3xl leading-tight font-extrabold sm:text-[2.25rem]">
          {service.title} <span className="bl-accent-text">{service.highlight}</span>
        </h3>
        <p className="text-body max-w-md text-[17px] leading-relaxed">{service.description}</p>
        <div className="flex flex-wrap gap-2">
          {service.tags.map((t) => (
            <Chip key={t} className="border border-border bg-white" size="md" variant="tertiary">
              {t}
            </Chip>
          ))}
        </div>
        <Link
          className="mt-2 gap-1.5 font-bold text-accent no-underline hover:gap-2.5"
          href={service.href}
        >
          {service.linkLabel}
          <ArrowRight height={16} width={16} />
        </Link>
      </div>
      <div className={cx(reverse && "lg:order-1")}>
        <Visual />
      </div>
    </Reveal>
  );
};

export const Services = () => (
  <section className="bg-white py-24 sm:py-28" id="services">
    <Container>
      <SectionHeading
        eyebrow="What we do"
        lead="Everything your business needs to stand out, convert visitors, rank in AI search, and grow on autopilot."
        title="Five services. One team. Zero hassle."
      />
      <div className="flex flex-col gap-24 sm:gap-32">
        {services.map((s, i) => (
          <ServiceRow key={s.num} reverse={i % 2 === 1} service={s} />
        ))}
      </div>
    </Container>
  </section>
);
