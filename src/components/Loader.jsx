export default function Loader() {
  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[9999]">
      <div className="relative flex items-center justify-center">
        {/* Outer Ring */}
        <div className="w-20 h-20 border-4 border-green-100 rounded-full"></div>
        {/* Spinning Ring */}
        <div className="absolute w-20 h-20 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        {/* Inner static branding */}
        <div className="absolute w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-black text-sm shadow-md animate-pulse">
          S
        </div>
      </div>
      <p className="mt-6 text-sm font-extrabold text-gray-900 tracking-widest uppercase animate-pulse">
        Scrap Traders <span className="text-green-600">MS</span>
      </p>
      <p className="mt-1 text-xs text-gray-400 font-medium">
        Loading clean solutions...
      </p>
    </div>
  );
}