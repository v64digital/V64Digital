export type Industry = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  points: string[];
  projectIds: string[];
  icon: "home" | "tools" | "map" | "users";
};

export const industries: Industry[] = [
  {
    slug: "home-services",
    title: "Home Service Businesses",
    summary: "Websites that make a trade easy to understand, trust and contact.",
    detail:
      "Home service customers usually arrive with a specific problem. The site needs to answer what is covered, show real work and make the next step obvious on a phone.",
    points: [
      "Service-by-service pages",
      "Local project imagery",
      "Phone, email and WhatsApp routes",
      "Fast mobile layouts",
    ],
    projectIds: ["tiling", "roofing", "plumbing", "electrical", "cleaning"],
    icon: "home",
  },
  {
    slug: "trades-contractors",
    title: "Trades & Contractors",
    summary: "Clear service menus and proof-led pages for skilled trades.",
    detail:
      "For carpenters, builders and landscape teams, the website has to demonstrate craft and reliability before the first conversation. Structure and project photography do that work.",
    points: [
      "Trade-specific service taxonomy",
      "Gallery-led project pages",
      "Process and trust sections",
      "Simple quote requests",
    ],
    projectIds: ["carpenters", "builders", "landscape"],
    icon: "tools",
  },
  {
    slug: "local-services",
    title: "Local Service Companies",
    summary: "One consistent web system for companies that serve a defined local area.",
    detail:
      "Local businesses need clarity more than complexity. V64 Digital applies one reusable foundation and adapts the content, imagery and enquiry routes to each company.",
    points: [
      "Reusable component system",
      "Consistent contact language",
      "Search-ready page structure",
      "Easy content updates",
    ],
    projectIds: ["tiling", "roofing", "electrical", "catering", "builders"],
    icon: "map",
  },
  {
    slug: "growing-teams",
    title: "Growing Teams",
    summary: "Web products and internal tools that support day-to-day operations.",
    detail:
      "When a business outgrows basic pages, the next step is often a dashboard, portal or API-backed workflow. V64 Digital builds those tools with the same attention to clarity.",
    points: [
      "Dashboards and admin screens",
      "REST API integrations",
      "Role-aware access",
      "Maintainable code handover",
    ],
    projectIds: ["electrical", "cleaning", "builders"],
    icon: "users",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
