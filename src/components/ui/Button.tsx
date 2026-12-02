import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icons";
import { Link } from "../../utils/router";

type ButtonProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "light";
  icon?: IconName;
  external?: boolean;
  className?: string;
};

export function Button({ to, children, variant = "primary", icon = "arrow-right", external = false, className = "" }: ButtonProps) {
  const classes = `btn btn-${variant}${className ? ` ${className}` : ""}`;
  const content = (
    <>
      <span>{children}</span>
      <Icon name={icon} size={18} />
    </>
  );

  const isExternal = external || /^(https?:|mailto:|tel:|sms:)/i.test(to);

  if (isExternal) {
    const opensNewTab = /^https?:/i.test(to);
    return (
      <a
        href={to}
        className={classes}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  );
}
