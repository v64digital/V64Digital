import { useState } from "react";
import { Icon } from "./Icons";

export type AccordionItem = {
  question: string;
  answer: string;
};

export function Accordion({ items, initialOpen = 0 }: { items: AccordionItem[]; initialOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(initialOpen);

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`accordion-item${isOpen ? " is-open" : ""}`} key={item.question}>
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${index}`}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span>{item.question}</span>
              <span className="accordion-icon">
                <Icon name={isOpen ? "minus" : "plus"} size={18} />
              </span>
            </button>
            <div className="accordion-panel" id={`accordion-panel-${index}`} hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
