import { ShieldCheck, Clock3, Truck, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck size={28} className="text-green-600" />,
      title: "100% Trusted Buyer",
      desc: "Honest digital scales and upfront quotes mean you get exactly what your scrap is worth.",
      bgColor: "bg-green-50",
    },
    {
      icon: <Clock3 size={28} className="text-green-600" />,
      title: "Same Day Pickups",
      desc: "Fast, reliable collection times. Once booked, we show up within hours, not days.",
      bgColor: "bg-emerald-50",
    },
    {
      icon: <Truck size={28} className="text-green-600" />,
      title: "Zero Pickup Charges",
      desc: "We do not charge a single rupee for pickup, labor, or transportation.",
      bgColor: "bg-teal-50",
    },
    {
      icon: <BadgeCheck size={28} className="text-green-600" />,
      title: "Best Price Guaranteed",
      desc: "We track live scrap metal and recycling markets to deliver top rates daily.",
      bgColor: "bg-cyan-50",
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-green-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <span className="section-badge mb-4">Why Choose Us</span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-2 leading-tight">
              NCR's Most <span className="text-gradient">Trusted & Honest</span> Scrap Partner
            </h2>
            <p className="text-gray-500 mt-6 text-lg leading-relaxed">
              We understand that selling scrap can sometimes be inconvenient and full of pricing uncertainty. Scrap Traders MS changes that with absolute transparency and professional service.
            </p>
            
            <div className="mt-8 p-6 bg-white rounded-3xl border border-gray-100 shadow-md flex items-start gap-4">
              <span className="text-3xl">🛡️</span>
              <div>
                <h4 className="font-bold text-gray-900">Verified & Licensed</h4>
                <p className="text-sm text-gray-500 mt-1">We operate with proper municipal registration and eco-friendly green recycling standards.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Features Column */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl border border-gray-100/50 hover:border-green-100 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-2xl ${item.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}