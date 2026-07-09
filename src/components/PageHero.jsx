import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function PageHero({ title, description, activePage }) {
  return (
    <section className="relative bg-gradient-to-br from-green-950 via-green-900 to-emerald-950 text-white py-20 lg:py-24 overflow-hidden mt-1">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(22,163,74,0.12),rgba(255,255,255,0))]" />
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center lg:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl lg:text-5xl font-black tracking-tight">
            {title}
          </h1>
          <p className="mt-4 text-green-100/70 text-base lg:text-lg max-w-lg leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* Breadcrumb Navigation */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center lg:justify-end gap-2 text-sm font-medium"
        >
          <Link to="/" className="text-green-400 hover:text-green-300 transition-colors">
            Home
          </Link>
          <span className="text-white/30">/</span>
          <span className="text-white/80">{activePage}</span>
        </motion.div>
      </div>
    </section>
  );
}
