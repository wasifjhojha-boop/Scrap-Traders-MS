import { motion } from "framer-motion";
import heroImage from "../assets/images/hero.jpg";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const badges = [
  { emoji: "✅", text: "Free Pickup" },
  { emoji: "⚖️", text: "Digital Weighing" },
  { emoji: "💰", text: "Best Market Price" },
  { emoji: "🚚", text: "Same-Day Service" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-teal-100/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={itemVariants}
            className="section-badge inline-flex items-center gap-2"
          >
            <span className="animate-pulse">♻️</span>
            Trusted Scrap Buyer in Delhi NCR
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mt-6 tracking-tight"
          >
            Sell Your Scrap at the{" "}
            <span className="text-gradient">Best Price</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-gray-500 text-lg leading-8 max-w-lg"
          >
            We buy Iron, Copper, Aluminium, Brass, E-Waste, AC, Refrigerator,
            Plastic, Paper and every type of recyclable scrap with free doorstep
            pickup.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
            <a
              href="tel:7290075681"
              className="group bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white px-8 py-4 rounded-2xl flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.03]"
            >
              <FaPhoneAlt className="group-hover:rotate-12 transition-transform" />
              Call Now
            </a>

            <a
              href="https://wa.me/917290075681"
              target="_blank"
              rel="noreferrer"
              className="group border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-2xl flex items-center gap-3 font-semibold transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
            >
              <FaWhatsapp size={20} className="group-hover:scale-110 transition-transform" />
              WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 mt-10"
          >
            {badges.map((badge, i) => (
              <motion.span
                key={badge.text}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="glass-card bg-white/80 shadow-md px-4 py-2.5 rounded-full text-sm font-medium text-gray-700 flex items-center gap-2 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default"
              >
                {badge.emoji} {badge.text}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
          className="relative"
        >
          {/* Glow ring behind image */}
          <div className="absolute -inset-4 bg-gradient-to-br from-green-400/20 to-emerald-300/20 rounded-[2rem] blur-2xl pointer-events-none" />

          <img
            src={heroImage}
            alt="Scrap Traders MS — Professional scrap collection service in Delhi NCR"
            className="relative w-full h-[520px] lg:h-[580px] object-cover rounded-3xl shadow-2xl ring-1 ring-green-100"
          />

          {/* Floating stat badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-4 lg:-left-8 glass-card bg-white/90 rounded-2xl shadow-xl px-6 py-4 flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center text-white text-xl">
              🏆
            </div>
            <div>
              <p className="text-2xl font-extrabold text-gray-900">12K+</p>
              <p className="text-xs text-gray-500 font-medium">Happy Customers</p>
            </div>
          </motion.div>

          {/* Floating eco badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -top-4 -right-4 lg:-right-6 glass-card bg-white/90 rounded-2xl shadow-xl px-5 py-3 flex items-center gap-2"
          >
            <span className="text-2xl">♻️</span>
            <div>
              <p className="text-sm font-bold text-gray-900">Eco-Friendly</p>
              <p className="text-xs text-gray-500">Recycling Partner</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}