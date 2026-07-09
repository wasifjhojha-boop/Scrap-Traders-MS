import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-28 bg-gradient-to-br from-green-950 via-green-900 to-emerald-950 text-white relative overflow-hidden">
      {/* Decorative background grid and glowing circles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(22,163,74,0.15),rgba(255,255,255,0))]" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto text-center px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-white/10 text-white font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 border border-white/10 backdrop-blur-md">
            Schedule a Free Consultation
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            Ready to Clean Your Space <br />
            <span className="text-green-400">And Get Paid?</span>
          </h2>

          <p className="mt-6 text-lg sm:text-xl text-green-100/80 max-w-2xl mx-auto leading-relaxed">
            Book a free scrap pickup anywhere in Delhi NCR. Get accurate digital weighing and top market prices paid instantly.
          </p>

          <div className="flex justify-center gap-5 mt-10 flex-wrap">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="tel:7290075681"
              className="bg-white text-green-900 px-8 py-4 rounded-2xl font-extrabold flex items-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <FaPhoneAlt className="animate-float" />
              Call 7290075681
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/917290075681"
              target="_blank"
              rel="noreferrer"
              className="border-2 border-white/80 hover:bg-white hover:text-green-900 px-8 py-4 rounded-2xl font-extrabold flex items-center gap-3 transition-all duration-300 hover:border-white shadow-md hover:shadow-lg"
            >
              <FaWhatsapp size={20} />
              Chat on WhatsApp
            </motion.a>
          </div>

          <p className="mt-8 text-xs text-green-200/50 font-medium tracking-wide uppercase">
            ⚡ Response within 10 minutes • Same day pickup available
          </p>
        </motion.div>
      </div>
    </section>
  );
}