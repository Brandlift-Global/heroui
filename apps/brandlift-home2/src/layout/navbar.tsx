import type {NavLink} from "../data";
import type {PointerEvent as ReactPointerEvent} from "react";

import {
  ArrowRight,
  Bars,
  BookOpen,
  Briefcase,
  ChartLine,
  ChevronDown,
  Envelope,
  Gear,
  Globe,
  House,
  Layers,
  Magnifier,
  Megaphone,
  Palette,
  Persons,
  Sparkles,
  Xmark,
} from "@gravity-ui/icons";
import {Accordion, Avatar, Button, Drawer, Popover} from "@heroui/react";
import {useEffect, useRef, useState} from "react";

import {LOGO_URL, aboutMenu, exploreMenu, resourcesMenu, servicesMenu, topLinks} from "../data";
import {ThemeToggle} from "../theme";
import {Container, LinkButton, cx} from "../ui";

const icons: Record<string, typeof Palette> = {
  "/about/": Persons,
  "/automations/": Gear,
  "/blog/": BookOpen,
  "/branding/": Palette,
  "/case-studies/": ChartLine,
  "/contact/": Envelope,
  "/free-audit/": Magnifier,
  "/generative-engine-optimization/": Sparkles,
  "/how-it-works/": Layers,
  "/resources/": Briefcase,
  "/social-media-marketing/": Megaphone,
  "/web-development/": Globe,
};

const tones = [
  "bg-violet-100 text-violet-700",
  "bg-indigo-50 text-indigo-600",
  "bg-blue-50 text-blue-600",
  "bg-fuchsia-50 text-fuchsia-600",
  "bg-amber-50 text-amber-600",
  "bg-emerald-50 text-emerald-600",
];

const MenuLink = ({item, tone}: {item: NavLink; tone: number}) => {
  const Icon = icons[item.href] ?? House;

  return (
    <a
      className="group flex items-start gap-3 rounded-xl p-2.5 no-underline transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-accent"
      href={item.href}
    >
      <span
        className={cx(
          "grid size-9 shrink-0 place-items-center rounded-lg",
          tones[tone % tones.length],
        )}
      >
        <Icon height={16} width={16} />
      </span>
      <span className="flex flex-col">
        <span className="text-ink text-sm font-semibold group-hover:text-accent">{item.label}</span>
        <span className="text-[13px] text-muted">{item.description}</span>
      </span>
    </a>
  );
};

const MenuColumn = ({
  items,
  offset = 0,
  title,
}: {
  title: string;
  items: NavLink[];
  offset?: number;
}) => (
  <div className="flex flex-col gap-1">
    <p className="mb-1 px-2.5 text-[11px] font-bold tracking-[0.08em] text-muted uppercase">
      {title}
    </p>
    {items.map((item, i) => (
      <MenuLink key={item.href + item.label} item={item} tone={i + offset} />
    ))}
  </div>
);

const MegaTrigger = ({active, label}: {label: string; active?: boolean}) => (
  <Button
    className={cx(
      "relative gap-1 font-semibold hover:bg-transparent data-[hovered=true]:bg-transparent data-[pressed=true]:bg-transparent",
      active ? "text-accent" : "text-body",
    )}
    size="sm"
    variant="ghost"
  >
    {label}
    <ChevronDown className="opacity-60" height={14} width={14} />
  </Button>
);

