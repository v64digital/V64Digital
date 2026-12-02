import { PageHero } from "../components/ui/PageHero";
import { Icon } from "../components/ui/Icons";
import { siteConfig } from "../data/siteConfig";
import { openCookieSettings } from "../utils/cookieConsent";
import { usePageMeta } from "../utils/seo";

const storageRows = [
  {
    name: "v64_cookie_consent",
    type: "First-party cookie",
    purpose:
      "Stores your cookie choices so the consent banner and Cookie settings control stay consistent across visits.",
    duration: "12 months",
  },
  {
    name: "v64-cookie-choices-v1",
    type: "Browser local storage",
    purpose:
      "Keeps a local copy of your choices for the Cookie settings control. It is not sent to a server.",
    duration: "Until you clear site data",
  },
];

export function CookiesPage() {
  usePageMeta(
    "Cookie Policy",
    "How V64 Digital uses cookies and similar browser storage, and how to control your choices.",
  );

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        description="A clear explanation of the cookies and browser storage used by the V64 Digital website."
        crumbs={[{ label: "Cookie Policy" }]}
        compact
      />

      <section className="section">
        <div className="container cookie-page">
          <div className="cookie-updated">
            <Icon name="clock" size={16} /> Last updated December 2026
          </div>

          <div className="cookie-summary">
            <div>
              <p className="eyebrow">Your choice</p>
              <h2>You are in control of optional cookies.</h2>
              <p>
                V64 Digital keeps browser storage to a minimum. Only essential storage is used by
                default; optional categories stay off until you allow them.
              </p>
            </div>
            <button type="button" className="btn btn-primary" onClick={openCookieSettings}>
              Open cookie settings
            </button>
          </div>

          <div className="cookie-content">
            <div className="cookie-section">
              <h2>V64 Digital&apos;s approach</h2>
              <p>
                The V64 Digital website is a static website. It does not run advertising, cross-site
                tracking or third-party analytics by default. A small amount of first-party storage
                is used to remember your cookie choices and keep the consent notice consistent.
              </p>
            </div>

            <div className="cookie-section">
              <h2>What cookies and local storage are</h2>
              <p>
                Cookies are small text files that a website can place in your browser. Local storage
                is a similar browser feature that keeps small amounts of information on your device.
                Neither type is harmful on its own; they simply help a website remember information
                between page views.
              </p>
            </div>

            <div className="cookie-section">
              <h2>Storage used by V64 Digital</h2>
              <div className="cookie-table-wrap">
                <table className="cookie-table">
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Type</th>
                      <th scope="col">Purpose</th>
                      <th scope="col">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {storageRows.map((row) => (
                      <tr key={row.name}>
                        <td>
                          <code>{row.name}</code>
                        </td>
                        <td>{row.type}</td>
                        <td>{row.purpose}</td>
                        <td>{row.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="cookie-note">
                No analytics, advertising or cross-site tracking cookies are set by V64 Digital in
                this build. If V64 Digital adds an optional service later, this page will be updated
                before that service is enabled.
              </p>
            </div>

            <div className="cookie-section">
              <h2>How to manage your choices</h2>
              <p>
                Use <strong>Accept all</strong> to allow every category, <strong>Reject optional</strong>{" "}
                to keep only essential storage, or <strong>Manage preferences</strong> to choose
                categories individually. Necessary storage remains on because the website cannot
                operate securely without it.
              </p>
              <p>
                You can reopen the preference panel at any time using the Cookie settings link in the
                website footer or the button above. You can also clear cookies and local storage in
                your browser settings; the consent notice will then appear again on your next visit.
              </p>
            </div>

            <div className="cookie-section">
              <h2>Third-party websites</h2>
              <p>
                V64 Digital links to social platforms, portfolio websites and live client websites.
                Those external websites have their own cookie and privacy policies. V64 Digital does
                not control the storage they use, so review their notices before sharing information.
              </p>
            </div>

            <div className="cookie-section">
              <h2>Changes to this Cookie Policy</h2>
              <p>
                V64 Digital may update this Cookie Policy when the website or its services change.
                The date at the top of this page shows the latest revision. Material changes will be
                reflected in the consent notice where appropriate.
              </p>
            </div>

            <div className="cookie-section">
              <h2>Contact V64 Digital</h2>
              <p>
                Questions about cookies or privacy can be sent to{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. V64 Digital is based in{" "}
                {siteConfig.location}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
