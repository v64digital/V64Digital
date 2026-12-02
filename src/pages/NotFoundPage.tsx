import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icons";
import { usePageMeta } from "../utils/seo";

export function NotFoundPage() {
  usePageMeta("Page Not Found", "The requested V64 Digital page could not be found.");

  return (
    <section className="not-found-section">
      <div className="container not-found-inner">
        <div className="not-found-code" aria-hidden="true">404</div>
        <p className="eyebrow">Wrong turn</p>
        <h1>This page is not part of the V64 Digital site.</h1>
        <p>The link may be old, or the route may have changed. Start again from the homepage or open the full site index.</p>
        <div className="hero-actions">
          <Button to="/">Back to homepage</Button>
          <Button to="/resources/" variant="outline" icon="arrow-up-right">Browse resources</Button>
        </div>
        <div className="not-found-links">
          <a href="/sitemap.xml"><Icon name="map" size={16} /> Sitemap</a>
          <a href="/connect/"><Icon name="mail" size={16} /> Contact</a>
        </div>
      </div>
    </section>
  );
}
