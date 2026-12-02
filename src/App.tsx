import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceCategoryPage } from "./pages/ServiceCategoryPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { WhoWeServePage } from "./pages/WhoWeServePage";
import { IndustryDetailPage } from "./pages/IndustryDetailPage";
import { WorkPage } from "./pages/WorkPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { AboutPage } from "./pages/AboutPage";
import { ClientExperiencePage } from "./pages/ClientExperiencePage";
import { FrameworkPage } from "./pages/FrameworkPage";
import { NewsletterPage } from "./pages/NewsletterPage";
import { SocialResponsibilityPage } from "./pages/SocialResponsibilityPage";
import { CareersPage } from "./pages/CareersPage";
import { ConnectPage } from "./pages/ConnectPage";
import { FAQPage } from "./pages/FAQPage";
import { LegalPage } from "./pages/LegalPage";
import { CookiesPage } from "./pages/CookiesPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { usePathname } from "./utils/router";

function segment(path: string, prefix: string): string {
  const raw = path.slice(prefix.length).replace(/^\/+|\/+$/g, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export default function App() {
  const path = usePathname();

  const renderPage = () => {
    if (path === "/") return <HomePage />;
    if (path === "/services") return <ServicesPage />;
    if (path.startsWith("/services/category/")) return <ServiceCategoryPage slug={segment(path, "/services/category/")} />;
    if (path.startsWith("/services/")) return <ServiceDetailPage slug={segment(path, "/services/")} />;
    if (path === "/who-we-serve") return <WhoWeServePage />;
    if (path.startsWith("/industry/")) return <IndustryDetailPage slug={segment(path, "/industry/")} />;
    if (path === "/work") return <WorkPage />;
    if (path.startsWith("/work/")) return <ProjectDetailPage id={segment(path, "/work/")} />;
    if (path === "/blog") return <BlogPage />;
    if (path.startsWith("/blog/")) return <BlogPostPage slug={segment(path, "/blog/")} />;
    if (path === "/resources") return <ResourcesPage />;
    if (path === "/about") return <AboutPage />;
    if (path === "/client-experience") return <ClientExperiencePage />;
    if (path === "/framework") return <FrameworkPage />;
    if (path === "/newsletter") return <NewsletterPage />;
    if (path === "/social-responsibility") return <SocialResponsibilityPage />;
    if (path === "/careers") return <CareersPage />;
    if (path === "/connect" || path === "/contact") return <ConnectPage />;
    if (path === "/faq") return <FAQPage />;
    if (path === "/privacy") return <LegalPage kind="privacy" />;
    if (path === "/terms") return <LegalPage kind="terms" />;
    if (path === "/cookies") return <CookiesPage />;
    return <NotFoundPage />;
  };

  return <Layout>{renderPage()}</Layout>;
}
