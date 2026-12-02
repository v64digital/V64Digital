import { useEffect, useState } from "react";
import { mainNav } from "../../data/navigation";
import { siteConfig, getMailtoHref, getTelHref } from "../../data/siteConfig";
import { Icon, type IconName } from "../ui/Icons";
import { Link, isActivePath, usePathname } from "../../utils/router";
import { SearchDialog } from "./SearchDialog";
import { ScrollIsland } from "./ScrollIsland";

const socialLinks: { label: string; href: string; icon: IconName }[] = [
  { label: "TikTok", href: siteConfig.social.tiktok, icon: "tiktok" },
  { label: "GitHub", href: siteConfig.social.github, icon: "github" },
  { label: "Facebook", href: siteConfig.social.facebook, icon: "facebook" },
  { label: "Telegram", href: siteConfig.social.telegram, icon: "telegram" },
  { label: "YouTube", href: siteConfig.social.youtube, icon: "youtube" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const activeMobileItem = mainNav.find((item) => item.href === mobileMenu && item.mega);

  useEffect(() => {
    setMobileOpen(false);
    setMobileMenu(null);
    setOpenMega(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMobileMenu(null);
        setOpenMega(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", mobileOpen);
    return () => document.body.classList.remove("modal-open");
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileMenu(null);
  };

  const toggleMobile = () => {
    if (mobileOpen) {
      closeMobile();
    } else {
      setMobileMenu(null);
      setMobileOpen(true);
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="V64 Digital home">
            <img src="/images/brand/logo.svg" alt="V64 Digital" width="32" height="32" />
          </Link>

          <ScrollIsland />

          <nav className="desktop-nav" aria-label="Main navigation">
            {mainNav.map((item) => {
              const hasMega = Boolean(item.mega);
              const isOpen = openMega === item.href;
              return (
                <div
                  key={item.href}
                  className={`nav-item${hasMega ? " has-mega" : ""}${isOpen ? " is-open" : ""}`}
                  onMouseEnter={() => hasMega && setOpenMega(item.href)}
                  onMouseLeave={() => hasMega && setOpenMega(null)}
                >
                  {hasMega ? (
                    <button
                      type="button"
                      className="nav-link"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMega(isOpen ? null : item.href)}
                    >
                      {item.label}
                      <Icon name="chevron-down" size={15} />
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      className={`nav-link${isActivePath(pathname, item.href) ? " is-active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  )}

                  {hasMega && item.mega ? (
                    <div className="mega-menu" aria-hidden={!isOpen}>
                      <div className="mega-intro">
                        <p className="eyebrow">{item.label}</p>
                        <h3>{item.mega.title}</h3>
                        <p>{item.mega.description}</p>
                        {item.mega.feature ? (
                          <Link to={item.mega.feature.href} className="mega-feature">
                            <strong>{item.mega.feature.title}</strong>
                            <span>{item.mega.feature.text}</span>
                            <span className="text-link">
                              {item.mega.feature.cta} <Icon name="arrow-right" size={16} />
                            </span>
                          </Link>
                        ) : null}
                      </div>
                      <div className="mega-columns">
                        {item.mega.columns.map((column) => (
                          <div className="mega-column" key={column.heading}>
                            <p className="mega-column-title">{column.heading}</p>
                            <ul>
                              {column.links.map((child) => (
                                <li key={child.href + child.label}>
                                  <Link to={child.href}>
                                    {child.label}
                                    <Icon name="arrow-up-right" size={14} />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="header-actions">
            <button type="button" className="icon-btn search-btn" onClick={() => setSearchOpen(true)} aria-label="Open search">
              <Icon name="search" size={20} />
            </button>
            <Link to="/connect/" className="pill-connect">
              Connect <Icon name="arrow-right" size={16} />
            </Link>
            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={toggleMobile}
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="mobile-drawer-root">
          <button
            type="button"
            className="mobile-drawer-backdrop"
            aria-label="Close menu"
            onClick={closeMobile}
          />
          <aside
            id="mobile-navigation"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer-inner">
              <div className="mobile-drawer-head">
                <Link to="/" className="brand" aria-label="V64 Digital home" onClick={closeMobile}>
                  <img src="/images/brand/V64Digital-logo.svg" alt="V64 Digital" width="230" height="32" />
                </Link>
                <button type="button" className="mobile-drawer-close" onClick={closeMobile} aria-label="Close menu">
                  <Icon name="close" size={20} />
                </button>
              </div>

              <nav className="mobile-drawer-nav" aria-label="Mobile main navigation">
                {mainNav.map((item) => {
                  const isActive = isActivePath(pathname, item.href);
                  if (!item.mega) {
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`mobile-drawer-link mobile-drawer-link--plain${isActive ? " is-active" : ""}`}
                        onClick={closeMobile}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <div className="mobile-drawer-group" key={item.href}>
                      <div className="mobile-drawer-row">
                        <Link
                          to={item.href}
                          className={`mobile-drawer-link${isActive ? " is-active" : ""}`}
                          onClick={closeMobile}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          className="mobile-drawer-expand"
                          aria-label={`Browse ${item.label}`}
                          aria-expanded={mobileMenu === item.href}
                          onClick={() => setMobileMenu(item.href)}
                        >
                          <Icon name="chevron-right" size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </nav>

              <div className="mobile-drawer-socials" aria-label="Social media">
                {socialLinks.map((social) => (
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

              <div className="mobile-drawer-contact">
                <a href={getTelHref()} onClick={closeMobile}>
                  <Icon name="phone" size={18} />
                  {siteConfig.phoneDisplay}
                </a>
                <a href={getMailtoHref()} onClick={closeMobile}>
                  <Icon name="mail" size={18} />
                  {siteConfig.email}
                </a>
              </div>

              <Link to="/connect/" className="mobile-drawer-cta" onClick={closeMobile}>
                Start a project
                <Icon name="arrow-right" size={17} />
              </Link>
            </div>

            {activeMobileItem?.mega ? (
              <div className="mobile-drawer-sub" role="group" aria-label={`${activeMobileItem.label} menu`}>
                <div className="mobile-drawer-sub-head">
                  <button
                    type="button"
                    className="mobile-drawer-back"
                    onClick={() => setMobileMenu(null)}
                    aria-label="Back to main menu"
                  >
                    <Icon name="chevron-right" size={18} className="mobile-drawer-back-icon" />
                    Back
                  </button>
                  <span className="mobile-drawer-sub-title">{activeMobileItem.label}</span>
                </div>

                <div className="mobile-drawer-sub-body">
                  {activeMobileItem.mega.columns.map((column) => (
                    <div className="mobile-drawer-sub-group" key={column.heading}>
                      <p>{column.heading}</p>
                      {column.links.map((child) => (
                        <Link
                          key={child.href + child.label}
                          to={child.href}
                          className="mobile-drawer-sub-link"
                          onClick={closeMobile}
                        >
                          {child.label}
                          <Icon name="arrow-up-right" size={14} />
                        </Link>
                      ))}
                    </div>
                  ))}

                  <Link to={activeMobileItem.href} className="mobile-drawer-sub-all" onClick={closeMobile}>
                    View all {activeMobileItem.label}
                    <Icon name="arrow-right" size={16} />
                  </Link>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}

      {searchOpen ? <SearchDialog onClose={() => setSearchOpen(false)} /> : null}
    </>
  );
}
