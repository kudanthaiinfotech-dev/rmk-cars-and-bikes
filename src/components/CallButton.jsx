import { Phone } from "lucide-react";
import { getPhoneHref } from "../utils/config";

const CallButton = ({
  label = "Call Now",
  variant = "primary",
  className = "",
  disabled = false,
  size = "md",
}) => {
  const sizeClasses = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base",
  };

  const variantClasses = {
    primary:
      "bg-[#0969F5] text-white hover:bg-[#0755C9] shadow-sm hover:shadow-md",
    white:
      "bg-white text-[#00132D] hover:bg-[#E8F1FF] shadow-sm",
    outline:
      "border border-[#0969F5] text-[#0969F5] bg-white hover:bg-[#E8F1FF]",
    dark:
      "bg-[#00132D] text-white hover:bg-[#071D40] shadow-sm",
  };

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold bg-slate-200 text-slate-500 cursor-not-allowed ${sizeClasses[size]} ${className}`}
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <a
      href={getPhoneHref()}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      <Phone className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
};

export default CallButton;
