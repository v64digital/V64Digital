import { Icon } from "../ui/Icons";
import { Link } from "../../utils/router";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="container">
        <Link to="/" aria-label="Home">
          Home
        </Link>
        {items.map((item, index) => (
          <span className="breadcrumb-part" key={`${item.label}-${index}`}>
            <Icon name="chevron-right" size={14} />
            {item.href ? <Link to={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </span>
        ))}
      </div>
    </nav>
  );
}
