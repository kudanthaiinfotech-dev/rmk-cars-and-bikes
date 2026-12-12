
const ServiceCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="group bg-white rounded-xl border border-slate-200/90 p-6 shadow-xs hover:shadow-md hover:border-[#0969F5]/40 transition-all duration-200 flex flex-col">
      <div className="w-12 h-12 rounded-xl bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mb-4 group-hover:bg-[#0969F5] group-hover:text-white transition-colors duration-200">
        {Icon && <Icon className="w-6 h-6" />}
      </div>
      <h3 className="font-display text-lg font-bold text-[#00132D] mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;
