import type { Service } from "../../data/services";
import { getCategory } from "../../data/services";
import { Icon } from "./Icons";
import { Link } from "../../utils/router";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const category = getCategory(service.category);
  return (
    <Link to={`/services/${service.slug}/`} className="service-card" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="service-card-top">
        <span className="service-icon">
          <Icon name={category?.icon ?? "layout"} size={24} />
        </span>
        <span className="service-category">{category?.shortTitle ?? service.category}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="card-link">
        Explore service <Icon name="arrow-right" size={17} />
      </span>
    </Link>
  );
}