const ServicesMenu = ({active}: {active: boolean}) => (
  <Popover>
    <MegaTrigger active={active} label="Services" />
    <Popover.Content className="w-[min(880px,calc(100vw-2rem))] p-0" offset={14} placement="bottom">
      <Popover.Dialog
        aria-label="Services"
        className="grid gap-6 p-5 md:grid-cols-[1.3fr_1fr_1.1fr]"
      >
        <div className="flex flex-col gap-1">
          <MenuColumn items={servicesMenu} title="Our Services" />
          <a
            className="mt-1 flex items-center gap-1.5 px-2.5 text-sm font-bold text-accent no-underline hover:gap-2.5"
            href="/services/"
          >
            View all services <ArrowRight height={14} width={14} />
          </a>
        </div>
        <MenuColumn items={exploreMenu} offset={3} title="Explore" />
        <div className="from-brand-soft flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br to-violet-50 p-5">
          <div className="bl-glass rounded-xl p-4">
            <p className="text-mint flex items-center gap-2 text-xs font-semibold">
              <span className="bg-mint size-2 animate-pulse rounded-full" />3 slots this week
            </p>
            <p className="text-ink mt-1 text-lg font-bold">Wed · 2:00 PM</p>
            <p className="text-xs text-muted">Strategy call · 15 min</p>
            <div className="mt-3 flex items-center gap-2">
              <Avatar className="size-6 text-[10px]" size="sm">
                <Avatar.Fallback>SR</Avatar.Fallback>
              </Avatar>
              <Avatar className="-ml-3 size-6 text-[10px]" size="sm">
                <Avatar.Fallback>JM</Avatar.Fallback>
              </Avatar>
              <span className="text-xs text-muted italic">Real humans</span>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
              Not sure where to start?
            </p>
            <p className="text-ink mt-1 text-base font-bold">Book a free strategy call</p>
            <p className="mt-1 text-sm text-muted">
              15 minutes to map your growth priorities and pick the right service.
            </p>
          </div>
          <LinkButton className="w-full" href="/contact/" size="sm">
            Talk to us <ArrowRight height={14} width={14} />
          </LinkButton>
        </div>
      </Popover.Dialog>
    </Popover.Content>
  </Popover>
);

const CompanyMenu = ({active}: {active: boolean}) => (
  <Popover>
    <MegaTrigger active={active} label="Company" />
    <Popover.Content className="w-[min(600px,calc(100vw-2rem))] p-0" offset={14} placement="bottom">
      <Popover.Dialog aria-label="Company" className="grid gap-6 p-5 sm:grid-cols-2">
        <MenuColumn items={aboutMenu} offset={1} title="About BrandLift" />
        <MenuColumn items={resourcesMenu} offset={2} title="Resources" />
      </Popover.Dialog>
    </Popover.Content>
  </Popover>
);

const MobileSection = ({id, items, title}: {id: string; title: string; items: NavLink[]}) => (
  <Accordion.Item id={id}>
    <Accordion.Heading>
      <Accordion.Trigger className="text-ink px-2 text-base font-semibold">
        {title}
        <Accordion.Indicator>
          <ChevronDown />
        </Accordion.Indicator>
      </Accordion.Trigger>
    </Accordion.Heading>
    <Accordion.Panel>
      <Accordion.Body className="flex flex-col gap-1 pb-3">
        {items.map((item, i) => (
          <MenuLink key={item.href + item.label} item={item} tone={i} />
        ))}
      </Accordion.Body>
    </Accordion.Panel>
  </Accordion.Item>
);

