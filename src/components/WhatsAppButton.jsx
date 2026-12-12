import { MessageCircle } from "lucide-react";
import { getWhatsAppHref } from "../utils/config";

const WhatsAppButton = ({
  label = "WhatsApp Us",
  message = "Hello RMK Cars & Bikes, I would like to enquire about a vehicle.",
  variant = "inline",
  className = "",
  size = "md",
}) => {
  const sizeClasses = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base",
  };

  if (variant === "floating") {
    return (
      <a
        href={getWhatsAppHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white font-semibold text-sm shadow-lg hover:bg-[#20BD5A] hover:scale-105 transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <a
      href={getWhatsAppHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold bg-[#25D366] text-white hover:bg-[#20BD5A] transition-all duration-200 shadow-sm ${sizeClasses[size]} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
};

export default WhatsAppButton;
