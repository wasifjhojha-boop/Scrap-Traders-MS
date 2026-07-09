import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "What types of scrap materials do you buy?",
      answer:
        "We buy a comprehensive list of recyclables: ferrous and non-ferrous metals (iron, copper, brass, aluminium, steel), electronics & IT systems (computers, monitors, batteries, UPS), cooling appliances (AC units, refrigerators, deep freezers), bulk commercial plastic crates, and standard paper/newspapers.",
    },
    {
      question: "Is doorstep scrap pickup really free?",
      answer:
        "Yes, absolutely. We provide 100% free doorstep pickup across all locations in Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, and Faridabad. There are no convenience, handling, or labor charges.",
    },
    {
      question: "How is the final scrap price determined?",
      answer:
        "Prices are calculated based on the scrap category, exact weight (measured using certified digital scales), and the daily recycling market index. You can get an instant estimate over WhatsApp or Call before scheduling.",
    },
    {
      question: "What payment methods do you support?",
      answer:
        "We prioritize your convenience. Immediately after the scrap is weighed in front of you, you can receive payment via Cash, UPI (GPay, PhonePe, Paytm), or direct Bank Transfer.",
    },
    {
      question: "Do you handle industrial or corporate scrap collection?",
      answer:
        "Yes, we specialize in corporate office relocations, factory dismantling, industrial machinery scrap collection, and IT asset disposal. We provide the logistics, manpower, and proper digital weight slips.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-green-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-badge mb-4">FAQ</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2">
            Have <span className="text-gradient">Questions?</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Everything you need to know about our recycling workflow, pricing models, and pickup logistics.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-3xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-gradient-to-br from-green-50/40 to-white border-green-200/80 shadow-md"
                    : "bg-white border-gray-100 hover:border-green-100 shadow-sm"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 lg:p-7 text-left font-bold text-lg text-gray-900 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`text-green-600 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    size={22}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 lg:px-7 lg:pb-7 text-gray-500 leading-relaxed text-sm border-t border-green-50/50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}