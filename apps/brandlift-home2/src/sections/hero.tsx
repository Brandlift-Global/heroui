import {
  ArrowRight,
  ArrowUp,
  ChartColumn,
  Cpu,
  Database,
  Globe,
  Layers,
  Rocket,
  StarFill,
  Target,
  Thunderbolt,
} from "@gravity-ui/icons";
import {Avatar, AvatarGroup, Chip} from "@heroui/react";

import {HERO_IMAGE_URL, trustedBrands} from "../data";
import {Container, Eyebrow, LinkButton} from "../ui";

const activityBars = [40, 72, 88, 58, 76, 52, 32];
const trustAvatars = [68, 47, 12];

export const Hero = () => (
  <section className="relative isolate overflow-hidden bg-[#F8FAFC]">
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="bl-grid-bg absolute inset-0" />
      <div className="bl-orb top-[-10%] left-[-8%] size-[420px] bg-violet-300" />
      <div
        className="bl-orb top-[20%] right-[-10%] size-[460px] bg-indigo-300"
        style={{animationDelay: "-5s"}}
      />
      <div
        className="bl-orb bottom-[-20%] left-[35%] size-[380px] bg-fuchsia-200"
        style={{animationDelay: "-9s"}}
      />
    </div>

    <Container className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
      <div className="flex flex-col items-start gap-6">
        <Eyebrow>Your growth partner</Eyebrow>
        <h1 className="bl-grad-text text-4xl leading-[1.12] font-extrabold sm:text-5xl lg:text-[3.6rem]">
          We build brands, websites &amp; automations that grow your business
        </h1>
        <p className="text-body max-w-[480px] text-[17px] leading-[1.7]">
          We help small businesses look big, convert more, and automate the boring stuff, so you can
          focus on growth.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <LinkButton
            className="h-13 rounded-[14px] px-8 text-[15px]"
            href="/free-audit/"
            size="lg"
          >
            Get your free audit <ArrowRight height={16} width={16} />
          </LinkButton>
          <LinkButton
            className="h-13 rounded-[14px] border-[1.5px] bg-white/60 px-8 text-[15px] hover:border-accent hover:text-accent"
            href="/how-it-works/"
            size="lg"
            variant="outline"
          >
            See how it works
          </LinkButton>
        </div>
        <div className="flex items-center gap-3 pt-4">
          <AvatarGroup size="sm">
            {trustAvatars.map((id) => (
              <Avatar key={id} className="ring-2 ring-white">
                <Avatar.Image alt="" src={`https://i.pravatar.cc/72?img=${id}`} />
                <Avatar.Fallback>BL</Avatar.Fallback>
              </Avatar>
            ))}
            <AvatarGroup.Count className="bg-accent text-xs font-bold text-white ring-2 ring-white">
              12+
            </AvatarGroup.Count>
          </AvatarGroup>
          <p className="text-sm text-muted">
            <strong className="text-ink font-bold">Businesses</strong> growing with us
          </p>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[560px] lg:mr-0">
        <div className="absolute -inset-4 -z-10 rounded-[32px] bg-gradient-to-br from-violet-200/60 to-indigo-200/40 blur-2xl" />
        <img
          alt="BrandLift Global team collaborating"
          className="aspect-[4/4.2] w-full rounded-3xl object-cover shadow-[0_30px_70px_rgb(83_49_201/0.18)]"
          fetchPriority="high"
          src={HERO_IMAGE_URL}
        />
        <div className="bl-glass absolute bottom-6 left-3 w-52 rounded-2xl p-4 sm:-left-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-ink text-sm font-bold">Activity</span>
            <Chip color="success" size="sm" variant="soft">
              +12%
            </Chip>
          </div>
          <div className="flex h-16 items-end gap-1.5">
            {activityBars.map((h, i) => (
              <div
                key={i}
                className={
                  "bl-bar flex-1 rounded-md " +
                  (i > 0 && i < 6 ? "from-brand bg-gradient-to-t to-violet-400" : "bg-slate-200")
                }
                style={{animationDelay: `${i * 80}ms`, height: `${h}%`}}
              />
            ))}
          </div>
        </div>
        <div className="bl-glass text-ink absolute top-8 right-3 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold sm:-right-6">
          <ArrowUp className="text-mint" height={14} width={14} />
          32% growth this month
        </div>
        <div className="bl-glass absolute top-24 right-3 flex items-center gap-2 rounded-full px-4 py-2.5 sm:top-auto sm:-right-8 sm:bottom-20">
          <span className="flex text-amber-400">
            {Array.from({length: 5}, (_, i) => (
              <StarFill key={i} height={13} width={13} />
            ))}
          </span>
          <span className="text-ink text-sm font-semibold">4.9/5 rating</span>
        </div>
      </div>
    </Container>
  </section>
);

const brandIcons = [Cpu, Target, Layers, Thunderbolt, Database, Globe, ChartColumn, Rocket];

export const TrustedBy = () => (
  <section aria-label="Trusted by growing brands" className="border-y border-border bg-white py-10">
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
