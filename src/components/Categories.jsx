import { motion } from "framer-motion";
import ironScrapImg from "../assets/images/categories/iron-scrap.png";
import copperScrapImg from "../assets/images/categories/copper-scrap.png";
import aluminiumScrapImg from "../assets/images/categories/aluminium-scrap.png";
import ewasteImg from "../assets/images/categories/ewaste.png";
import acFridgeImg from "../assets/images/categories/ac-fridge.png";
import plasticScrapImg from "../assets/images/categories/plastic-scrap.png";

export default function Categories() {
  const items = [
    {
      name: "Iron Scrap",
      image: ironScrapImg,
      description: "Heavy structural iron, cast iron, steel pipes, sheet metal, and industrial beams.",
    },
    {
      name: "Copper Scrap",
      image: copperScrapImg,
      description: "Electrical wiring, copper tubes, pipes, windings, and heavy copper plates.",
    },
    {
      name: "Aluminium Scrap",
      image: aluminiumScrapImg,
      description: "Aluminium sections, wire, sheets, beverage cans, and alloy castings.",
    },
    {
      name: "E-Waste",
      image: ewasteImg,
      description: "Computers, servers, laptops, motherboards, circuit boards, and office IT waste.",
    },
    {
      name: "AC & Fridge",
      image: acFridgeImg,
      description: "Air conditioners, cooling units, refrigerators, compressers, and HVAC equipment.",
    },
    {
      name: "Plastic Scrap",
      image: plasticScrapImg,
      description: "HDPE/PET bottles, industrial drums, plastic crates, and packaging materials.",
    },
  ];

  return (
    <section id="categories" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-badge mb-4">Pricing & Items</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2">
            What We <span className="text-gradient">Buy & Recycle</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            We purchase a wide range of materials at highly competitive daily market prices with transparent digital weighing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100/80 group flex flex-col h-full"
            >
              <div className="relative overflow-hidden h-60">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent z-10 opacity-70 group-hover:opacity-80 transition-opacity" />
                <img
                  src={item.image}
                  alt={`Recyclable ${item.name} collected by Scrap Traders MS`}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute bottom-4 left-6 z-20 text-white font-extrabold text-2xl">
                  {item.name}
                </span>
              </div>

              <div className="p-6 flex flex-col justify-between flex-grow">
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <span className="text-xs text-green-600 font-semibold uppercase tracking-wider bg-green-50 px-3 py-1 rounded-full">
                    Best Rate
                  </span>
                  <a
                    href="https://wa.me/917290075681?text=Hi,%20I%20want%20to%20sell%20my%20"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-green-700 hover:text-green-800 font-bold flex items-center gap-1 transition-colors"
                  >
                    Get Quote &rarr;
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}