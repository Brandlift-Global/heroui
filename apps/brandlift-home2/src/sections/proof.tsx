import {ArrowRight, CircleCheck, Clock, StarFill} from "@gravity-ui/icons";
import {Avatar, Card, Chip, Link} from "@heroui/react";

import {stats, stepPhotos, steps} from "../data";
import {Container, CountUp, LinkButton, Photo, Reveal, SectionHeading, cx} from "../ui";

export const Process = () => (
  <section className="relative overflow-hidden bg-white py-24 sm:py-32" id="process">
    <Container>
      <SectionHeading
        eyebrow="How it works"
        lead="A simple, transparent process designed for busy business owners."
        title={
          <>
            From idea to impact in <span className="bl-accent-text">four steps</span>
          </>
        }
      />
      <ol className="relative grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        <span
          aria-hidden="true"
          className="bl-dashed-x absolute top-[76px] right-[12%] left-[12%] hidden h-[2px] lg:block"
        />
        {steps.map((step, i) => (
          <Reveal
            key={step.num}
            as="li"
            className="flex flex-col items-center text-center"
            delay={i * 110}
          >
            <div className="relative">
              <div className="rounded-full bg-[conic-gradient(from_180deg,#6440E8,#A855F7,#EC4899,#6440E8)] p-[3px] shadow-[0_18px_40px_rgb(83_49_201/0.22)]">
                <div className="rounded-full bg-white p-1.5">
                  <Photo alt="" className="size-[136px]" slot={stepPhotos[i]!} />
                </div>
              </div>
              <span className="font-display absolute -top-1 -right-1 grid size-11 place-items-center rounded-full border-4 border-white bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-sm font-extrabold text-white shadow-lg">
                {step.num}
              </span>
            </div>
            <Chip className="mt-6 gap-1" color="accent" size="sm" variant="soft">
              <Clock height={12} width={12} />
              {step.when}
            </Chip>
            <h3 className="text-ink mt-3 text-xl font-bold">{step.title}</h3>
            <p className="mt-2 max-w-[250px] text-[15px] leading-relaxed text-muted">
              {step.description}
            </p>
          </Reveal>
        ))}
      </ol>
      <div className="mt-14 flex justify-center">
        <LinkButton className="rounded-xl" href="/how-it-works/" variant="outline">
          See the full process <ArrowRight height={16} width={16} />
        </LinkButton>
      </div>
    </Container>
  </section>
);

export const Stats = () => (
  <section
    className="bl-noise-dark relative isolate overflow-hidden py-24 text-white sm:py-32"
    id="results"
  >
    <div aria-hidden="true" className="bl-grid-dark absolute inset-0 -z-10" />
    <Container>
      <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center gap-4 text-center">
        <Chip className="gap-2 bg-white/10 px-3 py-1 font-semibold text-violet-200" size="md">
          <span className="size-1.5 rounded-full bg-violet-300" />
          Results that matter
        </Chip>
        <h2 className="text-3xl leading-tight font-extrabold sm:text-[2.75rem]">
          Numbers that{" "}
          <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
            speak for themselves
          </span>
        </h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} className="flex" delay={i * 90}>
            <div className="group flex w-full flex-col gap-3 rounded-[24px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors hover:border-violet-400/40 hover:bg-white/[0.07]">
              <CountUp
                className="font-display bg-gradient-to-br from-white to-violet-300 bg-clip-text text-[3.25rem] leading-none font-extrabold tracking-tight text-transparent"
                value={s.value}
              />
              <p className="text-base font-bold">{s.label}</p>
              <p className="text-sm leading-relaxed text-white/60">{s.description}</p>
              <p className="mt-auto flex items-center gap-1.5 border-t border-white/10 pt-4 text-xs font-semibold text-emerald-300">
                <CircleCheck height={14} width={14} />
                {s.footnote}
              </p>
            </div>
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
  <section className="bg-[#F8FAFC] py-24 sm:py-32" id="testimonials">
    <Container>
      <SectionHeading
        eyebrow="What clients say"
        title={
          <>
            Trusted by businesses that <span className="bl-accent-text">move fast</span>
          </>
        }
      />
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
