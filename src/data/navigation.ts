export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  mega?: {
    title: string;
    description: string;
    columns: { heading: string; links: NavChild[] }[];
    feature?: { title: string; text: string; href: string; cta: string };
  };
};

export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services/",
    mega: {
      title: "We Build & Improve Websites.",
      description:
        "From information architecture and visual design to deployment, analytics and ongoing improvement.",
      columns: [
        {
          heading: "Websites",
          links: [
            { label: "Website Design", href: "/services/website-design/" },
            { label: "Web Development", href: "/services/web-development/" },
            { label: "React Front-End", href: "/services/react-front-end/" },
            { label: "Laravel & APIs", href: "/services/laravel-apis/" },
            { label: "Web Applications", href: "/services/web-applications/" },
            { label: "UX & UI Design", href: "/services/ux-ui-design/" },
          ],
        },
        {
          heading: "Brand & Content",
          links: [
            { label: "Information Architecture", href: "/services/information-architecture/" },
            { label: "Messaging & Content", href: "/services/messaging-content/" },
            { label: "Visual Systems", href: "/services/visual-systems/" },
            { label: "Local Imagery", href: "/services/local-imagery/" },
          ],
        },
        {
          heading: "Post Launch",
          links: [
            { label: "Maintenance & Mgmt", href: "/services/website-maintenance/" },
            { label: "Performance", href: "/services/performance-optimization/" },
            { label: "SEO Foundations", href: "/services/seo-foundations/" },
            { label: "Analytics & Tracking", href: "/services/analytics-tracking/" },
            { label: "Hosting & Deployment", href: "/services/hosting-deployment/" },
          ],
        },
      ],
      feature: {
        title: "See the services",
        text: "Explore the full V64 Digital service system.",
        href: "/services/",
        cta: "View all services",
      },
    },
  },
  {
    label: "Who We Serve",
    href: "/who-we-serve/",
    mega: {
      title: "Built for Real Service Businesses.",
      description: "One reusable web foundation, adapted to the way each trade and service team works.",
      columns: [
        {
          heading: "Business types",
          links: [
            { label: "Home Service Businesses", href: "/industry/home-services/" },
            { label: "Trades & Contractors", href: "/industry/trades-contractors/" },
            { label: "Local Service Companies", href: "/industry/local-services/" },
            { label: "Growing Teams", href: "/industry/growing-teams/" },
          ],
        },
        {
          heading: "What they need",
          links: [
            { label: "Clear service pages", href: "/services/information-architecture/" },
            { label: "Fast mobile layouts", href: "/services/performance-optimization/" },
            { label: "Simple enquiry routes", href: "/services/web-development/" },
            { label: "Reliable launches", href: "/services/hosting-deployment/" },
          ],
        },
        {
          heading: "Proof",
          links: [
            { label: "Nine live sites", href: "/work/" },
            { label: "Our approach", href: "/about/" },
            { label: "Framework", href: "/framework/" },
            { label: "Contact", href: "/contact/" },
          ],
        },
      ],
    },
  },
  { label: "Our Work", href: "/work/" },
  { label: "Blog", href: "/blog/" },
  { label: "Resources", href: "/resources/" },
];

export const footerNav = {
  services: [
    { label: "Website Design", href: "/services/website-design/" },
    { label: "Web Development", href: "/services/web-development/" },
    { label: "React Front-End", href: "/services/react-front-end/" },
    { label: "Laravel & APIs", href: "/services/laravel-apis/" },
    { label: "Maintenance & Mgmt", href: "/services/website-maintenance/" },
  ],
  company: [
    { label: "About V64 Digital", href: "/about/" },
    { label: "Client Experience", href: "/client-experience/" },
    { label: "Framework", href: "/framework/" },
    { label: "FAQs", href: "/faq/" },
    { label: "Contact", href: "/contact/" },
  ],
  explore: [
    { label: "Our Work", href: "/work/" },
    { label: "Blog", href: "/blog/" },
    { label: "Resources", href: "/resources/" },
    { label: "Who We Serve", href: "/who-we-serve/" },
    { label: "Portfolio", href: "https://portfolio.v64digital.com/" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Cookie Policy", href: "/cookies/" },
    { label: "Terms of Use", href: "/terms/" },
  ],
} as const;
