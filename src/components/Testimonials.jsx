import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      role: "Homeowner, Dwarka",
      text: "Very professional service. The team came with their own bags, measured everything on a digital scale in front of me, and transferred the money immediately via UPI. Highly recommended!",
      rating: 5,
      initials: "RS",
      color: "bg-green-100 text-green-700",
    },
    {
      name: "Amit Verma",
      role: "Office Manager, Noida",
      text: "Best scrap dealer in Delhi NCR. We had a huge load of office e-waste (monitors, UPS, old CPUs). They handled the logistics seamlessly, provided a proper weight slip, and gave a great price.",
      rating: 5,
      initials: "AV",
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      name: "Neha Gupta",
      role: "Resident, GK-II",
      text: "Excellent experience. Courteous staff, honest weights, and instant payment. They cleared out a huge pile of old newspapers, AC compressors, and metals in less than an hour. Free pickup is a huge plus!",
      rating: 5,
      initials: "NG",
      color: "bg-teal-100 text-teal-700",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-green-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="section-badge mb-4">Customer Reviews</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2">
            Loved by <span className="text-gradient">12,000+ Customers</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Read what our clients say about our transparent weighing, competitive prices, and reliable doorstep service.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl border border-gray-100 hover:border-green-100 transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Huge quote mark background decoration */}
              <span className="absolute top-6 right-8 text-8xl font-serif text-gray-100 group-hover:text-green-50/70 transition-colors pointer-events-none select-none z-0">
                “
              </span>

              <div className="relative z-10">
                {/* Stars */}
                <div className="flex text-yellow-500 mb-6 gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" className="stroke-none" />
                  ))}
                </div>

                <p className="text-gray-600 italic text-sm leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>

              {/* User profile section */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-50 relative z-10">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-sm ${review.color} shadow-sm shrink-0`}>
                  {review.initials}
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 leading-tight">
                    {review.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}