import {
  FaRecycle,
  FaTrashAlt,
  FaLaptop,
  FaTruck,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      icon: <FaRecycle size={32} className="text-green-600 group-hover:rotate-45 transition-transform duration-500" />,
      title: "Metal Scrap Buying",
      desc: "Get premium pricing for bulk iron, copper, brass, aluminium, and lead from residences, offices, or construction sites.",
      color: "from-green-500/10 to-emerald-500/10",
    },
    {
      icon: <FaTrashAlt size={32} className="text-green-600 group-hover:-translate-y-1 transition-transform duration-300" />,
      title: "Plastic & Paper Recycling",
      desc: "Eco-friendly disposal and recycling of bulk plastic drums, bottles, packaging material, old newspapers, and books.",
      color: "from-emerald-500/10 to-teal-500/10",
    },
    {
      icon: <FaLaptop size={32} className="text-green-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "E-Waste Disposal",
      desc: "Secure and certified electronic waste disposal including old computers, laptops, monitors, UPS, and office IT systems.",
      color: "from-teal-500/10 to-cyan-500/10",
    },
    {
      icon: <FaTruck size={32} className="text-green-600 group-hover:translate-x-2 transition-transform duration-300" />,
      title: "Free Doorstep Pickup",
      desc: "Completely free scheduling and pickup right from your home or commercial space across all regions of Delhi NCR.",
      color: "from-green-600/10 to-green-500/10",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-green-50/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-emerald-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="section-badge mb-4">Our Services</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2">
            Professional <span className="text-gradient">Scrap Solutions</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            We simplify recycling. We provide top rates, accurate electronic measurements, and immediate digital payments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-3xl p-8 shadow-md hover:shadow-xl border border-gray-100 hover:border-green-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-8 group-hover:scale-105 transition-transform`}>
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-50/50">
                <a
                  href="tel:7290075681"
                  className="text-xs text-green-700 font-extrabold uppercase tracking-wider group-hover:text-green-600 transition-colors flex items-center gap-1"
                >
                  Schedule Now &rarr;
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}