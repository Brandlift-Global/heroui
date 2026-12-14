import {
  ChartLineArrowUp,
  CircleCheck,
  Eye,
  Flag,
  Heart,
  Persons,
  Rocket,
  Shield,
  Target,
  Thunderbolt,
} from "@gravity-ui/icons";
import {Card} from "@heroui/react";

import {CtaBanner, FeatureGrid, Grad, Heading, IconTile, PageHero, Section, StatBand} from "../kit";
import {Eyebrow, Photo, Reveal} from "../ui";

const values = [
  {
    body: "We treat your business as if it were our own, invested in every win.",
    icon: Heart,
    title: "Own it like it is ours",
  },
  {
    body: "Clear reporting and honest advice, with no jargon and no surprises.",
    icon: Eye,
    title: "Radically transparent",
  },
  {
    body: "We chase pipeline and revenue, not empty likes and impressions.",
    icon: Target,
    title: "Results over vanity",
  },
  {
    body: "Speed and momentum, without ever cutting corners on quality.",
    icon: Thunderbolt,
    title: "Move fast, stay sharp",
  },
  {
    body: "Brand, marketing, sales, and support pulling in the same direction.",
    icon: Persons,
    title: "One team, one goal",
  },
  {
    body: "Relationships and systems designed to compound over time.",
    icon: Shield,
    title: "Built to last",
  },
];

const reasons = [
  {
    body: "Invested in your growth, not just billing hours.",
    icon: Heart,
    title: "A dedicated partner",
  },
  {
    body: "Brand, marketing, web, sales, and support together.",
    icon: Rocket,
    title: "Every capability, one roof",
  },
  {body: "One point of contact and one connected system.", icon: Flag, title: "No vendor juggling"},
  {
    body: "Whether you are launching, refreshing, or scaling.",
    icon: ChartLineArrowUp,
    title: "Built for your stage",
  },
];

const About = () => (
  <>
    <PageHero
      aside={
        <div className="relative">
          <div
            aria-hidden="true"
            className="bl-dots absolute -top-8 -right-8 size-44 text-violet-300"
          />
          <Photo
            priority
            alt="BrandLift team reviewing a project together around a laptop"
            className="relative w-full drop-shadow-[0_30px_45px_rgb(83_49_201/0.22)]"
            slot="pg-about"
          />
          <div className="bl-glass bl-bob absolute bottom-10 -left-4 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-10">
            <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-white">
              <Persons height={18} width={18} />
            </span>
            <div>
              <p className="font-display text-ink text-[15px] font-extrabold">One partner</p>
              <p className="text-xs text-muted">Your whole funnel, one team</p>
            </div>
          </div>
          <div
            className="bl-glass bl-bob absolute top-16 -right-3 rounded-2xl px-4 py-3 sm:-right-8"
            style={{animationDelay: "-3s"}}
          >
            <p className="font-display text-ink text-2xl font-extrabold">98%</p>
            <p className="text-xs text-muted">Client retention</p>
          </div>
        </div>
      }
      crumbs={[{href: "/about/", label: "About"}]}
      eyebrow="About BrandLift Global"
      lead="We are a full-service digital agency that turns scattered marketing into one streamlined, results-driven system, combining creative craft with smart technology."
      primary={{href: "/contact/", label: "Work with us"}}
      secondary={{href: "/services/", label: "See our services"}}
      title={
        <>
          One team, obsessed with your <Grad>growth</Grad>
        </>
      }
    />

    <Section>
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <Photo
            alt="An open-plan studio with the team collaborating at a long table"
            className="w-full drop-shadow-[0_24px_40px_rgb(15_23_42/0.14)]"
            slot="about-story"
          />
          <div className="bl-glass absolute -right-3 -bottom-6 max-w-[260px] rounded-2xl p-5 sm:-right-8">
            <p className="text-body text-sm leading-relaxed italic">
              &ldquo;Leads leak at every handoff. We remove the handoffs.&rdquo;
            </p>
          </div>
        </Reveal>
        <div className="order-1 flex flex-col items-start gap-5 lg:order-2">
          <Eyebrow>Our story</Eyebrow>
          <h2 className="text-ink text-3xl leading-[1.12] font-extrabold sm:text-[2.6rem]">
            We turn scattered marketing into <Grad>one growth engine</Grad>
          </h2>
          <p className="text-body text-lg leading-relaxed">
            Most businesses end up juggling a website freelancer, a social agency, an email tool,
            and a sales contractor, none of whom talk to each other. Leads leak at every handoff.
          </p>
          <p className="text-body text-lg leading-relaxed">
            BrandLift Global brings brand, marketing, web, sales, and support under one roof,
            connected into a single system. You get the capabilities of a complete in-house team,
            without the overhead, and a dedicated partner who treats your business as their own.
          </p>
        </div>
      </div>
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="What we stand for"
        title={
          <>
            The values behind <Grad>every engagement</Grad>
          </>
        }
      />
      <FeatureGrid items={values} />
    </Section>

    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <Heading
            align="left"
            className="mb-8"
            eyebrow="Why BrandLift"
            title={
              <>
                A full in-house team, <Grad>without the overhead</Grad>
              </>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} as="li" delay={i * 70}>
                <div className="flex h-full gap-4 rounded-2xl border border-border bg-white p-5">
                  <IconTile icon={r.icon} index={i} />
                  <div>
                    <p className="text-ink font-bold">{r.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{r.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal>
          <Card className="relative overflow-hidden rounded-[32px] border-0 bg-[linear-gradient(135deg,#1e1452_0%,#4326a0_55%,#6440e8_100%)] p-10 text-white sm:p-12">
            <div aria-hidden="true" className="bl-grid-dark absolute inset-0" />
            <span
              aria-hidden="true"
              className="font-display relative text-8xl leading-none text-violet-300/60"
            >
              &ldquo;
            </span>
            <blockquote className="font-display relative text-2xl leading-snug font-bold sm:text-[1.75rem]">
              Whether you are launching something new, refreshing an established brand, or scaling
              your reach, we help you build something your customers remember.
            </blockquote>
            <p className="relative mt-6 flex items-center gap-2 text-sm font-semibold text-violet-200">
              <CircleCheck height={16} width={16} /> The BrandLift promise
            </p>
          </Card>
        </Reveal>
      </div>
    </Section>

    <StatBand
      eyebrow="By the numbers"
      items={[
        {label: "Campaigns launched", value: "300+"},
        {label: "Avg. pipeline growth", value: "2.4x"},
        {label: "Client retention", value: "98%"},
        {label: "Sales & support", value: "24/7"},
      ]}
      title="Proof, not promises"
    />

    <CtaBanner
      lead="Tell us where you are and where you want to go. We will come back within one business day with a clear, no-pressure plan."
      primary={{href: "/contact/", label: "Book a strategy call"}}
      secondary={{href: "/services/", label: "Explore services"}}
      title="Ready to build something memorable?"
    />
  </>
);

export default About;
