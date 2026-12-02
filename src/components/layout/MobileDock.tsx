import { siteConfig, getWhatsAppHref } from "../../data/siteConfig";
import { Icon } from "../ui/Icons";
import { Link, isActivePath, usePathname } from "../../utils/router";

export function MobileDock() {
  const pathname = usePathname();
  const servicesActive = isActivePath(pathname, "/services");
  const whoWeServeActive = isActivePath(pathname, "/who-we-serve") || pathname.startsWith("/industry");
  const homeActive = pathname === "/";

  return (
    <nav className="mobile-dock" aria-label="Mobile quick links">
      <div className="mobile-dock__inner">
        <Link
          to="/services/"
          className={`mobile-dock__item${servicesActive ? " is-active" : ""}`}
          aria-current={servicesActive ? "page" : undefined}
        >
          <span className="mobile-dock__icon">
            <Icon name="web-services" size={20} />
          </span>
          <span className="mobile-dock__label">Services</span>
        </Link>

        <Link
          to="/who-we-serve/"
          className={`mobile-dock__item${whoWeServeActive ? " is-active" : ""}`}
          aria-current={whoWeServeActive ? "page" : undefined}
        >
          <span className="mobile-dock__icon">
            <Icon name="members" size={20} />
          </span>
          <span className="mobile-dock__label">Who We Serve</span>
        </Link>

        <Link
          to="/"
          className={`mobile-dock__item mobile-dock__item--home${homeActive ? " is-active" : ""}`}
          aria-current={homeActive ? "page" : undefined}
        >
          <span className="mobile-dock__icon">
            <img src="/images/brand/logo.svg" alt="" width="512" height="512" />
          </span>
          <span className="mobile-dock__label">Home</span>
        </Link>

        <a
          href={siteConfig.portfolio}
          className="mobile-dock__item mobile-dock__item--portfolio"
          target="_blank"
          rel="noreferrer"
          aria-label="View the V64 Digital portfolio"
        >
          <span className="mobile-dock__icon">
            <img src="/images/v64-photo.png" alt="" width="1342" height="1172" />
          </span>
          <span className="mobile-dock__label">Portfolio</span>
        </a>

        <a
          href={getWhatsAppHref()}
          className="mobile-dock__item mobile-dock__item--whatsapp"
          target="_blank"
          rel="noreferrer"
          aria-label="Message V64 Digital on WhatsApp"
        >
          <span className="mobile-dock__icon">
            <Icon name="whatsapp" size={21} />
          </span>
          <span className="mobile-dock__label">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
