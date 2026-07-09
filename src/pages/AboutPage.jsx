import PageHero from "../components/PageHero";
import About from "../components/About";
import WhyChooseUs from "../components/WhyChooseUs";
import Stats from "../components/Stats";
import CTA from "../components/CTA";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Scrap Traders MS"
        description="Delhi NCR's certified scrap buyer and eco-friendly recycling partner. Providing door-to-door transparent collection services."
        activePage="About"
      />
      <About />
      <WhyChooseUs />
      <Stats />
      <CTA />
    </>
  );
}
