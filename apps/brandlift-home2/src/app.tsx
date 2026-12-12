import {Cta, Faq, Footer} from "./sections/closing";
import {Hero, TrustedBy} from "./sections/hero";
import {Navbar} from "./sections/navbar";
import {Process, Stats, Testimonials} from "./sections/proof";
import {Services} from "./sections/services";

export const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <TrustedBy />
      <Services />
      <Process />
      <Stats />
      <Testimonials />
      <Faq />
      <Cta />
    </main>
    <Footer />
  </>
);
