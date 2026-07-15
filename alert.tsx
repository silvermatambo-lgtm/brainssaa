import { FaWhatsapp } from "react-icons/fa";

export const WhatsAppButton = () => {
  const handleClick = () => {
    window.open("https://wa.me/27836164934", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center animate-fade-in group"
      aria-label="Contact us on WhatsApp"
    >
      <FaWhatsapp className="h-7 w-7 text-white animate-pulse group-hover:animate-none" />
      <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </button>
  );
};