const MobileMenu = () => (
  <Drawer>
    <Button isIconOnly aria-label="Open menu" className="lg:hidden" variant="ghost">
      <Bars height={20} width={20} />
    </Button>
    <Drawer.Backdrop>
      <Drawer.Content className="w-[min(380px,100vw)]" placement="right">
        <Drawer.Dialog aria-label="Site menu">
          <Drawer.Header className="flex flex-row items-center justify-between">
            <img
              alt="BrandLift Global"
              className="bl-logo h-7 w-auto"
              height={28}
              src={LOGO_URL}
              width={202}
            />
            <Button isIconOnly aria-label="Close menu" slot="close" size="sm" variant="ghost">
              <Xmark height={18} width={18} />
            </Button>
          </Drawer.Header>
          <Drawer.Body className="flex flex-col gap-2">
            <Accordion>
              <MobileSection id="services" items={servicesMenu} title="Services" />
              <MobileSection
                id="company"
                items={[...aboutMenu, ...resourcesMenu.slice(0, 3)]}
                title="Company"
              />
            </Accordion>
            {[...topLinks, {href: "/free-audit/", label: "Free Audit"}].map((link) => (
              <a
                key={link.href}
                className="text-ink rounded-xl px-2 py-3 text-base font-semibold no-underline hover:bg-surface-secondary"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </Drawer.Body>
          <Drawer.Footer className="flex flex-col items-stretch gap-4">
            <LinkButton className="w-full" href="/contact/">
              Get started <ArrowRight height={16} width={16} />
            </LinkButton>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
);

const serviceHrefs = new Set(servicesMenu.map((s) => s.href).concat("/services/"));
const companyHrefs = new Set([...aboutMenu, ...resourcesMenu].map((s) => s.href));

/** A soft highlight that glides to whichever menu item the pointer is over. */
const useNavLens = () => {
  const navRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);

  const move = (event: ReactPointerEvent<HTMLElement>) => {
    const nav = navRef.current;
    const lens = lensRef.current;
    const item = (event.target as Element).closest<HTMLElement>("a, button");

    if (!nav || !lens || !item || !nav.contains(item)) return;
    const navBox = nav.getBoundingClientRect();
    const box = item.getBoundingClientRect();

    lens.style.setProperty("--lx", `${box.left - navBox.left}px`);
    lens.style.setProperty("--lw", `${box.width}px`);
    lens.dataset["on"] = "true";
  };

  const hide = () => {
    if (lensRef.current) lensRef.current.dataset["on"] = "false";
  };

  return {hide, lensRef, move, navRef};
};

export const Navbar = ({path = "/"}: {path?: string}) => {
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);
  const lens = useNavLens();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;

        setScrolled(window.scrollY > 24);
        barRef.current?.style.setProperty(
          "--bl-progress",
          String(max > 0 ? Math.min(1, window.scrollY / max) : 0),
        );
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll, {passive: true});

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="bl-header" data-scrolled={scrolled}>
      <div className="bl-nav">
        <Container className="bl-nav-inner flex items-center gap-6">
          <a aria-label="BrandLift Global home" className="shrink-0" href="/">
            <img
              alt="BrandLift Global"
              className="bl-logo bl-nav-logo h-8 w-auto sm:h-9"
              height={36}
              src={LOGO_URL}
              width={260}
            />
          </a>
          <nav
            ref={lens.navRef}
            aria-label="Main"
            className="bl-nav-links relative hidden flex-1 items-center justify-center gap-1 lg:flex"
            onPointerLeave={lens.hide}
            onPointerOver={lens.move}
          >
            <span ref={lens.lensRef} aria-hidden="true" className="bl-nav-lens" data-on="false" />
            <ServicesMenu active={serviceHrefs.has(path)} />
            <CompanyMenu
              active={companyHrefs.has(path) && !topLinks.some((l) => l.href === path)}
            />
            {topLinks.map((link) => (
              <a
                key={link.href}
                aria-current={link.href === path ? "page" : undefined}
                className={cx(
                  "relative rounded-lg px-3 py-2 text-sm font-semibold no-underline transition-colors hover:text-accent",
                  link.href === path ? "text-accent" : "text-body",
                )}
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a
              className="text-body hidden rounded-lg px-3 py-2 text-sm font-semibold no-underline hover:text-accent xl:inline-flex"
              href="/free-audit/"
            >
              Free audit
            </a>
            <ThemeToggle />
            <LinkButton className="hidden rounded-xl sm:inline-flex" href="/contact/" size="sm">
              Get started <ArrowRight height={14} width={14} />
            </LinkButton>
            <MobileMenu />
          </div>
        </Container>
        <span ref={barRef} aria-hidden="true" className="bl-progress bl-nav-progress" />
      </div>
    </header>
  );
};
