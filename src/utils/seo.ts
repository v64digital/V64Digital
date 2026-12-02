import { useEffect } from "react";

function setMeta(selector: string, attribute: "name" | "property", value: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export function usePageMeta(title: string, description: string, image = "/images/blog/blog-plan-build-improve.svg"): void {
  useEffect(() => {
    document.title = title.includes("V64 Digital") ? title : `${title} | V64 Digital`;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:image"]', "property", "og:image", image);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
  }, [title, description, image]);
}
