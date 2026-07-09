import { PhoneCall, Truck, Wallet } from "lucide-react";
import { motion } from "framer-motion";

export default function Process() {
  const steps = [
    {
      step: "01",
      icon: <PhoneCall size={32} className="text-green-600 group-hover:rotate-12 transition-transform duration-300" />,
      title: "Schedule Request",
      desc: "Call or WhatsApp us to get an instant quote and book your pickup time slot.",
      color: "from-green-500/10 to-emerald-500/10",
    },
    {
      step: "02",
      icon: <Truck size={32} className="text-green-600 group-hover:translate-x-2 transition-transform duration-300" />,
      title: "Free Doorstep Pickup",
      desc: "Our pickup truck arrives at your doorstep with certified digital scales.",
      color: "from-emerald-500/10 to-teal-500/10",
    },
    {
      step: "03",
      icon: <Wallet size={32} className="text-green-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "We Weigh & Pay",
      desc: "We weigh your scrap accurately in front of you and pay instantly via Cash, UPI, or Bank Transfer.",
      color: "from-teal-500/10 to-cyan-500/10",
    },
  ];

  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative grids/shapes */}
      <div className="absolute top-10 left-10 w-60 h-60 bg-green-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="section-badge mb-4">Simple Workflow</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Selling your scrap is simple, fast, and completely hassle-free. Get paid in three easy steps.
          </p>
        </div>

        <div className="relative grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-[52px] left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-gray-200 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative bg-white rounded-3xl p-8 shadow-md hover:shadow-xl border border-gray-100 hover:border-green-100 transition-all duration-300 group text-center z-10 flex flex-col items-center"
            >
              {/* Step number badge */}
              <span className="absolute top-4 right-6 text-xs font-black text-green-600/30 group-hover:text-green-600/60 transition-colors uppercase tracking-widest font-mono">
                Step {step.step}
              </span>

              {/* Icon container */}
              <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-8 shadow-inner`}>
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors mb-4">
                {step.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}