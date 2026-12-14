import {Cta, Faq} from "../sections/closing";
import {Difference} from "../sections/difference";
import {Hero, TrustedBy} from "../sections/hero";
import {Industries} from "../sections/industries";
import {Process, Stats, Testimonials} from "../sections/proof";
import {Services} from "../sections/services";

const Home = () => (
  <>
    <Hero />
    <TrustedBy />
    <Services />
    <Difference />
    <Process />
    <Industries />
    <Stats />
    <Testimonials />
    <Faq />
    <Cta />
  </>
);

export default Home;
