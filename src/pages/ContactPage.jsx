import PageHero from "../components/PageHero";
import Contact from "../components/Contact";
import Map from "../components/Map";
import FAQ from "../components/FAQ";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Scrap Traders MS"
        description="Book your scrap pickup. Reach us via phone call, WhatsApp, or by filling out the online form."
        activePage="Contact"
      />
      <Contact />
      <Map />
      <FAQ />
    </>
  );
}
