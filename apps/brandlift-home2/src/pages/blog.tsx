import {CtaBanner, Section} from "../kit";
import {Container, Eyebrow} from "../ui";
import {WpSlot} from "../wp";

/** Blog index and archives: WordPress fills the heading, lead, cards and pagination. */
const Blog = () => (
  <>
    <section className="relative isolate overflow-hidden bg-[#F8FAFC]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bl-grid-bg absolute inset-0" />
        <div className="bl-orb top-[-30%] left-[-6%] size-[420px] bg-violet-300" />
        <div
          className="bl-orb top-[0%] right-[-10%] size-[440px] bg-indigo-200"
          style={{animationDelay: "-6s"}}
        />
      </div>
      <Container className="flex flex-col items-center gap-5 pt-16 pb-16 text-center sm:pt-20">
        <div className="bl-enter">
          <Eyebrow>Insights and playbooks</Eyebrow>
        </div>
        <WpSlot
          as="h1"
          className="bl-enter text-ink max-w-3xl text-[2.4rem] leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-[3.5rem]"
          name="blog-title"
        />
        <WpSlot
          as="p"
          className="bl-enter text-body max-w-xl text-lg leading-relaxed"
          name="blog-lead"
        />
        <WpSlot
          as="div"
          className="bl-enter mt-2 flex flex-wrap justify-center gap-2"
          name="blog-cats"
        />
      </Container>
    </section>

    <Section className="pt-14 sm:pt-16">
      <WpSlot className="bl-post-grid" name="blog-posts" />
      <WpSlot
        className="bl-pagination mt-12 flex flex-wrap justify-center gap-2 empty:hidden"
        name="blog-pagination"
      />
    </Section>

    <CtaBanner
      lead="Want these playbooks applied to your business? Get a free audit of your website, SEO, social and automations."
      title="Turn insights into results"
    />
  </>
);

export default Blog;
