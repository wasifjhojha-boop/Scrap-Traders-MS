import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    scrapType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: "", phone: "", scrapType: "", message: "" });
    }, 800);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-green-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="section-badge mb-4">Get In Touch</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2">
            Schedule a <span className="text-gradient">Free Doorstep Pickup</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Submit the form below, or reach out directly via call/WhatsApp to arrange a pickup window.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-green-100 shadow-sm transition-all flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-700 shrink-0 group-hover:scale-110 transition-transform">
                <Phone size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Call Anytime</h3>
                <a href="tel:7290075681" className="text-xl font-extrabold text-green-700 hover:text-green-800 transition-colors">
                  +91 7290075681
                </a>
                <p className="text-xs text-gray-500 mt-1">Available 24x7 for Delhi NCR</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-green-100 shadow-sm transition-all flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Email Support</h3>
                <a href="mailto:scraptradersms@gmail.com" className="text-lg font-bold text-gray-700 hover:text-green-700 transition-colors">
                  scraptradersms@gmail.com
                </a>
                <p className="text-xs text-gray-500 mt-1">Send specifications/inventory lists</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-green-100 shadow-sm transition-all flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-700 shrink-0 group-hover:scale-110 transition-transform">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Coverage Area</h3>
                <p className="text-lg font-bold text-gray-700 leading-snug">
                  Delhi NCR, India
                </p>
                <p className="text-xs text-gray-500 mt-1">Delhi, Noida, Gurgaon, Ghaziabad, Faridabad</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Interactive Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-gray-50 rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm relative overflow-hidden"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-16 flex flex-col items-center justify-center"
              >
                <CheckCircle size={60} className="text-green-600 mb-4 animate-float" />
                <h3 className="text-2xl font-black text-gray-900">Request Received!</h3>
                <p className="text-gray-500 mt-2 max-w-sm">
                  Our team will contact you back on your phone number within 15 minutes to finalize your schedule.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-2xl transition"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-white rounded-2xl border border-gray-200 px-5 py-3.5 text-gray-900 font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., +91 9999999999"
                      className="w-full bg-white rounded-2xl border border-gray-200 px-5 py-3.5 text-gray-900 font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="scrapType" className="block text-sm font-bold text-gray-700 mb-2">
                    Scrap Category / Items
                  </label>
                  <select
                    name="scrapType"
                    id="scrapType"
                    required
                    value={formData.scrapType}
                    onChange={handleChange}
                    className="w-full bg-white rounded-2xl border border-gray-200 px-5 py-3.5 text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select category</option>
                    <option value="Iron & Steel">Iron / Steel / Heavy Metal</option>
                    <option value="Copper & Brass">Copper / Brass / Aluminium</option>
                    <option value="E-Waste">Electronics / E-Waste</option>
                    <option value="AC & Appliances">AC / Fridge / Home Appliances</option>
                    <option value="Plastic & Paper">Plastic / Books / Newspaper</option>
                    <option value="Other">Multiple / Other Scrap</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                    Pickup Details or Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe scrap item details, approximate weights or location specifications..."
                    className="w-full bg-white rounded-2xl border border-gray-200 px-5 py-3.5 text-gray-900 font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Book Doorstep Pickup
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}