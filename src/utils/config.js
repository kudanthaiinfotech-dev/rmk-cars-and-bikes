export const businessInfo = {
  name: "RMK Cars & Bikes",
  tagline: "Premium Vehicle Consultancy",
  phone: "+918807671489",
  whatsapp: "918807671489",
  email: "rmkcarsandbikes@gmail.com",
  address: "Kumbakonam, Tamil Nadu, India",
  workingHours: "MON - SUN\n9:00A.M - 9:00P.M",
  googleMapsUrl: "https://share.google/lW4qBpgPTd5HDKxAG",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d238286.39282285093!2d79.37940160000001!3d10.960608350000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3baad3005e82d71b%3A0x6bd0cb537c700b2d!2sRMK%20Cars%20and%20Bikes%2C%20X9JF%2BQPG%2C%20Perumandi%2C%20Tamil%20Nadu%20612002!3m2!1d10.9819453!2d79.3743308!5e1!3m2!1sen!2sin!4v1797099802592!5m2!1sen!2sin",
  instagram: "https://www.instagram.com/rmkcarsandbikes?utm_source=qr&dmpr=OXdicXJvYm14bHRk",
  facebook: "https://www.instagram.com/rmkcarsandbikes?utm_source=qr&dmpr=OXdicXJvYm14bHRk",
};

/**
 * Format a numeric price in Indian Rupees (INR).
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  if (typeof amount !== "number" || Number.isNaN(amount)) return "Price on Request";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Build a tel: href from the configured business phone number.
 * @returns {string}
 */
export function getPhoneHref() {
  const cleaned = businessInfo.phone.replace(/\s+/g, "");
  return `tel:${cleaned}`;
}

/**
 * Build a WhatsApp chat URL with an optional prefilled message.
 * @param {string} [message]
 * @returns {string}
 */
export function getWhatsAppHref(message = "") {
  const number = businessInfo.whatsapp.replace(/[^0-9]/g, "");
  const base = `https://wa.me/${number}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
