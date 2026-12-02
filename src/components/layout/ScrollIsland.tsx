import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { siteConfig } from "../../data/siteConfig";
import { usePathname } from "../../utils/router";
import { Icon } from "../ui/Icons";

export function ScrollIsland() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const next =
        scrollable <= 8
          ? 100
          : Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100)));
      setProgress(next);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("load", updateProgress);

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateProgress) : null;
    observer?.observe(document.body);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("load", updateProgress);
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 960px)");
    const onChange = () => {
      if (!query.matches) setOpen(false);
    };
    onChange();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !popoverRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="scroll-island" ref={rootRef}>
      <button
        type="button"
        className="scroll-island__button"
        aria-expanded={open}
        aria-controls="v64-site-verification"
        aria-label={`Page scroll progress ${progress} percent. Open V64 Digital website verification.`}
        title="Page progress. Open website verification."
        onClick={() => setOpen((current) => !current)}
      >
        <span className="scroll-island__body">
          <span className="scroll-island__fill" style={{ width: `${progress}%` }} aria-hidden="true" />
          <span className="scroll-island__lock" aria-hidden="true">
            <Icon name="lock" size={13} />
          </span>
          <span className="scroll-island__value">{progress}%</span>
        </span>
        <span className="scroll-island__cap" aria-hidden="true" />
      </button>

      {open
        ? createPortal(
            <div
              ref={popoverRef}
              className="scroll-island__popover"
              id="v64-site-verification"
              role="dialog"
              aria-labelledby="v64-verification-title"
            >
              <div className="scroll-island__popover-head">
                <span className="scroll-island__verified-icon">
                  <Icon name="verified" size={25} />
                </span>
                <div className="scroll-island__popover-title">
                  <p className="eyebrow">Verified website</p>
                  <h2 id="v64-verification-title">You are on the official V64 Digital website.</h2>
                </div>
                <button
                  type="button"
                  className="scroll-island__close"
                  aria-label="Close website verification"
                  autoFocus
                  onClick={() => setOpen(false)}
                >
                  <Icon name="close" size={16} />
                </button>
              </div>

              <p className="scroll-island__copy">
                You are currently browsing the official V64 Digital website, built and maintained by
                V64 Digital in Ibadan, Oyo State, Nigeria.
              </p>

              <div className="scroll-island__checks">
                <span>
                  <Icon name="verified" size={15} /> Official V64 Digital website
                </span>
                <span>
                  <Icon name="lock" size={15} /> Look for HTTPS before sharing personal details
                </span>
              </div>

              <div className="scroll-island__progress">
                <div className="scroll-island__progress-head">
                  <span>
                    <Icon name="battery" size={17} /> Page progress
                  </span>
                  <strong>{progress}%</strong>
                </div>
                <div className="scroll-island__track" aria-hidden="true">
                  <span style={{ width: `${progress}%` }} />
                </div>
                <p>The battery in the header follows your scroll position on this page.</p>
              </div>

              <div className="scroll-island__foot">
                <a href={siteConfig.website} target="_blank" rel="noreferrer">
                  v64digital.com
                </a>
                <button type="button" className="scroll-island__continue" onClick={() => setOpen(false)}>
                  Continue browsing
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
