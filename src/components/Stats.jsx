import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { number: 12000, suffix: "+", display: "12K+", title: "Happy Customers", icon: "😊" },
  { number: 150, suffix: "+", title: "Daily Pickups", icon: "📦" },
  { number: 24, suffix: "×7", title: "Support", icon: "🕐" },
  { number: 10, suffix: "+", title: "Years Experience", icon: "🏅" },
];

function StatCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group glass-card bg-white/80 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white/60"
    >
      <div className="text-3xl mb-3">{item.icon}</div>

      <span className="block text-5xl font-extrabold text-gradient">
        {isInView ? (
          (() => {
            const CountUpComponent = CountUp.default || CountUp;
            return <CountUpComponent
              start={0}
              end={item.number}
              duration={2.5}
              separator=","
              suffix={item.suffix}
            />;
          })()
        ) : (
          "0"
        )}
      </span>

      <p className="mt-3 text-gray-600 font-medium">{item.title}</p>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <StatCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}