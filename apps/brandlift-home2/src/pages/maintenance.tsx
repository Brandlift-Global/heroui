import {Clock, Envelope, Rocket, Sparkles} from "@gravity-ui/icons";
import {Chip, ProgressBar} from "@heroui/react";

import {LOGO_URL} from "../data";
import {ParticleField, SplitWords, TypeLine} from "../fx";
import {MAIL_FALLBACK} from "../mail";
import {ThemeToggle} from "../theme";
import {LinkButton} from "../ui";

const notes = [
  {
    body: "Our team is working as usual and taking on new projects.",
    icon: Rocket,
    title: "Still open for work",
  },
  {
    body: "Email us any time and we will reply within one business day.",
    icon: Clock,
    title: "Fast replies",
  },
  {
    body: "Existing clients: reach your strategist the usual way.",
    icon: Sparkles,
    title: "Clients unaffected",
  },
];

const status = [
  "Polishing every pixel…",
  "Deploying the new design…",
  "Tuning page speed…",
  "Running final checks…",
  "Almost there…",
];

/** Concentric rings with orbiting dots behind the headline. */
const Orbits = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    {[
      {cls: "bl-orbit size-[560px] sm:size-[760px]", dot: "bg-violet-400"},
      {cls: "bl-orbit bl-orbit--rev size-[820px] sm:size-[1080px]", dot: "bg-fuchsia-400"},
      {cls: "bl-orbit size-[1100px] sm:size-[1420px]", dot: "bg-indigo-300"},
    ].map((ring) => (
      <div
        key={ring.cls}
        className={`${ring.cls} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-violet-300/25`}
      >
        <span
          className={`${ring.dot} absolute top-1/2 -left-1.5 size-3 rounded-full shadow-[0_0_18px_4px_rgb(167_139_250/0.7)]`}
        />
      </div>
    ))}
  </div>
);

/** Shown at every URL to visitors while the site is in maintenance mode. */
const Maintenance = () => (
  <section
    data-glow
    className="bl-noise-dark relative isolate flex min-h-svh flex-col overflow-hidden text-white"
  >
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="bl-grid-dark absolute inset-0" />
      <ParticleField />
      <div className="bl-orb top-[-15%] left-[-10%] size-[520px] bg-violet-600/60" />
      <div
        className="bl-orb right-[-12%] bottom-[-20%] size-[560px] bg-indigo-500/50"
        style={{animationDelay: "-7s"}}
      />
    </div>

    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8">
      <img
        alt="BrandLift Global"
        className="bl-logo bl-enter h-8 w-auto sm:h-9"
        height={36}
        src={LOGO_URL}
        width={260}
      />
      <div className="bl-enter flex items-center gap-2">
        <a
          className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold !text-white/85 no-underline transition-colors hover:bg-white/10 sm:flex"
          data-bl-mail=""
          href={MAIL_FALLBACK}
        >
          <Envelope height={15} width={15} /> Send Email
        </a>
        <ThemeToggle tone="onDark" />
      </div>
    </header>

    <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-7 px-6 py-16 text-center">
      <Orbits />
      <Chip
        className="bl-enter gap-2 border border-white/15 bg-white/10 px-3 text-white"
        size="lg"
        variant="soft"
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        Scheduled maintenance
      </Chip>

      <h1 className="text-[2.6rem] leading-[1.05] font-extrabold tracking-[-0.04em] text-white sm:text-[4.25rem]">
        <SplitWords delay={80} step={90} text="We're upgrading" />{" "}
        <span className="bl-word" style={{animationDelay: "300ms"}}>
          <span className="bl-hero-grad">our site</span>
        </span>
      </h1>

      <p
        className="bl-enter max-w-xl text-lg leading-relaxed text-white/70"
        style={{animationDelay: "160ms"}}
      >
        BrandLift Global is getting some improvements behind the scenes. We&apos;ll be back online
        shortly. Thanks for your patience.
      </p>

      <ProgressBar
        isIndeterminate
        aria-label="Upgrade in progress"
        className="bl-enter w-full max-w-sm"
        color="accent"
        size="sm"
        style={{animationDelay: "220ms"}}
      >
        <ProgressBar.Track className="bg-white/10">
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>

      <p
        className="bl-enter -mt-3 flex items-center gap-2 font-mono text-[13px] text-violet-200/80"
        style={{animationDelay: "240ms"}}
      >
        <span className="text-emerald-400">$</span>
        <TypeLine lines={status} />
      </p>

      <div
        className="bl-enter flex flex-wrap justify-center gap-3"
        style={{animationDelay: "280ms"}}
      >
        <LinkButton
          className="h-13 rounded-2xl px-7 text-[15px]"
          data-bl-mail=""
          href={MAIL_FALLBACK}
          size="lg"
        >
          <Envelope height={16} width={16} /> Send Email
        </LinkButton>
      </div>

      <ul
        className="bl-enter mt-6 grid w-full gap-3 text-left sm:grid-cols-3"
        style={{animationDelay: "340ms"}}
      >
        {notes.map((n) => (
          <li
            key={n.title}
            className="bl-spot bl-beam relative flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-white/10 text-violet-200">
              <n.icon height={17} width={17} />
            </span>
            <p className="text-[15px] font-bold text-white">{n.title}</p>
            <p className="text-sm leading-relaxed text-white/60">{n.body}</p>
          </li>
        ))}
      </ul>
    </div>

    <footer className="mx-auto flex w-full max-w-6xl justify-center px-6 pb-8 text-sm text-white/50">
      <p suppressHydrationWarning>© {new Date().getFullYear()} BrandLift Global LLC</p>
    </footer>
  </section>
);

export default Maintenance;
