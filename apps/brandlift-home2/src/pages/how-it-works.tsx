import {Eye, LockOpen, Target} from "@gravity-ui/icons";
import {Chip} from "@heroui/react";

import {CtaBanner, FeatureGrid, Grad, Heading, PageHero, PhotoAside, Section} from "../kit";
import {Reveal} from "../ui";

const journey = [
  {
    body: "We start with a free 30-minute call to understand your business, goals, and current challenges. No prep needed from your side.",
    tags: ["30 minutes", "Free", "No commitment"],
    title: "Discovery call",
  },
  {
    body: "Our team runs a thorough audit of your digital presence and builds a custom strategy with clear priorities, timelines, and expected outcomes.",
    tags: ["Website review", "SEO check", "Social audit", "Automation map"],
    title: "Audit & strategy",
  },
  {
    body: "We get to work. Your dedicated team builds everything from brand assets to automations, with regular check-ins so you always know where things stand.",
    tags: ["Dedicated team", "Weekly updates", "Transparent process"],
    title: "Build & launch",
  },
  {
    body: "Once everything is live, we monitor performance, test improvements, and optimize continuously. Your growth does not stop at launch.",
    tags: ["Performance tracking", "Ongoing optimization", "Monthly reports"],
    title: "Grow & optimize",
  },
];

const promises = [
  {
    body: "We earn your business every month. Stay because it works, not because you have to.",
    icon: LockOpen,
    title: "No lock-in contracts",
  },
  {
    body: "Real-time dashboards, weekly updates, and direct access to your team. No black boxes.",
    icon: Eye,
    title: "Full transparency",
  },
  {
    body: "Everything we do ties back to measurable growth. If it does not move the needle, we do not recommend it.",
    icon: Target,
    title: "Results-first approach",
  },
];

const HowItWorks = () => (
  <>
    <PageHero
      aside={
        <PhotoAside
          alt="Team around a table with laptops during a planning session"
          slot="pg-process"
        >
          <div className="bl-glass absolute -bottom-6 -left-4 w-[240px] rounded-2xl p-4 sm:-left-12">
            <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
              Your journey
            </p>
            <ol className="mt-3 flex flex-col gap-2">
              {journey.map((j, i) => (
                <li
                  key={j.title}
                  className="text-ink flex items-center gap-2.5 text-sm font-semibold"
                >
                  <span className="font-display grid size-6 place-items-center rounded-full bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-[11px] font-extrabold text-white">
                    {i + 1}
                  </span>
                  {j.title}
                </li>
              ))}
            </ol>
          </div>
        </PhotoAside>
      }
      crumbs={[{href: "/how-it-works/", label: "How It Works"}]}
      eyebrow="How It Works"
      lead="From your first call to continuous growth. Here is exactly how we work with you, with no surprises and no jargon."
      primary={{href: "/contact/", label: "Book your free call"}}
      secondary={{href: "/free-audit/", label: "Get a free audit"}}
      title={
        <>
          Simple process, <Grad>serious results</Grad>
        </>
      }
    />

    <Section>
      <Heading
        eyebrow="The process"
        lead="Every engagement follows the same proven process, tailored to your business."
        title={
          <>
            Your path from first call to <Grad>growth</Grad>
          </>
        }
      />
      <ol className="relative mx-auto max-w-4xl">
        <span
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-[27px] w-0.5 bg-gradient-to-b from-violet-500 via-fuchsia-400 to-violet-200 sm:left-[35px]"
        />
        {journey.map((j, i) => (
          <Reveal
            key={j.title}
            as="li"
            className="relative flex gap-5 pb-10 last:pb-0 sm:gap-8"
            delay={i * 90}
          >
            <span className="font-display relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-xl font-extrabold text-white shadow-[0_12px_28px_rgb(100_64_232/0.3)] ring-8 ring-white sm:size-[72px] sm:text-2xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 rounded-[24px] border border-border bg-white p-6 shadow-[0_1px_2px_rgb(15_23_42/0.04)] transition-shadow hover:shadow-[0_24px_50px_rgb(83_49_201/0.08)] sm:p-8">
              <p className="text-xs font-bold tracking-[0.12em] text-accent uppercase">
                Step {i + 1}
              </p>
              <h3 className="text-ink mt-1 text-2xl font-extrabold">{j.title}</h3>
              <p className="text-body mt-3 text-[16px] leading-relaxed">{j.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {j.tags.map((t) => (
                  <Chip key={t} color="accent" size="sm" variant="soft">
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="Our promises"
        title={
          <>
            What you can always <Grad>count on</Grad>
          </>
        }
      />
      <FeatureGrid items={promises} />
    </Section>

    <CtaBanner
      lead="Book a free discovery call. We will listen first, then show you exactly how we can help."
      primary={{href: "/contact/", label: "Book your free call"}}
      secondary={{href: "/free-audit/", label: "Get a free audit first"}}
      title="Ready to start growing?"
    />
  </>
);

export default HowItWorks;
