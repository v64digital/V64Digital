import { useEffect, useState } from "react";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

const NAVIGATION_EVENT = "v64:navigate";

function normalise(path: string): string {
  const pathname = path.split(/[?#]/)[0] || "/";
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

export function currentPath(): string {
  return normalise(window.location.pathname);
}

export function navigate(to: string, options?: { replace?: boolean }): void {
  const url = new URL(to, window.location.href);
  const next = `${url.pathname}${url.search}${url.hash}`;
  if (options?.replace) window.history.replaceState({}, "", next);
  else window.history.pushState({}, "", next);
  window.dispatchEvent(new Event(NAVIGATION_EVENT));
  if (!url.hash) window.scrollTo({ top: 0, behavior: "auto" });
}

export function usePathname(): string {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const update = () => setPath(currentPath());
    window.addEventListener("popstate", update);
    window.addEventListener(NAVIGATION_EVENT, update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener(NAVIGATION_EVENT, update);
    };
  }, []);
  return path;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
  children: ReactNode;
};

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const url = new URL(to, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (rest.target && rest.target !== "_self") return;

    event.preventDefault();
    navigate(`${url.pathname}${url.search}${url.hash}`);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export function isActivePath(path: string, href: string): boolean {
  if (href === "/") return path === "/";
  const clean = normalise(href);
  return path === clean || path.startsWith(`${clean}/`);
}
