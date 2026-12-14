import {legal} from "../legal";
import {LegalPage} from "../legal-page";

const Privacy = () => (
  <LegalPage
    doc={legal.privacy}
    lead="How BrandLift Global collects, uses and protects your information when you visit our site or work with us."
    title="Privacy policy"
  />
);

export default Privacy;
