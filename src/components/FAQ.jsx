import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    question: "Do you sell second-hand bikes?",
    answer:
      "Yes, RMK Cars & Bikes offers quality pre-owned bikes across popular commuter, cruiser, and scooter segments in Kumbakonam. You can browse available listings on our Bikes page or call us directly for current showroom stock.",
  },
  {
    question: "Do you sell second-hand cars?",
    answer:
      "Yes, we deal in pre-owned hatchbacks, sedans, and SUVs. Each listed car includes key details such as manufacturing year, kilometers driven, fuel type, and ownership status.",
  },
  {
    question: "Can I negotiate the vehicle price?",
    answer:
      "Yes. All our listed vehicles carry our Price Negotiable – Best Deals Available! assurance. Contact us directly by phone or visit us in Kumbakonam to discuss the best deal for your chosen vehicle.",
  },
  {
    question: "Do you provide vehicle finance assistance?",
    answer:
      "Yes, we assist customers with pre-owned vehicle finance options and documentation guidance to help make your bike or car purchase smooth and convenient.",
  },
  {
    question: "Do you provide RTO-related services?",
    answer:
      "Yes, RMK Cars & Bikes provides assistance with RTO-related paperwork such as ownership transfer and related documentation support.",
  },
  {
    question: "How can I enquire about a vehicle?",
    answer:
      "You can click the Enquiry Now or Call Now button on any vehicle card or details page to call us directly, reach out via WhatsApp, or submit an enquiry on our Contact Us page.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
            Frequently Asked Questions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
            Common Questions Answered
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Everything you need to know about buying, selling, financing, and RTO services at RMK
            Cars &amp; Bikes.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? "border-[#0969F5]/40 bg-[#F4F8FF]/60"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#00132D]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0969F5] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
