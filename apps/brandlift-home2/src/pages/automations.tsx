import {
  Calendar,
  ChartColumn,
  CircleCheck,
  Database,
  Envelope,
  Funnel,
  Person,
  Receipt,
} from "@gravity-ui/icons";

import {
  CtaBanner,
  FaqSection,
  FeatureGrid,
  Grad,
  Heading,
  PageHero,
  PhotoAside,
  Section,
  StatBand,
  Steps,
} from "../kit";
import {cx} from "../ui";

const areas = [
  {
    body: "Auto-capture leads from forms, ads, and social channels. Route them to the right person instantly.",
    icon: Funnel,
    title: "Lead Capture & Routing",
  },
  {
    body: "Triggered email sequences that nurture leads based on their actions, so no opportunity slips through.",
    icon: Envelope,
    title: "Email & Follow-up Sequences",
  },
  {
    body: "Keep your pipeline clean with auto-status updates, task creation, and smart reminders for your team.",
    icon: Database,
    title: "CRM & Pipeline Updates",
  },
  {
    body: "Plan, schedule, and auto-publish across every platform from a single dashboard.",
    icon: Calendar,
    title: "Social Media Scheduling",
  },
  {
    body: "Auto-generate invoices, send payment reminders, and track every transaction without lifting a finger.",
    icon: Receipt,
    title: "Invoicing & Payments",
  },
  {
    body: "Real-time dashboards that pull data from all your tools into one clear, actionable view.",
    icon: ChartColumn,
    title: "Reporting & Dashboards",
  },
];

const faqs = [
  {
    a: "We integrate with 500+ tools including popular CRMs, email platforms, payment processors, project management tools, and more. If you use it, we can probably connect it.",
    q: "What tools do you work with?",
  },
  {
    a: "Most automations go live within 2 to 4 weeks depending on complexity. Simple workflows can launch in days. We handle everything from design to deployment.",
    q: "How long does setup take?",
  },
  {
    a: "Not at all. We build everything so you and your team can manage it without touching code. You get a clean dashboard and simple controls.",
    q: "Will I need technical skills to manage it?",
  },
  {
    a: "Every automation includes monitoring and alerts. We get notified if anything goes off track and fix it fast. You also get a dedicated support channel for questions.",
    q: "What if something breaks?",
  },
];

const flow = [
  {icon: Person, label: "New lead captured", tone: "bg-violet-100 text-violet-700"},
  {icon: Envelope, label: "Welcome email sent", tone: "bg-sky-100 text-sky-600"},
  {icon: Database, label: "CRM record created", tone: "bg-indigo-100 text-indigo-600"},
  {icon: CircleCheck, label: "Task assigned to team", tone: "bg-emerald-100 text-emerald-600"},
];

const Automations = () => (
  <>
    <PageHero
      aside={
        <PhotoAside alt="Hands typing on a laptop keyboard" slot="pg-automations">
          <div className="bl-glass absolute -bottom-6 -left-4 w-[250px] rounded-2xl p-4 sm:-left-12">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                workflow-engine.app
              </span>
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> Live
              </span>
            </div>
            <ol className="flex flex-col">
              {flow.map((step, i) => (
                <li key={step.label} className="flex flex-col">
                  <div
                    className="bl-enter text-ink flex items-center gap-2.5 rounded-xl bg-white/90 px-2.5 py-2 text-xs font-semibold shadow-sm"
                    style={{animationDelay: `${500 + i * 250}ms`}}
                  >
                    <span className={cx("grid size-6 place-items-center rounded-md", step.tone)}>
                      <step.icon height={12} width={12} />
                    </span>
                    {step.label}
                  </div>
                  {i < flow.length - 1 ? <span className="bl-wire ml-5 h-3 w-0.5" /> : null}
                </li>
              ))}
            </ol>
          </div>
          <div
            className="bl-glass bl-bob absolute top-8 -right-3 rounded-2xl px-4 py-3 sm:-right-8"
            style={{animationDelay: "-3s"}}
          >
            <p className="font-display text-ink text-2xl font-extrabold">20+ hrs</p>
            <p className="text-xs text-muted">Saved per week</p>
          </div>
        </PhotoAside>
      }
      crumbs={[
        {href: "/services/", label: "Services"},
        {href: "/automations/", label: "Automations"},
      ]}
      eyebrow="Automations & Workflows"
      lead="We architect smart automations that eliminate your repetitive tasks, connect your tools, and keep revenue flowing while you sleep."
      primary={{href: "/free-audit/", label: "Get your free automation audit"}}
      secondary={{href: "/how-it-works/", label: "See how it works"}}
      title={
        <>
          Your team does too much manually. <Grad>We fix that.</Grad>
        </>
      }
    />

    <Section>
      <Heading
        eyebrow="What we automate"
        lead="From the first lead to the final invoice, we automate the workflows that drain your team and slow your growth. No more copy-pasting between tools. No more dropped leads."
        title={
          <>
            Six areas where automation <Grad>changes everything</Grad>
          </>
        }
      />
      <FeatureGrid items={areas} />
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="How it works"
        lead="A proven process that turns manual chaos into streamlined, automated operations. Four steps. Total transformation."
        title={
          <>
            From audit to <Grad>autopilot</Grad> in four steps
          </>
        }
      />
      <Steps
        items={[
          {body: "We map your workflows and find every automation opportunity.", title: "Audit"},
          {body: "We architect the perfect automation flow for your business.", title: "Design"},
          {
            body: "We build, test, and refine until every workflow is bulletproof.",
            title: "Build & Test",
          },
          {
            body: "Go live with monitoring and continuous optimization built in.",
            title: "Launch",
          },
        ]}
      />
    </Section>

    <StatBand
      eyebrow="First 90 days"
      items={[
        {label: "Hours saved per week", value: "20+"},
        {label: "Faster lead response", value: "3x"},
        {label: "Fewer manual errors", value: "95%"},
      ]}
      lead="Average results our automation clients see within the first 90 days."
      title="The numbers speak for themselves"
    />

    <FaqSection
      items={faqs}
      title={
        <>
          Before you ask. <Grad>We answered.</Grad>
        </>
      }
    />

    <CtaBanner
      lead="Book a free automation audit. We will map every manual process costing you time and show you what your business looks like on autopilot."
      primary={{href: "/free-audit/", label: "Book your free audit"}}
      title="Manual work is costing you. Let's stop the bleed."
    />
  </>
);

export default Automations;
