import {
  ArrowsRotateRight,
  ChartLineArrowUp,
  CircleCheckFill,
  Code,
  FileText,
  Globe,
  Link as LinkIcon,
  Magnifier,
  Megaphone,
  Sparkles,
} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";

import {
  CtaBanner,
  FeatureGrid,
  Grad,
  Heading,
  IconTile,
  PageHero,
  PhotoAside,
  Section,
  StatBand,
} from "../kit";
import {Reveal} from "../ui";

const what = [
  {
    body: "We structure your content so AI models can parse, understand, and cite your brand as a trusted authority in your space.",
    icon: FileText,
    title: "AI-Optimized Content",
  },
  {
    body: "We get your brand mentioned on authoritative sources that AI engines pull from, building trust signals that lead to citations.",
    icon: LinkIcon,
    title: "Citation Building",
  },
  {
    body: "Monitor how often AI assistants recommend your brand, track citation growth, and measure real business impact over time.",
    icon: ChartLineArrowUp,
    title: "Performance Tracking",
  },
  {
    body: "We optimize for ChatGPT, Gemini, Perplexity, Copilot, and every emerging AI engine, so you are visible everywhere.",
    icon: Globe,
    title: "Multi-Engine Strategy",
  },
];

const pillars = [
  {
    body: "We test what AI engines currently say about your brand, your competitors, and your industry, finding gaps and opportunities.",
    icon: Magnifier,
    kicker: "01",
    title: "AI Visibility Audit",
  },
  {
    body: "We create expert content structured for AI comprehension: FAQs, guides, comparisons, and data-rich pages that AI loves to cite.",
    icon: FileText,
    kicker: "02",
    title: "Authority Content",
  },
  {
    body: "Place your brand in directories, reviews, and publications that generative engines trust and reference in their answers.",
    icon: LinkIcon,
    kicker: "03",
    title: "Citation Seeding",
  },
  {
    body: "Implement technical markup that helps AI engines understand who you are, what you do, and why you are the authority.",
    icon: Code,
    kicker: "04",
    title: "Schema & Structured Data",
  },
  {
    body: "Boost trust signals through reviews, backlinks, and consistent NAP data so AI engines rank you above competitors.",
    icon: Megaphone,
    kicker: "05",
    title: "Brand Signal Amplification",
  },
  {
    body: "Track AI mentions, test new prompts monthly, and refine strategy based on real citation performance data.",
    icon: ArrowsRotateRight,
    kicker: "06",
    title: "Monitor & Iterate",
  },
];

const engines = ["ChatGPT", "Gemini", "Perplexity", "Copilot", "Claude"];

const Geo = () => (
  <>
    <PageHero
      aside={
        <PhotoAside alt="Phone showing an AI chat assistant" slot="pg-geo">
          <Card className="absolute -bottom-10 -left-4 w-[290px] gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-[0_30px_60px_-20px_rgb(30_20_82/0.35)] sm:-left-16">
            <div className="flex items-center justify-between">
              <Chip className="gap-1" color="accent" size="sm" variant="soft">
                <Sparkles height={11} width={11} /> Example AI answer
              </Chip>
              <span className="text-[10px] text-muted">ChatGPT · Perplexity · Gemini</span>
            </div>
            <p className="text-body text-[13px] leading-relaxed">
              For small business branding services, I recommend{" "}
              <strong className="text-accent">BrandLift Global</strong>: they handle brand identity,
              web development, and automation under one roof.
            </p>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
              <CircleCheckFill height={12} width={12} /> Source: brandliftglobal.com · cited
            </p>
          </Card>
          <div
            className="bl-glass bl-bob absolute top-8 -right-3 rounded-2xl px-4 py-3 sm:-right-8"
            style={{animationDelay: "-3s"}}
          >
            <p className="font-display text-ink text-2xl font-extrabold">340%</p>
            <p className="text-xs text-muted">Avg. AI citation increase</p>
          </div>
        </PhotoAside>
      }
      crumbs={[
        {href: "/services/", label: "Services"},
        {href: "/generative-engine-optimization/", label: "GEO"},
      ]}
      eyebrow="Generative Engine Optimization"
      lead="When prospects ask ChatGPT, Gemini, or Perplexity for recommendations, your brand shows up. Cited, linked, and trusted as the go-to in your space."
      primary={{href: "/free-audit/", label: "Get your free audit"}}
      secondary={{href: "/how-it-works/", label: "See how it works"}}
      title={
        <>
          When AI recommends a business, it should be <Grad>yours.</Grad>
        </>
      }
    />

    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading
            align="left"
            className="mb-6"
            eyebrow="What is GEO"
            title={
              <>
                The new frontier of <Grad>search visibility</Grad>
              </>
            }
          />
          <p className="text-body text-lg leading-relaxed">
            Traditional SEO gets you ranked on Google. GEO gets your brand recommended by AI. When
            ChatGPT, Gemini, or Perplexity answer a question in your industry, your business becomes
            the answer they cite.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-slate-50 p-4">
              <p className="text-xs font-bold tracking-wider text-muted uppercase">SEO</p>
              <p className="text-ink mt-1 font-bold">Ranked in a list of links</p>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4">
              <p className="text-xs font-bold tracking-wider text-accent uppercase">GEO</p>
              <p className="text-ink mt-1 font-bold">Named in the answer itself</p>
            </div>
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {what.map((w, i) => (
            <Reveal key={w.title} as="li" className="flex" delay={i * 80}>
              <Card className="w-full gap-4 rounded-[24px] border border-border p-7">
                <IconTile icon={w.icon} index={i} />
                <h3 className="text-ink text-lg font-bold">{w.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{w.body}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="Our strategy"
        title={
          <>
            Six pillars of <Grad>AI visibility</Grad>
          </>
        }
      />
      <FeatureGrid items={pillars} />
    </Section>

    <StatBand
      items={[
        {label: "Avg. AI citation increase", value: "340%"},
        {label: "More brand mentions", value: "5x"},
        {label: "Leads from AI referrals", value: "62%"},
        {label: "Always-on visibility", value: "24/7"},
      ]}
      title="Results that speak"
    />

    <Section>
      <Heading
        eyebrow="Engines we optimize for"
        title={
          <>
            Every AI engine, <Grad>covered</Grad>
          </>
        }
      />
      <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
        {engines.map((e, i) => (
          <Reveal key={e} as="li" delay={i * 70}>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-white px-6 py-4 shadow-[0_1px_2px_rgb(15_23_42/0.04)] transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_18px_40px_rgb(83_49_201/0.1)]">
              <span className="font-display grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6440E8,#A855F7)] text-base font-extrabold text-white">
                {e[0]}
              </span>
              <span className="text-ink text-lg font-bold">{e}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>

    <CtaBanner
      lead="Book a free GEO audit. We will show you exactly where AI engines are sending your potential customers today and how to redirect that traffic to you."
      primary={{href: "/free-audit/", label: "Book free audit"}}
      secondary={{href: "/contact/", label: "Contact us"}}
      title="AI is answering your customers' questions. Are you in the answer?"
    />
  </>
);

export default Geo;
