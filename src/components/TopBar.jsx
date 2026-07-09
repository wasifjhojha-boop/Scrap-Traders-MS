import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function TopBar() {
  return (
    <motion.div
      initial={{ y: -40 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 text-white py-2.5 px-6 relative overflow-hidden"
    >
      {/* Shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer pointer-events-none" />

      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm relative z-10">
        <p className="flex items-center gap-2 font-medium">
          <span className="inline-block animate-pulse">♻️</span>
          Free Pickup Across Delhi NCR
        </p>

        <div className="hidden sm:flex items-center gap-6">
          <a
            href="tel:7290075681"
            className="flex items-center gap-2 hover:text-green-200 transition-colors duration-200"
            aria-label="Call us at 7290075681"
          >
            <FaPhoneAlt size={12} />
            <span className="font-semibold">7290075681</span>
          </a>

          <a
            href="https://wa.me/917290075681"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-green-200 transition-colors duration-200"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp size={14} />
            <span className="font-semibold">WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}