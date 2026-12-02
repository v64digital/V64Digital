import { useEffect, useState } from "react";
import { Link } from "../../utils/router";
import {
  COOKIE_SETTINGS_EVENT,
  defaultCookieChoices,
  readCookieChoices,
  saveCookieChoices,
  type CookieCategory,
  type CookieChoices,
} from "../../utils/cookieConsent";
import { Icon } from "../ui/Icons";

const categories: { id: CookieCategory; label: string; description: string }[] = [
  {
    id: "necessary",
    label: "Strictly necessary",
    description:
      "Keeps the V64 Digital website secure, loads pages correctly and remembers your cookie choice.",
  },
  {
    id: "preferences",
    label: "Preferences",
    description:
      "Allows V64 Digital to remember optional display choices and make the website easier to use.",
  },
  {
    id: "analytics",
    label: "Analytics",
    description:
      "Helps V64 Digital understand how visitors use the website so pages can be improved.",
  },
  {
    id: "marketing",
    label: "Marketing",
    description:
      "Used to measure campaigns and share relevant V64 Digital updates.",
  },
];

type CookieView = "summary" | "preferences";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [view, setView] = useState<CookieView>("summary");
  const [choices, setChoices] = useState<CookieChoices>(defaultCookieChoices);

  useEffect(() => {
    const saved = readCookieChoices();
    if (saved) {
      setChoices(saved);
      return;
    }

    const timer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onOpenSettings = () => {
      const saved = readCookieChoices();
      setChoices(saved ?? defaultCookieChoices);
      setView("preferences");
      setVisible(true);
    };

    window.addEventListener(COOKIE_SETTINGS_EVENT, onOpenSettings);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, onOpenSettings);
  }, []);

  const persist = (next: CookieChoices) => {
    saveCookieChoices(next);
    setChoices(next);
    setView("summary");
    setVisible(false);
  };

  const acceptAll = () =>
    persist({ necessary: true, preferences: true, analytics: true, marketing: true });

  const rejectOptional = () =>
    persist({ necessary: true, preferences: false, analytics: false, marketing: false });

  const savePreferences = () => persist(choices);

  const toggleCategory = (category: CookieCategory) => {
    if (category === "necessary") return;
    setChoices((current) => ({ ...current, [category]: !current[category] }));
  };

  if (!visible) return null;

  return (
    <section className="cookie-banner" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-description">
      <div className="cookie-banner__inner">
        <span className="cookie-banner__icon" aria-hidden="true">
          <Icon name="cookie" size={25} />
        </span>

        <div className="cookie-banner__content">
          <p className="eyebrow">Privacy controls</p>
          <h2 id="cookie-title">A small note about cookies</h2>
          <p id="cookie-description">
            V64 Digital uses essential browser storage to keep this website working and remember your
            privacy choices. Optional cookies stay off unless you allow them.
          </p>
          <div className="cookie-banner__meta">
            <Link to="/cookies/" onClick={() => setVisible(false)}>
              Read the Cookie Policy
            </Link>
            <span>Your choice is kept for 12 months.</span>
          </div>
        </div>

        <div className="cookie-banner__actions">
          <button type="button" className="btn btn-primary cookie-btn" onClick={acceptAll}>
            Accept all
          </button>
          <button type="button" className="btn btn-outline cookie-btn" onClick={rejectOptional}>
            Reject optional
          </button>
          <button
            type="button"
            className="cookie-banner__manage"
            aria-expanded={view === "preferences"}
            onClick={() => setView(view === "preferences" ? "summary" : "preferences")}
          >
            {view === "preferences" ? "Hide preferences" : "Manage preferences"}
          </button>
        </div>
      </div>

      {view === "preferences" ? (
        <div className="cookie-preferences">
          <div className="cookie-preferences__head">
            <h3>Cookie preferences</h3>
            <button
              type="button"
              className="cookie-preferences__back"
              onClick={() => setView("summary")}
            >
              Back
            </button>
          </div>

          <p className="cookie-preferences__intro">
            Necessary storage keeps the V64 Digital website secure and working. Everything else is
            optional and remains off by default.
          </p>

          <div className="cookie-preferences__list">
            {categories.map((category) => (
              <div className="cookie-preference" key={category.id}>
                <div className="cookie-preference__text">
                  <strong>
                    {category.label}
                    {category.id === "necessary" ? (
                      <span className="cookie-preference__tag">Always on</span>
                    ) : null}
                  </strong>
                  <p>{category.description}</p>
                </div>
                <label className="cookie-switch">
                  <input
                    type="checkbox"
                    checked={choices[category.id]}
                    disabled={category.id === "necessary"}
                    aria-label={`${category.label} cookies`}
                    onChange={() => toggleCategory(category.id)}
                  />
                  <span className="cookie-switch__track" aria-hidden="true">
                    <span className="cookie-switch__thumb" />
                  </span>
                </label>
              </div>
            ))}
          </div>

          <div className="cookie-preferences__actions">
            <button type="button" className="btn btn-primary cookie-btn" onClick={savePreferences}>
              Save preferences
            </button>
            <button type="button" className="btn btn-outline cookie-btn" onClick={acceptAll}>
              Accept all
            </button>
            <button type="button" className="btn btn-outline cookie-btn" onClick={rejectOptional}>
              Reject optional
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
