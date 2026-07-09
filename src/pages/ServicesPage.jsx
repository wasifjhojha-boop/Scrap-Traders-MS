import PageHero from "../components/PageHero";
import Services from "../components/Services";
import Categories from "../components/Categories";
import Process from "../components/Process";
import CTA from "../components/CTA";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Scrap Buying Services"
        description="We buy iron, copper, aluminium, e-waste, appliances, and plastic scrap. Schedule a free home or commercial pickup in Delhi NCR."
        activePage="Services"
      />
      <Services />
      <Categories />
      <Process />
      <CTA />
    </>
  );
}
