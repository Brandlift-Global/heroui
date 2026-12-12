import {ArrowRight, CircleCheck, Clock, StarFill} from "@gravity-ui/icons";
import {Avatar, Card, Chip, Link} from "@heroui/react";

import {stats, steps} from "../data";
import {Container, Reveal, SectionHeading, cx} from "../ui";

export const Process = () => (
  <section className="bg-[#F8FAFC] py-24 sm:py-28" id="process">
    <Container>
      <SectionHeading
        eyebrow="How it works"
        lead="A simple, transparent process designed for busy business owners."
        title="From idea to impact in four steps"
      />
      <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <span
          aria-hidden="true"
          className="from-brand/10 via-brand/40 to-brand/10 absolute top-12 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r lg:block"
        />
        {steps.map((step, i) => (
          <Reveal key={step.num} as="li" delay={i * 90}>
            <Card className="relative h-full gap-4 rounded-3xl border border-border p-6 shadow-[0_1px_2px_rgb(20_24_36/0.05),0_2px_8px_rgb(20_24_36/0.04)] transition-transform hover:-translate-y-1">
              <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-base font-extrabold text-white shadow-[0_8px_20px_rgb(100_64_232/0.3)]">
                {step.num}
              </span>
              <Card.Header className="gap-2 p-0">
                <Card.Title className="text-ink text-xl font-bold">{step.title}</Card.Title>
                <Card.Description className="text-[15px] leading-relaxed text-muted">
                  {step.description}
                </Card.Description>
              </Card.Header>
              <Card.Footer className="mt-auto p-0">
                <Chip className="gap-1" color="accent" size="sm" variant="soft">
                  <Clock height={12} width={12} />
                  {step.when}
                </Chip>
              </Card.Footer>
            </Card>
          </Reveal>
        ))}
      </ol>
    </Container>
  </section>
);

export const Stats = () => (
  <section className="bg-white py-24 sm:py-28" id="results">
    <Container>
      <SectionHeading eyebrow="Results that matter" title="Numbers that speak for themselves" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <Card className="group h-full gap-3 rounded-3xl border border-border p-7 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_30px_70px_rgb(83_49_201/0.12)]">
              <p className="bl-accent-text text-5xl font-black">{s.value}</p>
              <p className="text-ink text-base font-bold">{s.label}</p>
              <p className="text-sm leading-relaxed text-muted">{s.description}</p>
              <Card.Footer className="mt-auto border-t border-border p-0 pt-4">
                <span className="text-mint flex items-center gap-1.5 text-xs font-semibold">
                  <CircleCheck height={14} width={14} />
                  {s.footnote}
                </span>
              </Card.Footer>
            </Card>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
);

const Stars = () => (
  <span aria-label="5 out of 5 stars" className="flex gap-0.5 text-amber-400" role="img">
    {Array.from({length: 5}, (_, i) => (
      <StarFill key={i} height={16} width={16} />
    ))}
  </span>
);

const Author = ({
  company,
  gradient,
  initials,
  name,
}: {
  initials: string;
  name: string;
  company: string;
  gradient: string;
}) => (
  <div className="flex items-center gap-3">
    <Avatar>
      <Avatar.Fallback className="font-bold text-white" style={{background: gradient}}>
        {initials}
      </Avatar.Fallback>
    </Avatar>
    <div className="flex flex-col">
      <span className="text-ink text-sm font-bold">{name}</span>
      <span className="text-xs text-muted">{company}</span>
    </div>
  </div>
);

const ServiceTags = ({tags}: {tags: string[]}) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((t) => (
      <Chip key={t} color="accent" size="sm" variant="soft">
        {t}
      </Chip>
    ))}
  </div>
);

const leadBars = [
  [35, 75],
  [40, 82],
  [30, 70],
  [45, 90],
];

export const Testimonials = () => (
  <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-24 sm:py-28" id="testimonials">
    <Container>
      <SectionHeading eyebrow="What clients say" title="Trusted by businesses that move fast" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="grid h-full gap-8 rounded-3xl border border-border p-6 sm:p-8 md:grid-cols-2">
            <div className="from-ink rounded-2xl bg-gradient-to-br to-[#2a1d6b] p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white/80">Lead Growth</span>
                <Chip className="bg-emerald-400/20 text-emerald-300" size="sm">
                  +40%
                </Chip>
              </div>
              <div className="mt-5 flex h-36 items-end gap-4">
                {leadBars.map(([before, after], i) => (
                  <div key={i} className="flex h-full flex-1 items-end gap-1">
                    <span
                      className="flex-1 rounded-t-md bg-white/20"
                      style={{height: `${before}%`}}
                    />
                    <span
                      className="bl-bar flex-1 rounded-t-md bg-gradient-to-t from-violet-500 to-fuchsia-400"
                      style={{animationDelay: `${i * 100}ms`, height: `${after}%`}}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-4 text-xs text-white/70">
                <span className="flex items-center gap-1.5">
                  <i className="size-2 rounded-full bg-white/30" />
                  Before
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="size-2 rounded-full bg-violet-400" />
                  After
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  {l: "More traffic", n: "2.4x"},
                  {l: "Conversion lift", n: "68%"},
                ].map((m) => (
                  <div key={m.l} className="rounded-xl bg-white/10 p-3">
                    <p className="text-2xl font-extrabold">{m.n}</p>
                    <p className="text-xs text-white/70">{m.l}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <ServiceTags tags={["Branding", "Web Development"]} />
              <Stars />
              <blockquote className="text-ink text-xl leading-relaxed font-semibold">
                “BrandLift transformed our online presence. Leads are up 40% and we finally look as
                good as our competitors.”
              </blockquote>
              <Author
                company="TechFlow"
                gradient="linear-gradient(135deg,#6440E8,#7C3AED)"
                initials="JK"
                name="James K."
              />
              <Link
                className="mt-auto gap-1.5 font-bold text-accent no-underline"
                href="/case-studies/"
              >
                Read full case study <ArrowRight height={16} width={16} />
              </Link>
            </div>
          </Card>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {[
            {
              company: "GreenLeaf",
              gradient: "linear-gradient(135deg,#3B82F6,#6366F1)",
              initials: "MS",
              name: "Maria S.",
              quote:
                "The automation alone saves us two full days a week. Best investment we made this year.",
              stat: "2 days",
              statLabel: "Time saved",
              tags: ["Automations"],
              unit: "/week",
            },
            {
              company: "UrbanCraft",
              gradient: "linear-gradient(135deg,#8B5CF6,#A855F7)",
              initials: "RP",
              name: "Ryan P.",
              quote:
                "Professional, fast, and they actually understand small business. Highly recommend.",
              stat: "5.0",
              statLabel: "Client rating",
              tags: ["Full Service"],
              unit: "/5",
            },
          ].map((r, i) => (
            <Reveal key={r.name} delay={(i + 1) * 120}>
              <Card className="h-full gap-4 rounded-3xl border border-border p-6">
                <div className="flex items-start justify-between gap-3">
                  <ServiceTags tags={r.tags} />
                  <div className="text-right">
                    <p className={cx("text-ink text-2xl font-extrabold")}>
                      {r.stat}
                      <span className="text-sm font-semibold text-muted">{r.unit}</span>
                    </p>
                    <p className="text-xs text-muted">{r.statLabel}</p>
                  </div>
                </div>
                <Stars />
                <blockquote className="text-body text-[15px] leading-relaxed">
                  “{r.quote}”
                </blockquote>
                <div className="mt-auto">
                  <Author
                    company={r.company}
                    gradient={r.gradient}
                    initials={r.initials}
                    name={r.name}
                  />
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
