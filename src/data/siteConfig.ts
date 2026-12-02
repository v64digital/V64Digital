

export const siteConfig = {
  name: "V64 Digital",
  developer: "Mr Damilare",
  role: "Senior Web Developer",
  location: "Ibadan, Oyo State, Nigeria",
  timezone: "Africa/Lagos (WAT, UTC+1)",
  email: "info@v64digital.com",
  phoneDisplay: "+2348071038973",
  phoneTel: "+2348071038973",
  whatsappNumber: "2348071038973",
  website: "https://v64digital.com",
  portfolio: "https://portfolio.v64digital.com/",
  cv: "/Mr-Damilare-Cv.pdf",
  description:
    "V64 Digital is a senior web development practice based in Nigeria, building dependable websites and web products for real businesses.",
  shortDescription:
    "Design, development and improvement of dependable websites and web products for real businesses.",
  social: {
    tiktok: "https://www.tiktok.com/@V64digital",
    github: "https://github.com/V64digital",
    facebook: "https://www.facebook.com/v64digital",
    telegram: "https://t.me/v64digital",
    youtube: "https://www.youtube.com/@V64digital",
    
    instagram: "https://www.tiktok.com/@V64digital",
    linkedin: "https://github.com/V64digital",
    x: "https://www.tiktok.com/@V64digital",
  },
} as const;

export function getMailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${siteConfig.email}${query ? `?${query}` : ""}`;
}

export function getTelHref(): string {
  return `tel:${siteConfig.phoneTel}`;
}

export function getWhatsAppHref(text?: string): string {
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${siteConfig.whatsappNumber}${query}`;
}
