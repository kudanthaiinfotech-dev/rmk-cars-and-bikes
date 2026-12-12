import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import SEO from "../components/SEO";
import CallButton from "../components/CallButton";
import WhatsAppButton from "../components/WhatsAppButton";
import { businessInfo, getPhoneHref, getWhatsAppHref } from "../utils/config";

const enquiryTypes = [
  "Bike Enquiry",
  "Car Enquiry",
  "Vehicle Finance",
  "RTO Services",
  "General Enquiry",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    enquiryType: "Bike Enquiry",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    const phoneDigits = formData.phone.replace(/[^0-9]/g, "");
    if (!phoneDigits || phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a brief message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNotice(false);
      return;
    }

    const composedMessage = [
      `Hello ${businessInfo.name},`,
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Enquiry Type: ${formData.enquiryType}`,
      `Message: ${formData.message.trim()}`,
    ].join("\n");

    setSubmittedNotice(true);
    window.open(getWhatsAppHref(composedMessage), "_blank", "noopener,noreferrer");
  };

  const mapEmbedSrc =
    businessInfo.googleMapsEmbedUrl ||
    "https://www.google.com/maps?q=Kumbakonam,Tamil+Nadu,India&output=embed";

  const directionsHref =
    businessInfo.googleMapsUrl ||
    "https://www.google.com/maps/search/?api=1&query=Kumbakonam,Tamil+Nadu,India";

  return (
    <>
      <SEO
        title="Contact Us | RMK Cars & Bikes – Kumbakonam"
        description="Contact RMK Cars & Bikes in Kumbakonam for second-hand bikes, cars, vehicle finance assistance, and RTO services. Call, WhatsApp, or visit us."
      />

      {/* Page Header */}
      <section className="bg-[#00132D] text-white py-14 sm:py-16 border-b border-[#071D40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0969F5]/20 border border-[#0969F5]/40 text-[#A7C8FF] text-xs font-bold uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact Us
          </h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm sm:text-base">
            Have a question about a pre-owned bike or car, finance assistance, or RTO services?
            Reach out to RMK Cars &amp; Bikes directly.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F4F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#00132D]">
                    {businessInfo.name}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Pre-Owned Vehicle Consultancy in Kumbakonam
                  </p>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">Phone Number</p>
                      <a
                        href={getPhoneHref()}
                        className="font-bold text-[#00132D] hover:text-[#0969F5] transition-colors"
                      >
                        {businessInfo.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">Email Address</p>
                      <a
                        href={`mailto:${businessInfo.email}`}
                        className="font-bold text-[#00132D] hover:text-[#0969F5] transition-colors break-all"
                      >
                        {businessInfo.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">Address</p>
                      <p className="font-semibold text-[#00132D]">{businessInfo.address}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">Business Hours</p>
                      <p className="font-semibold text-[#00132D] whitespace-pre-line leading-relaxed">
                        {businessInfo.workingHours}
                      </p>
                    </div>
                  </li>
                </ul>

                {/* Direct Contact Buttons */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                  <CallButton
                    label="Call Now"
                    variant="primary"
                    size="md"
                    className="w-full whitespace-nowrap px-3 sm:px-5"
                  />
                  <WhatsAppButton
                    label="WhatsApp Us"
                    size="md"
                    className="w-full whitespace-nowrap px-3 sm:px-5"
                  />
                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#00132D] text-[#00132D] text-sm font-semibold hover:bg-[#00132D] hover:text-white transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-2xl font-extrabold text-[#00132D] mb-2">
                  Send an Enquiry
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Fill out the form below to send your enquiry directly via WhatsApp.
                </p>

                {submittedNotice && (
                  <div className="mb-6 p-4 rounded-xl bg-[#E8F1FF] border border-[#0969F5]/30 flex items-start gap-3 text-sm text-[#00132D]">
                    <CheckCircle2 className="w-5 h-5 text-[#0969F5] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Enquiry prepared for WhatsApp!</p>
                      <p className="text-slate-600 mt-0.5">
                        A WhatsApp window has been opened with your prefilled details. (No backend
                        server is attached in this version.)
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Customer Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                          errors.name
                            ? "border-red-500 focus:ring-red-200"
                            : "border-slate-300 focus:border-[#0969F5] focus:ring-[#0969F5]/15"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? "border-red-500 focus:ring-red-200"
                            : "border-slate-300 focus:border-[#0969F5] focus:ring-[#0969F5]/15"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                          errors.email
                            ? "border-red-500 focus:ring-red-200"
                            : "border-slate-300 focus:border-[#0969F5] focus:ring-[#0969F5]/15"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-type" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Enquiry Type *
                      </label>
                      <select
                        id="contact-type"
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0969F5] focus:ring-2 focus:ring-[#0969F5]/15"
                      >
                        {enquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us which bike/car or service you are looking for..."
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                        errors.message
                          ? "border-red-500 focus:ring-red-200"
                          : "border-slate-300 focus:border-[#0969F5] focus:ring-[#0969F5]/15"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0969F5] text-white font-semibold text-sm hover:bg-[#0755C9] transition-colors shadow-xs cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry via WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="mt-10 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#00132D]">
                  Location Map – Kumbakonam
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">{businessInfo.address}</p>
              </div>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E8F1FF] text-[#0969F5] text-xs sm:text-sm font-semibold hover:bg-[#0969F5] hover:text-white transition-colors self-start sm:self-auto"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
            <div className="w-full h-80 sm:h-96 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="RMK Cars & Bikes Location Map"
                src={mapEmbedSrc}
                className="w-full h-full border-0"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
