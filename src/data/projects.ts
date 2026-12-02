export type Project = {
  id: string;
  title: string;
  kind: string;
  summary: string;
  highlights: string[];
  liveUrl: string;
  image: string;
  images: string[];
  coverLine: string;
};

export const projects: Project[] = [
  {
    id: "tiling",
    title: "Tiling",
    kind: "Home services · Tiling",
    summary:
      "A focused lead-generation site for tiling and bathroom surface work, with clear service pages, project photography and a single enquiry route.",
    highlights: [
      "Service-first information architecture",
      "Local project photography",
      "One enquiry path into email, phone and WhatsApp",
    ],
    liveUrl: "https://tiling.v64digital.com/",
    image: "/images/work/tiling-1.jpg",
    images: ["/images/work/tiling-1.jpg", "/images/work/tiling-2.jpg"],
    coverLine: "Surfaces built to last",
  },
  {
    id: "roofing",
    title: "Roofing",
    kind: "Home services · Roofing",
    summary:
      "A roofing site covering repairs, replacements, gutters and storm damage, built to answer urgent questions and turn visitors into enquiries.",
    highlights: [
      "Dedicated repair, replacement and gutter pages",
      "Emergency-first calls to action",
      "Reusable service-page layout",
    ],
    liveUrl: "https://roofing.v64digital.com/",
    image: "/images/work/roofing-1.jpg",
    images: ["/images/work/roofing-1.jpg", "/images/work/roofing-2.jpg"],
    coverLine: "Repairs, replacement and gutters",
  },
  {
    id: "electrical",
    title: "Electrical",
    kind: "Home services · Electrical",
    summary:
      "An electrical services website for residential, commercial and industrial clients, with clear safety messaging and accessible enquiry links.",
    highlights: [
      "Service taxonomy for repairs, installations and testing",
      "Accessible contact routes on every screen size",
      "Performance-focused build with local imagery",
    ],
    liveUrl: "https://electrical.v64digital.com/",
    image: "/images/work/electrical-1.jpg",
    images: ["/images/work/electrical-1.jpg", "/images/work/electrical-2.jpg"],
    coverLine: "Power, safely delivered",
  },
  {
    id: "plumbing",
    title: "Plumbing",
    kind: "Home services · Plumbing",
    summary:
      "A plumbing site for leak repairs, pipework, installations and drainage, structured so customers can find the right service and request help immediately.",
    highlights: [
      "Urgent-call layout with phone and WhatsApp first",
      "Detailed service pages",
      "Form handoff with a clear email fallback",
    ],
    liveUrl: "https://plumbing.v64digital.com/",
    image: "/images/work/plumbing-1.jpg",
    images: ["/images/work/plumbing-1.jpg", "/images/work/plumbing-2.jpg"],
    coverLine: "Flow restored, fast",
  },
  {
    id: "landscape",
    title: "Landscape",
    kind: "Home services · Landscaping",
    summary:
      "A landscape design, construction and garden maintenance site that presents outdoor projects clearly and makes booking a visit straightforward.",
    highlights: [
      "Gallery-led layout with local photography",
      "Separate paths for design, build and maintenance",
      "Consistent V64digital contact system",
    ],
    liveUrl: "https://lanscape.v64digital.com/",
    image: "/images/work/landscape-1.jpg",
    images: ["/images/work/landscape-1.jpg", "/images/work/landscape-2.jpg"],
    coverLine: "Outdoor spaces, considered",
  },
  {
    id: "cleaning",
    title: "Cleaning",
    kind: "Home services · Cleaning",
    summary:
      "A residential and commercial cleaning site with service-specific pages, transparent process details and a prominent quote request.",
    highlights: [
      "Clean, trust-led layout",
      "Service photography",
      "Simple enquiry flow",
    ],
    liveUrl: "https://cleaning.v64digital.com/",
    image: "/images/work/cleaning-1.jpg",
    images: ["/images/work/cleaning-1.jpg", "/images/work/cleaning-2.jpg"],
    coverLine: "Clear spaces, calm routines",
  },
  {
    id: "catering",
    title: "Catering",
    kind: "Hospitality · Catering",
    summary:
      "A catering website for events and celebrations, built around food photography and a smooth enquiry process.",
    highlights: [
      "Rich image-led pages",
      "Event-focused service structure",
      "One clear enquiry path",
    ],
    liveUrl: "https://catering.v64digital.com/",
    image: "/images/work/catering-1.jpg",
    images: ["/images/work/catering-1.jpg", "/images/work/catering-2.jpg"],
    coverLine: "Food worth gathering for",
  },
  {
    id: "carpenters",
    title: "Carpenters",
    kind: "Home services · Carpentry",
    summary:
      "A carpentry site for fitted furniture, repairs and bespoke woodwork, with a clear service menu and project gallery.",
    highlights: [
      "Bespoke and repair service split",
      "Project gallery structure",
      "Mobile-first enquiry links",
    ],
    liveUrl: "https://carpenters.v64digital.com/",
    image: "/images/work/carpenters-1.jpg",
    images: ["/images/work/carpenters-1.jpg", "/images/work/carpenters-2.jpg"],
    coverLine: "Woodwork, made to fit",
  },
  {
    id: "builders",
    title: "Builders",
    kind: "Home services · Building",
    summary:
      "A building services site that presents repairs, renovations and construction work with trust and process sections that reduce enquiry friction.",
    highlights: [
      "Repair, renovation and build service paths",
      "Trust and process sections",
      "Reusable V64digital contact system",
    ],
    liveUrl: "https://builders.v64digital.com/",
    image: "/images/work/builders-1.jpg",
    images: ["/images/work/builders-1.jpg", "/images/work/builders-2.jpg"],
    coverLine: "Built on clear process",
  },
];

export const getProject = (id: string) => projects.find((p) => p.id === id);
