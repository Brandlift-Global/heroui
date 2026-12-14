import {legal} from "../legal";
import {LegalPage} from "../legal-page";

const Terms = () => (
  <LegalPage
    doc={legal.terms}
    lead="The terms that apply when you use brandliftglobal.com or engage BrandLift Global for services."
    title="Terms of service"
  />
);

export default Terms;
