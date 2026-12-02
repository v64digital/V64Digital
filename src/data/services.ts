export type ServiceCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: "layout" | "code" | "sparkles" | "shield" | "chart" | "tools";
  color: string;
};

export type Service = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  points: string[];
  deliverables: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "websites",
    title: "Websites",
    shortTitle: "Websites",
    description:
      "Design and development of clear, fast and maintainable websites, from structure and interface through to production.",
    icon: "layout",
    color: "#38BDF8",
  },
  {
    slug: "brand-content",
    title: "Brand & Content",
    shortTitle: "Content & Visuals",
    description:
      "The words, structure and visual system that make a website easy to understand and simple to use.",
    icon: "sparkles",
    color: "#174A8B",
  },
  {
    slug: "post-launch",
    title: "Post Launch",
    shortTitle: "Post Launch",
    description:
      "Support after release: maintenance, performance, search foundations, analytics and reliable deployment.",
    icon: "shield",
    color: "#0F3568",
  },
];

export const services: Service[] = [
  {
    slug: "website-design",
    title: "Website Design",
    category: "websites",
    summary: "Clear, mobile-first interface design built around real content and a single next step.",
    detail:
      "Good design starts with structure. V64 Digital plans the page order, content hierarchy and interaction pattern before visual polish, so the finished site is easy to scan and easy to act on.",
    points: [
      "Page structure and content hierarchy first",
      "Mobile-first layouts that reflow cleanly",
      "Accessible components and focus states",
      "Reusable visual language across every page",
    ],
    deliverables: ["Wireframe structure", "Page designs", "Component rules", "Responsive specifications"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    category: "websites",
    summary: "Production-ready front ends and back ends, built with maintainable code and clear handover.",
    detail:
      "Development covers the whole build: semantic markup, component architecture, server-side features, integrations and deployment. The result is a dependable site that can be improved after launch.",
    points: [
      "React and TypeScript front ends",
      "Laravel, PHP and REST API back ends",
      "Form flows with validation and fallbacks",
      "Version control and clear release process",
    ],
    deliverables: ["Source code", "Component system", "Enquiry flows", "Deployment notes"],
  },
  {
    slug: "react-front-end",
    title: "React Front-End",
    category: "websites",
    summary: "Fast, component-led interfaces using React, TypeScript and Tailwind CSS.",
    detail:
      "The nine V64 service sites share one React and TypeScript foundation. That system keeps pages consistent, reduces repeated work and makes future changes safer.",
    points: [
      "Reusable component architecture",
      "Responsive layout primitives",
      "Reduced-motion and keyboard support",
      "Performance-minded rendering",
    ],
    deliverables: ["Shared component library", "Page templates", "Responsive CSS", "Accessibility checks"],
  },
  {
    slug: "laravel-apis",
    title: "Laravel & APIs",
    category: "websites",
    summary: "Server-side features, REST APIs and SQL-backed workflows that support the visible site.",
    detail:
      "Where a website needs real data, V64 Digital builds the server side to match: validation, role-aware access, dashboards and APIs that the front end can consume cleanly.",
    points: [
      "Laravel and PHP services",
      "REST API design and integration",
      "SQL data modelling",
      "Server-side validation",
    ],
    deliverables: ["API endpoints", "Database schema", "Admin workflows", "Integration notes"],
  },
  {
    slug: "web-applications",
    title: "Web Applications",
    category: "websites",
    summary: "Dashboards, portals and interactive tools built for everyday workflows.",
    detail:
      "Some projects need more than marketing pages. V64 Digital builds database-backed web features that turn raw data into useful day-to-day workflows.",
    points: [
      "Dashboards and admin screens",
      "Sign-in and session flows",
      "Filtering, reporting and interactive views",
      "Responsive tool interfaces",
    ],
    deliverables: ["Application UI", "Data flows", "Access rules", "Release checklist"],
  },
  {
    slug: "ux-ui-design",
    title: "UX & UI Design",
    category: "websites",
    summary: "Interfaces shaped around visitor intent, clarity and a smooth path from question to enquiry.",
    detail:
      "Information architecture, navigation flow and interface details are treated as one system. The aim is a site that answers questions quickly and makes the next action obvious.",
    points: [
      "Task-focused information architecture",
      "Clear navigation and call-to-action paths",
      "Consistent typography and spacing",
      "Accessible interaction states",
    ],
    deliverables: ["Site map", "Page flows", "UI components", "Design tokens"],
  },
  {
    slug: "information-architecture",
    title: "Information Architecture",
    category: "brand-content",
    summary: "A clear page and service structure that helps people find the right answer fast.",
    detail:
      "Before copy or visuals, the site needs a structure that matches how visitors think. V64 Digital maps services, pages and navigation into a system that can grow.",
    points: [
      "Service taxonomy",
      "Navigation and footer structure",
      "Page hierarchy",
      "URL and route planning",
    ],
    deliverables: ["Site map", "Navigation map", "Page briefs", "URL plan"],
  },
  {
    slug: "messaging-content",
    title: "Messaging & Content",
    category: "brand-content",
    summary: "Plain, service-focused copy that explains what is offered and what happens next.",
    detail:
      "Copy is written to be skimmed on a phone and trusted on a desktop. Short sentences, concrete details and one clear action per section.",
    points: [
      "Homepage and service-page copy",
      "FAQ content",
      "Calls to action",
      "Metadata and search descriptions",
    ],
    deliverables: ["Page copy", "FAQ set", "Meta descriptions", "Content checklist"],
  },
  {
    slug: "visual-systems",
    title: "Visual Systems",
    category: "brand-content",
    summary: "A restrained visual language built from real brand assets and reusable tokens.",
    detail:
      "Colour, type, spacing and components are defined once and reused. For V64 Digital that means the light-blue and deep-blue circular mark, calm surfaces and clear hierarchy.",
    points: [
      "Colour and typography tokens",
      "Logo and icon usage",
      "Card, badge and button rules",
      "Cross-page consistency",
    ],
    deliverables: ["Design tokens", "Component rules", "Brand usage sheet", "Icon set"],
  },
  {
    slug: "local-imagery",
    title: "Local Imagery",
    category: "brand-content",
    summary: "Real, local project photography used with care across service and work pages.",
    detail:
      "The V64 service sites use local project imagery rather than generic stock. V64 Digital prepares, names and places those assets so they support the story without slowing pages down.",
    points: [
      "Image selection and naming",
      "Responsive display rules",
      "Alt text and accessibility",
      "Page-speed conscious delivery",
    ],
    deliverables: ["Image set", "Alt text", "Display components", "Optimisation notes"],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance & Mgmt",
    category: "post-launch",
    summary: "Ongoing fixes, content updates and monitoring so a site stays reliable after release.",
    detail:
      "Launch is the start, not the end. V64 Digital keeps an eye on issues, coordinates updates and fixes problems quickly so each site stays useful.",
    points: [
      "Issue tracking and fixes",
      "Content updates",
      "Monitoring and checks",
      "Release coordination",
    ],
    deliverables: ["Maintenance log", "Update process", "Issue checklist", "Handover notes"],
  },
  {
    slug: "performance-optimization",
    title: "Performance Optimisation",
    category: "post-launch",
    summary: "Faster pages through lean code, sensible assets and careful third-party choices.",
    detail:
      "Performance is protected during design and development, then reviewed after launch. The work focuses on page speed, asset weight and the real experience on phones.",
    points: [
      "Asset and bundle review",
      "Image and font delivery",
      "Core Web Vitals foundations",
      "Mobile-first checks",
    ],
    deliverables: ["Performance checklist", "Asset review", "Speed notes", "Follow-up actions"],
  },
  {
    slug: "seo-foundations",
    title: "SEO Foundations",
    category: "post-launch",
    summary: "Search-ready page structure, metadata and content clarity from day one.",
    detail:
      "Good search visibility starts with a clear site: crawlable routes, useful headings, accurate metadata and content that answers real questions.",
    points: [
      "Semantic headings",
      "Titles and meta descriptions",
      "Open Graph and social cards",
      "Internal linking structure",
    ],
    deliverables: ["Metadata set", "Heading structure", "Internal links", "Search checklist"],
  },
  {
    slug: "analytics-tracking",
    title: "Analytics & Tracking",
    category: "post-launch",
    summary: "Simple measurement that shows which pages and enquiry routes are doing their job.",
    detail:
      "Tracking is added without compromising page performance. The goal is practical information: what people visit, what they use and where the site can improve.",
    points: [
      "Page-view tracking setup",
      "Event and enquiry tracking",
      "Privacy-conscious implementation",
      "Reporting handover",
    ],
    deliverables: ["Tracking plan", "Event list", "Dashboard notes", "Handover guide"],
  },
  {
    slug: "hosting-deployment",
    title: "Hosting & Deployment",
    category: "post-launch",
    summary: "Reliable releases to static or Node hosting, with a clear rollback path.",
    detail:
      "The nine V64 service sites are built as static React sites. The portfolio uses a Node server. V64 Digital chooses the simplest hosting model that fits the project and documents the release.",
    points: [
      "Static `dist` deployment",
      "Node.js deployment where SSR is needed",
      "Environment and domain setup",
      "Launch verification",
    ],
    deliverables: ["Build output", "Hosting settings", "Release checklist", "Verification notes"],
  },
];

export const getCategory = (slug: string) => serviceCategories.find((c) => c.slug === slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesByCategory = (slug: string) => services.filter((s) => s.category === slug);
