import rmkLogo from "../assets/logo/RMK.png";

const Logo = ({ variant = "light", size = "md", showText = true, className = "" }) => {
  const isDarkBg = variant === "dark";
  const primaryText = isDarkBg ? "text-white" : "text-[#00132D]";
  const subText = isDarkBg ? "text-[#A7C8FF]" : "text-[#0969F5]";

  const sizeClasses = {
    sm: "w-10 h-10 rounded-lg",
    md: "w-11 h-11 sm:w-12 sm:h-12 rounded-xl",
    lg: "w-16 h-16 rounded-2xl",
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={rmkLogo}
        alt="RMK Cars & Bikes Logo"
        className={`${sizeClasses[size] || sizeClasses.md} object-cover shrink-0 ring-1 ring-[#0969F5]/35 shadow-xs`}
      />

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-lg sm:text-xl font-extrabold tracking-tight ${primaryText}`}
          >
            RMK <span className="text-[#0969F5]">CARS &amp; BIKES</span>
          </span>
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] mt-1 ${subText}`}
          >
            Kumbakonam Consultancy
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
