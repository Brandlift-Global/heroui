import {
  ArrowRight,
  ArrowUp,
  ChartColumn,
  CirclePlay,
  Cpu,
  Database,
  Globe,
  Layers,
  Rocket,
  StarFill,
  Target,
  Thunderbolt,
} from "@gravity-ui/icons";
import {Chip} from "@heroui/react";

import {trustedBrands} from "../data";
import {LiveBars, ParticleField, SplitWords, TypeLine} from "../fx";
import {Container, CountUp, Eyebrow, LinkButton, Photo, cx} from "../ui";

const activityBars = [40, 72, 88, 58, 76, 52, 32];
const avatars = ["avatar-1", "avatar-2", "avatar-3", "avatar-4"] as const;

export const Stars = ({size = 14}: {size?: number}) => (
  <span aria-hidden="true" className="flex text-amber-400">
    {Array.from({length: 5}, (_, i) => (
      <StarFill key={i} height={size} width={size} />
    ))}
  </span>
);

const heroStatus = [
  "New lead captured → CRM synced",
  "Mentioned in an AI answer",
  "Page loaded in 0.8s",
  "Follow-up email sent",
  "Weekly report delivered",
];

export const Hero = () => (
  <section data-glow className="bg-soft relative isolate overflow-hidden">
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="bl-grid-bg absolute inset-0" />
      <ParticleField className="opacity-70" />
      <div className="bl-orb top-[-12%] left-[-10%] size-[460px] bg-violet-300" />
      <div
        className="bl-orb top-[18%] right-[-12%] size-[520px] bg-indigo-300"
        style={{animationDelay: "-5s"}}
      />
      <div
        className="bl-orb bottom-[-25%] left-[30%] size-[420px] bg-fuchsia-200"
        style={{animationDelay: "-9s"}}
      />
    </div>

    <Container className="grid items-center gap-20 pt-14 pb-24 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pt-24 lg:pb-32">
      <div className="flex flex-col items-start gap-7">
        <div className="bl-enter">
          <Eyebrow>Your growth partner</Eyebrow>
        </div>
        <h1 className="text-ink text-[2.5rem] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[4rem]">
          <SplitWords delay={80} text="We build brands, websites & automations that" />{" "}
          <span className="bl-word relative inline-block" style={{animationDelay: "500ms"}}>
            <span className="bl-grad-text">grow your business</span>
            <svg
              aria-hidden="true"
              className="bl-draw absolute -bottom-2.5 left-0 h-3 w-full text-violet-400"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 300 12"
            >
              <path
                d="M3 9C70 3 150 2 297 6"
                pathLength={1}
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="4"
              />
            </svg>
          </span>
        </h1>
        <p
          className="bl-enter text-body max-w-[500px] text-lg leading-[1.7]"
          style={{animationDelay: "160ms"}}
        >
          We help small businesses look big, convert more, and automate the boring stuff, so you can
          focus on growth.
        </p>
        <div className="bl-enter flex flex-wrap gap-3" style={{animationDelay: "240ms"}}>
          <LinkButton className="h-14 rounded-2xl px-8 text-[15px]" href="/free-audit/" size="lg">
            Get your free audit <ArrowRight height={16} width={16} />
          </LinkButton>
          <LinkButton
            className="bg-card/70 h-14 rounded-2xl border-[1.5px] px-7 text-[15px] backdrop-blur hover:border-accent hover:text-accent"
            href="/how-it-works/"
            size="lg"
            variant="outline"
          >
            <CirclePlay height={18} width={18} /> See how it works
          </LinkButton>
        </div>
        <div className="bl-enter flex items-center gap-4 pt-2" style={{animationDelay: "320ms"}}>
          <div className="flex">
            {avatars.map((slot, i) => (
              <Photo
                key={slot}
                alt=""
                className={cx(
                  "bg-card size-11 rounded-full p-[2px] shadow-[0_4px_12px_rgb(15_23_42/0.14)]",
                  i > 0 && "-ml-3",
                )}
                slot={slot}
              />
            ))}
            <span className="-ml-3 grid size-11 place-items-center rounded-full border-2 border-white bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-xs font-bold text-white">
              12+
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <Stars size={13} />
              <span className="text-ink text-sm font-bold">4.9/5</span>
            </div>
            <p className="text-sm text-muted">
              <strong className="text-ink font-bold">Businesses</strong> growing with us
            </p>
          </div>
        </div>
      </div>

      <div
        className="bl-enter relative mx-auto w-full max-w-[520px] lg:mr-4"
        style={{animationDelay: "180ms"}}
      >
        <div data-tilt className="relative">
          <div
            aria-hidden="true"
            className="bl-dots absolute -top-7 -right-7 hidden h-40 w-40 text-violet-300 sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[48px] bg-gradient-to-br from-violet-300/50 via-indigo-200/40 to-fuchsia-200/50 blur-3xl"
          />
          <Photo
            priority
            alt="BrandLift Global team collaborating on a client project"
            className="relative w-full drop-shadow-[0_30px_45px_rgb(83_49_201/0.22)]"
            slot="hero-main"
          />

          <div className="absolute -bottom-12 -left-3 sm:-left-12">
            <div className="relative isolate rounded-full p-[3px] shadow-[0_20px_40px_rgb(83_49_201/0.3)]">
              <span
                aria-hidden="true"
                className="bl-spin absolute inset-0 -z-10 rounded-full bg-[conic-gradient(from_200deg,#6440E8,#A855F7,#EC4899,#6440E8)]"
              />
              <div className="bg-card rounded-full p-1.5">
                <Photo
                  alt="Business owner reviewing results on a laptop"
                  className="size-28 sm:size-40"
                  slot="hero-inset"
                />
              </div>
            </div>
            <span className="absolute right-1 bottom-2 flex items-center gap-1.5 rounded-full border-2 border-white bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-md sm:right-3 sm:bottom-4">
              <span className="bg-card size-1.5 animate-pulse rounded-full" />
              Live
            </span>
          </div>

          <div className="bl-glass bl-bob absolute top-8 -right-2 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-right-10">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
              <ArrowUp height={18} width={18} />
            </span>
            <div>
              <p className="text-ink text-[15px] leading-tight font-extrabold">
                <CountUp value="+32%" /> growth
              </p>
              <p className="text-xs text-muted">this month</p>
            </div>
          </div>

          <div
            className="bl-glass bl-bob bl-beam absolute -right-2 bottom-10 w-48 rounded-2xl p-4 sm:-right-12 sm:w-52"
            style={{animationDelay: "-3s"}}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-ink text-sm font-bold">Activity</span>
              <Chip color="success" size="sm" variant="soft">
                +12%
              </Chip>
            </div>
            <LiveBars initial={activityBars} />
          </div>

          <div
            className="bl-glass bl-bob absolute -top-6 left-2 hidden max-w-[260px] items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:-left-8 sm:flex"
            style={{animationDelay: "-1.5s"}}
          >
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <TypeLine
              className="text-ink font-mono text-[12px] font-semibold whitespace-nowrap"
              lines={heroStatus}
            />
          </div>
        </div>
      </div>
    </Container>
  </section>
);

const brandIcons = [Cpu, Target, Layers, Thunderbolt, Database, Globe, ChartColumn, Rocket];

export const TrustedBy = () => (
  <section aria-label="Trusted by growing brands" className="bg-page border-y border-border py-10">
    <Container className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
      <p className="shrink-0 text-xs font-bold tracking-[0.12em] text-muted uppercase">
        Trusted by growing brands
      </p>
      <div className="bl-marquee w-full overflow-hidden">
        <ul className="bl-marquee-track flex w-max items-center gap-12">
          {[...trustedBrands, ...trustedBrands].map((name, i) => {
            const Icon = brandIcons[i % brandIcons.length]!;

            return (
              <li
                key={i}
                aria-hidden={i >= trustedBrands.length || undefined}
                className="hover:text-ink flex items-center gap-2 text-lg font-bold text-slate-400 transition-colors"
              >
                <Icon height={20} width={20} />
                {name}
              </li>
            );
          })}
        </ul>
      </div>
    </Container>
  </section>
);
