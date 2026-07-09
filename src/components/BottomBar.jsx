import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function BottomBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-green-600/95 backdrop-blur-md text-white flex justify-around items-center border-t border-green-500/30 z-50 md:hidden shadow-[0_-4px_24px_rgba(0,0,0,0.15)]">
      <a
        href="tel:7290075681"
        className="flex-1 py-4 flex items-center justify-center gap-2 border-r border-green-500/20 active:bg-green-700 transition-colors font-bold tracking-wide uppercase text-xs"
        aria-label="Call Scrap Traders MS"
      >
        <FaPhoneAlt size={14} className="animate-pulse" />
        Call Now
      </a>

      <a
        href="https://wa.me/917290075681"
        className="flex-1 py-4 flex items-center justify-center gap-2 active:bg-green-700 transition-colors font-bold tracking-wide uppercase text-xs"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={16} />
        WhatsApp
      </a>
    </div>
  );
}