import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-green-950 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Subtle green ambient light from bottom corner */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10">
        {/* Company Branding Column */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-black text-base shadow-md">
              S
            </div>
            <span className="text-2xl font-black tracking-tight text-white">
              Scrap Traders <span className="text-green-500">MS</span>
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            The most reliable and licensed scrap buying & recycling service across Delhi NCR. Honest weights, instant digital payments, and free doorstep pick-ups.
          </p>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-lg font-bold mb-6 border-l-4 border-green-500 pl-3">
            Quick Links
          </h3>
          <ul className="space-y-3">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About Us" },
              { to: "/services", label: "Our Services" },
              { to: "/contact", label: "Contact Us" },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200 flex items-center gap-1 group"
                >
                  <span className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    &rarr;
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h3 className="text-lg font-bold mb-6 border-l-4 border-green-500 pl-3">
            Get In Touch
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <FaPhone className="text-green-500 mt-1 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Call 24/7</p>
                <a href="tel:7290075681" className="text-sm text-gray-300 hover:text-white font-bold transition-colors">
                  +91 7290075681
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FaEnvelope className="text-green-500 mt-1 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Email Address</p>
                <a href="mailto:scraptradersms@gmail.com" className="text-sm text-gray-300 hover:text-white font-bold transition-colors">
                  scraptradersms@gmail.com
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-green-500 mt-1 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Operational Region</p>
                <span className="text-sm text-gray-300">
                  Delhi NCR, India
                </span>
              </div>
            </li>
          </ul>
        </div>

        {/* Social Connection Column */}
        <div>
          <h3 className="text-lg font-bold mb-6 border-l-4 border-green-500 pl-3">
            Follow Us
          </h3>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            Follow us on social media for daily price updates, recycling facts, and environment-friendly guidelines.
          </p>
          <div className="flex gap-4">
            {[
              { icon: <FaFacebook size={18} />, href: "#" },
              { icon: <FaInstagram size={18} />, href: "#" },
              { icon: <FaTwitter size={18} />, href: "#" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-green-600 hover:text-white transition-all duration-300 flex items-center justify-center text-gray-400"
                aria-label="Connect with us"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-gray-800/80 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2026 Scrap Traders MS. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}