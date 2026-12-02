export type PostBlock = {
  type: "p" | "h2" | "h3" | "list" | "note";
  text?: string;
  items?: string[];
};

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  cover: string;
  author: string;
  content: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "plan-a-website-redesign",
    title: "How to Plan a Website Redesign That Actually Converts",
    category: "Web Design",
    date: "2026-11-18",
    readTime: "6 min read",
    excerpt:
      "A redesign is not a fresh coat of paint. Start with the questions visitors arrive with, then build the pages around clear answers and one next step.",
    cover: "/images/blog/blog-plan-build-improve.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "Most redesign briefs start with how a site should look. The better starting point is what the site needs to do. A visitor usually arrives with a narrow question: what is offered, can this team be trusted, and what should I do next? A useful redesign answers those three questions quickly on every screen size.",
      },
      { type: "h2", text: "1. Write down the real job of the site" },
      {
        type: "p",
        text: "Before opening a design tool, describe the outcome in one sentence. For a service business that might be: help a local customer understand the service and send an enquiry. Every page that does not support that sentence needs a reason to exist.",
      },
      { type: "h2", text: "2. Map the service structure" },
      {
        type: "p",
        text: "List the services, the questions each service raises, and the proof that answers them. That map becomes the navigation, the page order and the internal links. It is the step that prevents a beautiful site from being hard to use.",
      },
      {
        type: "list",
        items: [
          "One primary action per page",
          "Service pages that answer price, process and coverage questions",
          "A gallery or proof section close to the decision point",
          "A contact route that works on a phone",
        ],
      },
      { type: "h2", text: "3. Design for the phone first" },
      {
        type: "p",
        text: "Most people skim on a phone. Short paragraphs, clear headings and visible contact links matter more than decorative effects. If the mobile view is clear, the desktop view is usually straightforward to expand.",
      },
      { type: "h2", text: "4. Keep the launch checklist short and honest" },
      {
        type: "p",
        text: "Check the routes, metadata, images, forms, analytics and page speed. If those basics work, the site is ready to improve with real feedback rather than guesswork.",
      },
      {
        type: "note",
        text: "A redesign is successful when the next step is obvious, not when the page has the most animation.",
      },
    ],
  },
  {
    slug: "mobile-first-design-in-2026",
    title: "Why Mobile-First Design Still Matters in 2026",
    category: "UX & UI",
    date: "2026-11-10",
    readTime: "5 min read",
    excerpt:
      "Mobile-first is not a trend. It is a constraint that forces clearer hierarchy, faster pages and better decisions about what belongs on a page.",
    cover: "/images/blog/blog-mobile-first.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "Designing for a small screen first removes the things a page does not need. There is no room for vague headings, oversized hero text or three competing calls to action. What remains tends to be the content people actually came for.",
      },
      { type: "h2", text: "Hierarchy becomes obvious" },
      {
        type: "p",
        text: "A phone forces a single column. The order of that column is the story of the page. If the service explanation, proof and contact route feel right in that order, the wider layout can simply give them more space.",
      },
      { type: "h2", text: "Performance is designed, not patched" },
      {
        type: "p",
        text: "Mobile-first teams make better choices about images, fonts and scripts early. They avoid shipping a desktop-sized bundle and hoping a phone can cope with it.",
      },
      {
        type: "list",
        items: [
          "Use fluid type and spacing",
          "Keep touch targets at least 44px",
          "Test at 375px before 1440px",
          "Let content reflow instead of hiding it",
        ],
      },
      {
        type: "note",
        text: "If the phone experience is calm and direct, the rest of the site usually follows.",
      },
    ],
  },
  {
    slug: "pre-launch-checklist",
    title: "A Practical Pre-Launch Checklist for Web Projects",
    category: "Development",
    date: "2026-11-02",
    readTime: "7 min read",
    excerpt:
      "Routes, metadata, forms, images, analytics and speed: the small list of checks that prevents most launch-day problems.",
    cover: "/images/blog/blog-launch-checklist.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "A launch should be a boring event. The work is mostly verification: confirm that what was built is what will be served, and that the basics work in production.",
      },
      { type: "h2", text: "Routes and navigation" },
      {
        type: "list",
        items: [
          "Every internal link resolves",
          "Deep links work on refresh",
          "404 pages return a useful route back",
          "Trailing-slash behaviour is consistent",
        ],
      },
      { type: "h2", text: "Content and metadata" },
      {
        type: "p",
        text: "Titles and descriptions should be written for humans first. Open Graph images, canonical URLs and social handles should point to real V64 Digital pages.",
      },
      { type: "h2", text: "Forms and contact routes" },
      {
        type: "p",
        text: "Test the email fallback, phone links and WhatsApp handoff on a real phone. A form that looks correct but never sends is worse than no form.",
      },
      { type: "h2", text: "Assets and speed" },
      {
        type: "p",
        text: "Check that CSS, JavaScript and images load from the deployed path. Confirm image dimensions, alt text and that third-party scripts are not blocking the first paint.",
      },
      {
        type: "note",
        text: "Launch slowly enough to check the small things, then improve quickly with real feedback.",
      },
    ],
  },
  {
    slug: "structure-service-pages",
    title: "How to Structure Service Pages for Local Businesses",
    category: "Web Design",
    date: "2026-10-24",
    readTime: "6 min read",
    excerpt:
      "A good service page answers what is covered, what to expect and how to enquire, without making the visitor hunt across the site.",
    cover: "/images/blog/blog-service-pages.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "The nine V64digital service sites share one pattern because local customers ask similar questions. They want to know whether the team handles their kind of job, how the work usually runs and how to reach a person.",
      },
      { type: "h2", text: "The five-part service page" },
      {
        type: "list",
        items: [
          "A direct headline that names the service",
          "A short paragraph on what is covered",
          "A list of typical jobs or sub-services",
          "Proof: local images, process details and FAQs",
          "One clear enquiry action",
        ],
      },
      { type: "h2", text: "Avoid the catalogue trap" },
      {
        type: "p",
        text: "Long lists of unrelated services dilute the page. Group work into a small number of clear categories and link to deeper pages only where the visitor needs more detail.",
      },
      { type: "h2", text: "Keep contact visible" },
      {
        type: "p",
        text: "Phone and WhatsApp links should be reachable without scrolling back to the header. On a phone, a fixed contact route is often the difference between an enquiry and a bounce.",
      },
    ],
  },
  {
    slug: "core-web-vitals-without-jargon",
    title: "Understanding Core Web Vitals Without the Jargon",
    category: "Performance",
    date: "2026-10-16",
    readTime: "5 min read",
    excerpt:
      "Page speed is a user experience subject. Three simple questions are enough to guide most improvements.",
    cover: "/images/blog/blog-web-vitals.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "Core Web Vitals can sound like a laboratory test. In practice they describe three ordinary frustrations: a page that appears slowly, a page that responds slowly and a page that moves around while you read it.",
      },
      { type: "h2", text: "Does the page appear quickly?" },
      {
        type: "p",
        text: "This is about the first useful view. Heavy fonts, blocking scripts and oversized hero images are the usual causes of a slow first paint.",
      },
      { type: "h2", text: "Does the page respond when touched?" },
      {
        type: "p",
        text: "If a tap takes a moment to do anything, the browser is busy. Long JavaScript tasks and unnecessary third-party scripts are common culprits.",
      },
      { type: "h2", text: "Does the layout stay still?" },
      {
        type: "p",
        text: "Images without dimensions and fonts without fallbacks can push content around. Reserve space and use metric-matched fallbacks so the page settles once.",
      },
      {
        type: "note",
        text: "Fix the user frustration first; the metric usually follows.",
      },
    ],
  },
  {
    slug: "reusable-design-system",
    title: "Why a Reusable Design System Matters for Small Teams",
    category: "Development",
    date: "2026-10-08",
    readTime: "6 min read",
    excerpt:
      "One component system across nine websites keeps pages consistent, reduces repeated work and makes changes safer.",
    cover: "/images/blog/blog-design-system.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "The nine V64digital service sites are separate businesses, but they share one React and TypeScript foundation. That system is what makes the network feel coherent without making every page identical.",
      },
      { type: "h2", text: "Consistency is a trust signal" },
      {
        type: "p",
        text: "When navigation, buttons, cards and contact routes behave the same way across sites, visitors spend less effort figuring out the interface and more time reading the content.",
      },
      { type: "h2", text: "Changes stay contained" },
      {
        type: "p",
        text: "A shared component means a fix or improvement can be applied in one place and then released across the network. That is safer than editing nine copies of the same button.",
      },
      {
        type: "list",
        items: [
          "Define tokens before components",
          "Build the smallest useful component set",
          "Document the rules beside the code",
          "Review the system after every launch",
        ],
      },
      {
        type: "note",
        text: "A design system is not extra work for its own sake; it is how a small team keeps quality repeatable.",
      },
    ],
  },
  {
    slug: "static-dist-or-node-hosting",
    title: "Static dist or Node Hosting? Choosing the Right Deploy",
    category: "Hosting",
    date: "2026-09-30",
    readTime: "6 min read",
    excerpt:
      "Most V64 Digital sites ship as a static dist folder. Node hosting is useful when server rendering or runtime features are genuinely needed.",
    cover: "/images/blog/blog-hosting.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "Hosting should follow the needs of the project. A service website with clear pages and no server-side data does not need a Node runtime. A static build is simpler, faster and easier to host.",
      },
      { type: "h2", text: "When a static build is enough" },
      {
        type: "list",
        items: [
          "Marketing and service pages",
          "Blog articles with predefined routes",
          "Tabs, accordions and mobile menus",
          "Forms that hand off to email or an external service",
        ],
      },
      { type: "h2", text: "When Node becomes useful" },
      {
        type: "p",
        text: "Node hosting earns its place when the app needs server rendering, per-request logic, protected routes or a runtime API. The V64 Digital portfolio uses a Node server for that reason.",
      },
      { type: "h2", text: "Keep the decision boring" },
      {
        type: "p",
        text: "Choose the simplest model that satisfies the requirement, document the deployment and verify deep links. If the project changes later, the same React code can move to a server build.",
      },
      {
        type: "note",
        text: "Static first, server when necessary. That rule prevents most hosting complexity.",
      },
    ],
  },
  {
    slug: "nine-sites-one-system",
    title: "How Nine Service Sites Share One Web Foundation",
    category: "Development",
    date: "2026-09-22",
    readTime: "7 min read",
    excerpt:
      "Tiling, roofing, electrical, plumbing and the rest of the V64 network use one component language with trade-specific content.",
    cover: "/images/blog/blog-nine-sites.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "The V64 service network is a practical example of reuse. Each website speaks to a different customer, but the navigation, cards, forms, contact routes and responsive rules come from one system.",
      },
      { type: "h2", text: "What is shared" },
      {
        type: "list",
        items: [
          "React and TypeScript project structure",
          "Responsive layout and token files",
          "Header, footer and contact components",
          "Service page and gallery patterns",
        ],
      },
      { type: "h2", text: "What changes" },
      {
        type: "p",
        text: "Content, service taxonomy, imagery and calls to action are adapted to each trade. The system provides the structure; the business supplies the meaning.",
      },
      { type: "h2", text: "Why it matters" },
      {
        type: "p",
        text: "A shared foundation makes each new site faster to build and safer to maintain. It also makes the whole network feel professionally connected.",
      },
    ],
  },
  {
    slug: "calls-to-action-that-help",
    title: "Calls to Action That Help Instead of Push",
    category: "UX & UI",
    date: "2026-09-14",
    readTime: "5 min read",
    excerpt:
      "A good call to action answers the visitor’s next question. Clear words, visible placement and an honest handoff beat pressure tactics.",
    cover: "/images/blog/blog-cta.svg",
    author: "V64 Digital",
    content: [
      {
        type: "p",
        text: "A call to action is not a command. It is a helpful answer to the question every visitor has after reading a section: what can I do next?",
      },
      { type: "h2", text: "Use words that describe the step" },
      {
        type: "p",
        text: "“View the work”, “Request a quote” and “Email V64 Digital” are clear because they name the action. Vague labels slow people down.",
      },
      { type: "h2", text: "Put the action at the decision point" },
      {
        type: "p",
        text: "After a service explanation or proof section, the next step should already be visible. On phones, a contact route should never require scrolling back to the header.",
      },
      { type: "h2", text: "Make the handoff honest" },
      {
        type: "p",
        text: "If a form prepares an email, say so. If a phone link opens the dialler, say so. Clear expectations build more trust than an unexplained form.",
      },
      {
        type: "note",
        text: "The best call to action feels like the natural next sentence, not a sales interruption.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
