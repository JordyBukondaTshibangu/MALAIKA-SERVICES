// Single source of truth for Malaïka Services contact details.
// Any field left empty ("") is hidden everywhere on the site, so nothing
// placeholder-looking is ever shown to visitors. Fill these in once the
// client confirms them (the Plaquette still lists them as "à confirmer").
export const siteConfig = {
  name: "Malaïka Services",
  legalName: "Malaïka Services SARL",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.malaikaservices.com",
  contact: {
    // Reception landline
    phone: "+243 85 73 44 884",
    // Mobile, also used for WhatsApp
    mobile: "+243 838 000 664",
    whatsapp: "+243 838 000 664",
    // General enquiries (contact form replies, footer, contact page)
    email: "contact@malaika-services.com",
    // Candidates only: job applications and CVs
    recruitmentEmail: "recrutement@malaika-services.com",
    addressLines: ["4, Av des Citronniers/4e étage", "Q/Golf C/Gombe", "Kinshasa/RDC"],
  },
  // Map pin: Avenue des Citronniers, Gombe (OpenStreetMap). Nudge to the exact building if needed.
  map: { lat: -4.3137, lng: 15.2919 },
  // TODO(client): add real profile URLs; empty entries are not rendered.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

// Opens the visitor's mail app addressed to the recruitment inbox, with a subject.
export const applicationMailto = (subject: string) =>
  `mailto:${siteConfig.contact.recruitmentEmail}?subject=${encodeURIComponent(subject)}`;

export const telHref = (value: string) => `tel:${value.replace(/[^+\d]/g, "")}`;
export const whatsappHref = (value: string) => `https://wa.me/${value.replace(/\D/g, "")}`;
