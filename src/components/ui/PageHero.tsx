import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "../layout/Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  actions,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  crumbs: Crumb[];
  actions?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`page-hero${compact ? " page-hero-compact" : ""}`}>
      <Breadcrumbs items={crumbs} />
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>
          {actions ? <div className="hero-actions">{actions}</div> : null}
        </div>
        {children ? <div className="page-hero-aside">{children}</div> : null}
      </div>
    </section>
  );
}
