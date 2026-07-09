import { motion } from "framer-motion";

export default function About() {
  const statsList = [
    { value: "10+", label: "Years Experience", description: "Serving Delhi NCR with honesty" },
    { value: "12K+", label: "Happy Customers", description: "Residential & commercial clients" },
    { value: "150+", label: "Daily Pickups", description: "Efficient and prompt logistics" },
    { value: "24×7", label: "Customer Support", description: "Always ready to assist you" },
  ];

  return (
    <motion.section
      id="about"
      className="py-24 bg-white relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-0 w-82 h-82 bg-green-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Image container with premium frame */}
        <div className="relative group">
          {/* Decorative back plate */}
          <div className="absolute -inset-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-[2rem] blur-2xl group-hover:scale-105 transition-transform duration-500" />
          
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&auto=format&fit=crop&q=80"
            alt="Scrap Traders MS - Professional Sorting & Recycling Centre"
            loading="lazy"
            className="rounded-[2rem] shadow-xl w-full h-[450px] object-cover ring-1 ring-gray-100 relative z-10"
          />

          {/* Mini overlay badge */}
          <div className="absolute -bottom-6 -right-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl shadow-xl px-6 py-4 z-20 hover:scale-105 transition-transform duration-300">
            <p className="text-sm font-bold tracking-wider uppercase">Go Green</p>
            <p className="text-xs text-green-100 mt-0.5">100% Eco Friendly Recycling</p>
          </div>
        </div>

        {/* Right Side: Text & Stats Grid */}
        <div>
          <span className="section-badge mb-4">About Us</span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-2">
            Delhi NCR's Leading <span className="text-gradient">Scrap & Recycling</span> Partner
          </h2>

          <p className="mt-6 text-gray-500 text-base leading-relaxed">
            Scrap Traders MS is a certified and professional scrap management service. We cater to residences, commercial offices, IT hubs, and industrial zones across all sectors of Delhi NCR.
          </p>

          <p className="mt-4 text-gray-500 text-base leading-relaxed">
            We are dedicated to creating a greener tomorrow. Our process is designed to convert waste into valuable raw material resources, providing complete transparency through licensed digital weighing scales.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 mt-10">
            {statsList.map((stat, idx) => (
              <div
                key={idx}
                className="bg-gray-50/50 rounded-2xl p-5 border border-gray-100 hover:border-green-100 transition-colors"
              >
                <h3 className="text-3xl font-extrabold text-green-600">
                  {stat.value}
                </h3>
                <p className="font-bold text-gray-900 text-sm mt-1">{stat.label}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.section>
  );
}