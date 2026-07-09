import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Categories from "../components/Categories";
import WhyChooseUs from "../components/WhyChooseUs";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Categories />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
