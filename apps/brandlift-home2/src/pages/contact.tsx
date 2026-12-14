import {Clock, Envelope, Globe} from "@gravity-ui/icons";
import {Card} from "@heroui/react";

import {CtaBanner, Grad, Heading, Section, Steps} from "../kit";
import {LeadForm} from "../lead-form";
import {MAIL_FALLBACK} from "../mail";
import {Container, Eyebrow, Photo} from "../ui";

const channels = [
  {
    body: "We reply within 24 hours",
    href: MAIL_FALLBACK,
    icon: Envelope,
    mail: true,
    title: "Email our team",
  },
  {body: "Working with brands worldwide", icon: Globe, title: "Remote-first, globally"},
  {body: "Clear, no-pressure plan", icon: Clock, title: "One business day"},
];

const Contact = () => (
  <>
    <section className="relative isolate overflow-hidden bg-[#F8FAFC]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bl-grid-bg absolute inset-0" />
        <div className="bl-orb top-[-20%] left-[-8%] size-[440px] bg-violet-300" />
        <div
          className="bl-orb right-[-10%] bottom-[-20%] size-[480px] bg-indigo-200"
          style={{animationDelay: "-6s"}}
        />
      </div>
      <Container className="grid gap-12 pt-12 pb-24 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pb-28">
        <div className="flex flex-col items-start gap-6">
          <div className="bl-enter">
            <Eyebrow>Get in touch</Eyebrow>
          </div>
          <h1
            className="bl-enter text-ink text-[2.5rem] leading-[1.07] font-extrabold tracking-[-0.035em] sm:text-[3.5rem]"
            style={{animationDelay: "80ms"}}
          >
            Let us plan your <Grad>growth</Grad>
          </h1>
          <p
            className="bl-enter text-body max-w-md text-lg leading-[1.7]"
            style={{animationDelay: "140ms"}}
          >
            Tell us where you are and where you want to go. We will come back within one business
            day with a clear, no-pressure plan.
          </p>
          <ul className="bl-enter flex w-full flex-col gap-3" style={{animationDelay: "200ms"}}>
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700">
                    <c.icon height={18} width={18} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-ink font-bold">{c.title}</span>
                    <span className="text-sm text-muted">{c.body}</span>
                  </span>
                </>
              );

              return (
                <li key={c.title}>
                  {c.href ? (
                    <a
                      className="bl-glass flex items-center gap-4 rounded-2xl px-4 py-3 no-underline transition-transform hover:-translate-y-0.5"
                      data-bl-mail={"mail" in c ? "Website enquiry" : undefined}
                      href={c.href}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="bl-glass flex items-center gap-4 rounded-2xl px-4 py-3">
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div
            className="bl-enter relative mt-2 hidden w-full max-w-[300px] lg:block"
            style={{animationDelay: "260ms"}}
          >
            <Photo
              alt="Smiling team member on a support call"
              className="w-full drop-shadow-[0_24px_40px_rgb(83_49_201/0.18)]"
              slot="pg-contact"
            />
          </div>
        </div>

        <div className="bl-enter lg:pt-4" style={{animationDelay: "160ms"}}>
          <Card className="rounded-[32px] border border-border bg-white p-6 shadow-[0_30px_80px_rgb(83_49_201/0.12)] sm:p-9">
            <Card.Header className="mb-6 gap-1 p-0">
              <Card.Title className="text-ink text-2xl font-extrabold">
                Send us a message
              </Card.Title>
              <Card.Description className="text-muted">
                A real strategist reads every message.
              </Card.Description>
            </Card.Header>
            <LeadForm kind="contact" />
          </Card>
        </div>
      </Container>
    </section>

    <Section>
      <Heading
        eyebrow="What happens next"
        title={
          <>
            From hello to <Grad>launch</Grad>
          </>
        }
      />
      <Steps
        items={[
          {body: "We read your message and take a look at your business.", title: "We review"},
          {
            body: "A quick call to understand your goals and see if we fit.",
            title: "Discovery call",
          },
          {body: "A clear, no-pressure proposal within one business day.", title: "Your plan"},
        ]}
      />
    </Section>

    <CtaBanner
      lead="Prefer to see where you stand first? Our free audit reviews your website, SEO, social and automation opportunities."
      primary={{href: "/free-audit/", label: "Get free audit"}}
      secondary={{href: "/case-studies/", label: "View our work"}}
      title="Ready to start your growth journey?"
    />
  </>
);

export default Contact;
