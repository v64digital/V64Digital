import { footerNav } from "../../data/navigation";
import { siteConfig, getMailtoHref, getTelHref, getWhatsAppHref } from "../../data/siteConfig";
import { openCookieSettings } from "../../utils/cookieConsent";
import { Icon, type IconName } from "../ui/Icons";
import { Link } from "../../utils/router";

const socials: { label: string; href: string; icon: IconName }[] = [
  { label: "TikTok", href: siteConfig.social.tiktok, icon: "tiktok" },
  { label: "GitHub", href: siteConfig.social.github, icon: "github" },
  { label: "Facebook", href: siteConfig.social.facebook, icon: "facebook" },
  { label: "Telegram", href: siteConfig.social.telegram, icon: "telegram" },
  { label: "YouTube", href: siteConfig.social.youtube, icon: "youtube" },
];

function FooterColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div className="footer-column">
      <h3>{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.href + link.label}>
            {link.href.startsWith("http") ? (
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ) : (
              <Link to={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand brand-footer" aria-label="V64 Digital home">
              <img src="/images/brand/V64Digital-logo.svg" alt="V64 Digital" width="230" height="32" />
            </Link>
            <p>{siteConfig.description}</p>
            <figure className="footer-graphic">
              <img
                src="/images/v64-digital.png"
                alt="V64 Digital website design and development preview"
                width="1600"
                height="900"
                loading="lazy"
              />
              <figcaption>Designed and built by V64 Digital</figcaption>
            </figure>
            <div className="footer-contact">
              <a href={getMailtoHref()}>
                <Icon name="mail" size={17} /> {siteConfig.email}
              </a>
              <a href={getTelHref()}>
                <Icon name="phone" size={17} /> {siteConfig.phoneDisplay}
              </a>
              <a href={getWhatsAppHref()} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={17} /> WhatsApp
              </a>
            </div>
          </div>
          <FooterColumn title="Services" links={footerNav.services} />
          <FooterColumn title="Company" links={footerNav.company} />
          <FooterColumn title="Explore" links={footerNav.explore} />
          <FooterColumn title="Legal" links={footerNav.legal} />
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} V64 Digital. Built with care in Nigeria.</p>
          <div className="footer-socials" aria-label="Social media">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <Icon name={social.icon} size={18} />
              </a>
            ))}
          </div>
          <div className="footer-meta">
            <span className="footer-location">
              <Icon name="location" size={16} /> {siteConfig.location}
            </span>
            <button type="button" className="footer-cookie-settings" onClick={openCookieSettings}>
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
