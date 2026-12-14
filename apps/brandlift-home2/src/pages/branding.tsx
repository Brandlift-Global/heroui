import {ArrowRight, Palette, Sparkles} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";

import {
  CheckList,
  CtaBanner,
  Grad,
  Heading,
  IconTile,
  PageHero,
  PhotoAside,
  Section,
  StatBand,
  Steps,
} from "../kit";
import {LinkButton, Reveal} from "../ui";

const paths = [
  {
    body: "Starting fresh or launching something new? We build your brand from the ground up with a strategy that connects with your audience and stands out in your market.",
    icon: Sparkles,
    list: [
      "Brand strategy & positioning",
      "Visual identity system",
      "Voice & messaging framework",
      "Brand guidelines document",
      "Digital asset package",
    ],
    tag: "New brands",
    title: "Brand Identity & Strategy",
  },
  {
    body: "Already have a brand but it is not working hard enough? We refine and reposition your identity to match where your business is heading.",
    icon: Palette,
    list: [
      "Brand audit & gap analysis",
      "Competitive repositioning",
      "Visual refresh & modernization",
      "Messaging realignment",
      "Rollout & implementation plan",
    ],
    tag: "Existing brands",
    title: "Brand Refresh & Repositioning",
  },
];

const Branding = () => (
  <>
    <PageHero
      aside={
        <PhotoAside alt="Purple colour swatches fanned out on a desk" slot="pg-branding">
          <div className="bl-glass bl-bob absolute bottom-10 -left-4 w-[220px] rounded-2xl p-4 sm:-left-12">
            <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
              Brand system
            </p>
            <div className="mt-3 flex gap-1.5">
              {["#6440E8", "#7C3AED", "#A855F7", "#0F172A", "#10B981"].map((c) => (
                <span key={c} className="h-10 flex-1 rounded-lg" style={{background: c}} />
              ))}
            </div>
            <div className="mt-3 flex items-end justify-between">
              <span className="font-display text-ink text-3xl leading-none font-extrabold">Aa</span>
              <span className="text-right text-[11px] leading-tight text-muted">
                Typography
                <br />
                <strong className="text-ink">Jakarta / 500–800</strong>
              </span>
            </div>
          </div>
          <div
            className="bl-glass bl-bob absolute top-10 -right-3 rounded-2xl px-4 py-3 sm:-right-8"
            style={{animationDelay: "-3s"}}
          >
            <p className="font-display text-ink text-2xl font-extrabold">340%</p>
            <p className="text-xs text-muted">Avg lead increase</p>
          </div>
        </PhotoAside>
      }
      crumbs={[
        {href: "/services/", label: "Services"},
        {href: "/branding/", label: "Branding"},
      ]}
      eyebrow="Branding"
      lead="Whether you are launching from zero or evolving what exists, we craft brand systems that connect with your audience and drive measurable growth."
      primary={{href: "/contact/", label: "Start your brand project"}}
      secondary={{href: "/case-studies/", label: "See our work"}}
      title={
        <>
          We don&apos;t just design logos. We build <Grad>unforgettable brands.</Grad>
        </>
      }
    />

    <Section>
      <Heading
        eyebrow="Two paths, one goal"
        lead="We meet you where you are. Choose the path that fits your business."
        title={
          <>
            New brand or brand <Grad>refresh?</Grad>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {paths.map((p, i) => (
          <Reveal key={p.title} className="flex" delay={i * 100}>
            <Card
              className={
                i === 0
                  ? "bl-deep-grad bl-on-brand relative flex w-full gap-5 overflow-hidden rounded-[28px] border-0 p-8 text-white sm:p-10"
                  : "bg-card flex w-full gap-5 rounded-[28px] border border-border p-8 sm:p-10"
              }
            >
              {i === 0 ? (
                <div aria-hidden="true" className="bl-grid-dark absolute inset-0" />
              ) : null}
              <div className="relative flex items-center justify-between">
                <IconTile icon={p.icon} index={i} />
                <Chip
                  className={i === 0 ? "bg-white/15 font-semibold text-white" : "font-semibold"}
                  color="accent"
                  variant="soft"
                >
                  {p.tag}
                </Chip>
              </div>
              <h3
                className={
                  i === 0 ? "relative text-2xl font-extrabold" : "text-ink text-2xl font-extrabold"
                }
              >
                {p.title}
              </h3>
              <p
                className={
                  i === 0 ? "relative leading-relaxed text-white/75" : "leading-relaxed text-muted"
                }
              >
                {p.body}
              </p>
              <CheckList className="relative" dark={i === 0} items={p.list} />
              <div className="relative mt-auto pt-2">
                <LinkButton
                  className={
                    i === 0 ? "rounded-xl !bg-white !bg-none !text-slate-900" : "rounded-xl"
                  }
                  href="/contact/"
                  variant={i === 0 ? "primary" : "outline"}
                >
                  Start this path <ArrowRight height={15} width={15} />
                </LinkButton>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>

    <StatBand
      eyebrow="Proof"
      items={[
        {label: "Client satisfaction", value: "96%"},
        {label: "Average delivery", value: "2-4 wk"},
        {label: "Avg lead increase", value: "340%"},
        {label: "Brands built", value: "50+"},
      ]}
      title="Branding by the numbers"
    />

    <Section tone="soft">
      <Heading
        eyebrow="Our process"
        lead="A proven three-step process that turns your vision into a brand system."
        title={
          <>
            From discovery to <Grad>launch</Grad>
          </>
        }
      />
      <Steps
        items={[
          {
            body: "We learn your business inside out: goals, audience, competitors, and what makes you different. This becomes the foundation.",
            title: "Discover",
          },
          {
            body: "Strategy, visual identity, voice, and messaging. Everything crafted together so your brand tells one cohesive story.",
            title: "Create",
          },
          {
            body: "We package everything with guidelines and assets, then help you roll it out across your website, social, and marketing.",
            title: "Launch",
          },
        ]}
      />
    </Section>

    <CtaBanner
      lead="Book a free strategy call and we will map out exactly how your brand should look, feel, and perform in your market."
      primary={{href: "/contact/", label: "Start your brand project"}}
      secondary={{href: "/free-audit/", label: "Get a free audit"}}
      title={<>Your brand is your first impression. Make it unforgettable.</>}
    />
  </>
);

export default Branding;
