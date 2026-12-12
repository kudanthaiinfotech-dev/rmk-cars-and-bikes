import { MessageSquareQuote } from "lucide-react";

const placeholderReviews = [
  {
    id: 1,
    customerName: "Customer Review Placeholder",
    vehicleType: "Pre-Owned Bike Purchase",
    feedback:
      "Verified customer feedback will be published here once provided by RMK Cars & Bikes.",
  },
  {
    id: 2,
    customerName: "Customer Review Placeholder",
    vehicleType: "Pre-Owned Car Purchase",
    feedback:
      "Verified customer feedback will be published here once provided by RMK Cars & Bikes.",
  },
  {
    id: 3,
    customerName: "Customer Review Placeholder",
    vehicleType: "Finance & RTO Assistance",
    feedback:
      "Verified customer feedback will be published here once provided by RMK Cars & Bikes.",
  },
];

const Testimonial = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F4F8FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
            Customer Feedback
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
            Customer Testimonials
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Genuine customer reviews from Kumbakonam buyers and sellers will be featured here as
            they are shared with our consultancy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {placeholderReviews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200/90 p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mb-4">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{item.feedback}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <p className="font-display font-bold text-sm text-[#00132D]">
                  {item.customerName}
                </p>
                <p className="text-xs text-[#0969F5] font-medium mt-0.5">
                  {item.vehicleType}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
