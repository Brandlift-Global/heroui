import {ChartLine, Comments, Megaphone, Pencil, Persons, Target} from "@gravity-ui/icons";

import {
  CtaBanner,
  FeatureGrid,
  Grad,
  Heading,
  PageHero,
  PhotoAside,
  Section,
  StatBand,
  Steps,
} from "../kit";
import {Reveal, SocialIcon, cx} from "../ui";

const services = [
  {
    body: "Scroll-stopping graphics, videos, reels, and copy that reflect your brand voice and drive engagement.",
    icon: Pencil,
    tags: ["Reels", "Carousels", "Copywriting", "Video"],
    title: "Content Creation",
  },
  {
    body: "We monitor, respond, and engage with your audience daily, building real relationships that turn followers into customers.",
    icon: Comments,
    tags: ["Engagement", "DMs", "Comments", "Moderation"],
    title: "Community Management",
  },
  {
    body: "Targeted ad campaigns on Meta, Google, LinkedIn, and TikTok that maximize ROAS and bring in quality leads.",
    icon: Target,
    tags: ["Meta Ads", "Google Ads", "LinkedIn", "TikTok"],
    title: "Paid Social Ads",
  },
  {
    body: "Data-driven marketing strategies aligned with your business goals, from product launches to seasonal campaigns.",
    icon: Megaphone,
    tags: ["Strategy", "Planning", "Launch", "A/B Testing"],
    title: "Campaign Strategy",
  },
  {
    body: "We connect your brand with the right creators and micro-influencers to amplify reach and build authentic trust.",
    icon: Persons,
    tags: ["Outreach", "Collabs", "UGC", "Creators"],
    title: "Influencer Marketing",
  },
  {
    body: "Monthly performance reports with actionable insights, so you know exactly what is working and where to invest next.",
    icon: ChartLine,
    tags: ["Reports", "ROI", "Insights", "KPIs"],
    title: "Analytics & Reporting",
  },
];

const platforms = [
  {name: "Instagram", tone: "bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-400"},
  {name: "Facebook", tone: "bg-[#1877F2]"},
  {name: "LinkedIn", tone: "bg-[#0A66C2]"},
  {name: "TikTok", tone: "bg-[#111111] ring-1 ring-white/20"},
  {name: "YouTube", tone: "bg-[#FF0033]"},
  {name: "Google Ads", tone: "bg-[linear-gradient(135deg,#4285F4,#34A853)]"},
];

const Social = () => (
  <>
    <PageHero
      aside={
        <PhotoAside alt="Phone on a tripod filming social content" slot="pg-social">
          <div className="bl-glass bl-bob absolute bottom-10 -left-4 w-[250px] rounded-2xl p-4 sm:-left-12">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 text-white">
                <SocialIcon name="Instagram" />
              </span>
              <div>
                <p className="text-ink text-sm font-bold">@yourbrand</p>
                <p className="text-[11px] text-muted">Social dashboard</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                ["12.4K", "Followers"],
                ["847", "Engagements"],
                ["3.2%", "Eng. rate"],
              ].map(([v, l]) => (
                <div key={l} className="bg-card/80 rounded-xl px-1 py-2">
                  <p className="font-display text-ink text-sm font-extrabold">{v}</p>
                  <p className="text-[10px] text-muted">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            className="bl-glass bl-bob absolute top-8 -right-3 rounded-2xl px-4 py-3 sm:-right-8"
            style={{animationDelay: "-3s"}}
          >
            <p className="font-display text-ink text-2xl font-extrabold">4.2x</p>
            <p className="text-xs text-muted">Return on ad spend</p>
          </div>
        </PhotoAside>
      }
      crumbs={[
        {href: "/services/", label: "Services"},
        {href: "/social-media-marketing/", label: "Social Media"},
      ]}
      eyebrow="Social Media & Marketing"
      lead="From content strategy to paid campaigns, we own your social presence and marketing engine so you can focus on closing deals."
      primary={{href: "/free-audit/", label: "Get your free audit"}}
      secondary={{href: "/services/", label: "See our services"}}
      title={
        <>
          Your audience is out there. We <Grad>bring them to you.</Grad>
        </>
      }
    />

    <Section>
      <Heading
        eyebrow="What we do"
        lead="Everything your brand needs to own its category on social. Strategy, content, community, paid amplification, and performance analytics. All under one roof, all driving one goal: revenue."
        title={
          <>
            Full-stack social & <Grad>marketing firepower</Grad>
          </>
        }
      />
      <FeatureGrid items={services} />
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="Platforms we manage"
        title={
          <>
            Your brand, <Grad>everywhere</Grad>
          </>
        }
      />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {platforms.map((p, i) => (
          <Reveal key={p.name} as="li" delay={i * 60}>
            <div className="bg-card flex flex-col items-center gap-3 rounded-[22px] border border-border px-4 py-6 text-center transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(83_49_201/0.1)]">
              <span
                className={cx("grid size-12 place-items-center rounded-2xl text-white", p.tone)}
              >
                {["Instagram", "Facebook", "LinkedIn"].includes(p.name) ? (
                  <SocialIcon name={p.name} />
                ) : (
                  <span className="font-display text-lg font-extrabold">{p.name[0]}</span>
                )}
              </span>
              <span className="text-ink text-sm font-bold">{p.name}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>

    <Section>
      <Heading
        eyebrow="How we work"
        title={
          <>
            Simple process, <Grad>real growth</Grad>
          </>
        }
      />
      <Steps
        items={[
          {
            body: "We learn your brand, audience, and goals through a deep-dive strategy session.",
            title: "Discovery",
          },
          {
            body: "Custom content calendar, ad plan, and KPIs tailored to your business objectives.",
            title: "Strategy",
          },
          {
            body: "We create, schedule, publish, and manage your campaigns across every platform.",
            title: "Execution",
          },
          {
            body: "Monthly reporting, A/B testing, and continuous optimization for better results.",
            title: "Optimize",
          },
        ]}
      />
    </Section>

    <StatBand
      items={[
        {label: "Avg. engagement increase", value: "280%"},
        {label: "Return on ad spend", value: "4.2x"},
        {label: "Campaigns managed", value: "150+"},
        {label: "Client retention rate", value: "89%"},
      ]}
      title="Results that speak"
    />

    <CtaBanner
      lead="Book a free audit and we will show you exactly where your social strategy is leaving revenue on the table."
      primary={{href: "/free-audit/", label: "Book free audit"}}
      secondary={{href: "/contact/", label: "Contact us"}}
      title="Your competitors are posting. Are you winning?"
    />
  </>
);

export default Social;
