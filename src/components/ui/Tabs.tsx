import { useState } from "react";
import type { ReactNode } from "react";

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

export function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist" aria-label="Service categories">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={active === index}
            aria-controls={`panel-${item.id}`}
            className={`tab-button${active === index ? " is-active" : ""}`}
            onClick={() => setActive(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          className="tab-panel"
          hidden={active !== index}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
