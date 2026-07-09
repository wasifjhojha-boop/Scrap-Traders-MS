import { FaPhoneAlt } from "react-icons/fa";

export default function CallButton() {
  return (
    <a
      href="tel:7290075681"
      className="hidden md:flex fixed bottom-24 right-6 bg-gradient-to-br from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white p-4.5 rounded-full shadow-2xl z-50 transition-all duration-300 hover:scale-110 items-center justify-center border border-green-500/10"
      aria-label="Call Scrap Traders MS"
    >
      <FaPhoneAlt size={22} className="animate-float" />
    </a>
  );
}