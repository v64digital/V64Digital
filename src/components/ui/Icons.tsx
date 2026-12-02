import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "arrow-right"
  | "arrow-down"
  | "arrow-up-right"
  | "chevron-down"
  | "chevron-right"
  | "check"
  | "phone"
  | "mail"
  | "whatsapp"
  | "telegram"
  | "github"
  | "facebook"
  | "tiktok"
  | "youtube"
  | "menu"
  | "close"
  | "search"
  | "code"
  | "layout"
  | "sparkles"
  | "shield"
  | "chart"
  | "tools"
  | "clock"
  | "location"
  | "home"
  | "users"
  | "map"
  | "plus"
  | "minus"
  | "external"
  | "web-services"
  | "members"
  | "lock"
  | "battery"
  | "verified"
  | "cookie";

const viewBoxes: Partial<Record<IconName, string>> = {
  "web-services": "0 0 32 32",
};

const paths: Record<IconName, ReactNode> = {
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  "arrow-down": <path d="M12 5v14M6 13l6 6 6-6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  whatsapp: <><path d="M4 20l1.2-4a8 8 0 1 1 3 3L4 20Z" /><path d="M9 10c0 3 2 5 5 5" /></>,
  telegram: <><path d="M21 4 3 11l5 2 2 6 3-4 5 4 3-15Z" /><path d="m8 13 9-6-5 8" /></>,
  github: <><path d="M9 19c-4 1.5-4-2-6-2.5" /><path d="M15 22v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.4 4.4 0 0 0-.1-3.3S17.4 3.2 15 5a10 10 0 0 0-6 0C6.6 3.2 5.4 3.6 5.4 3.6a4.4 4.4 0 0 0-.1 3.3A4.7 4.7 0 0 0 4 10c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22" /></>,
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v5h4v-5h3l1-4h-4V8a1 1 0 0 1 1-1Z" />,
  tiktok: <path d="M14 3v10.5a3.5 3.5 0 1 1-3-3.5V7a6.5 6.5 0 1 0 6 6.5V9a5 5 0 0 0 3 1V6a3 3 0 0 1-3-3h-3Z" />,
  youtube: <><rect x="3" y="6" width="18" height="12" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  code: <path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 4l-4 16" />,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  sparkles: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 11 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />,
  shield: <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Zm-3 9 2 2 4-4" />,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  tools: <path d="M14 6a4 4 0 0 0 5 5l-8 8a2.8 2.8 0 0 1-4-4l8-8a4 4 0 0 0-1-1Zm-7-3 4 4-5 5-4-4 5-5Z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  location: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M10 20v-6h4v6" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15M15 6v15" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  "web-services": (
    <>
      <path
        fill="currentColor"
        stroke="none"
        d="m22.505 11.637l-5.989-3.5a1 1 0 0 0-1.008-.001l-6.011 3.5A1 1 0 0 0 9 12.5v7a1 1 0 0 0 .497.864l6.011 3.5A.96.96 0 0 0 16 24c.174 0 .36-.045.516-.137l5.989-3.5A1 1 0 0 0 23 19.5v-7a1 1 0 0 0-.495-.863m-6.494-1.48l4.007 2.343l-4.007 2.342l-4.023-2.342zM11 14.24l4 2.33v4.685l-4-2.33zm6 7.025v-4.683l4-2.338v4.683z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="M16 1a1 1 0 0 0-.504.136l-12 7A1 1 0 0 0 3 9v14a1 1 0 0 0 .496.864l12 7a1 1 0 0 0 1.008 0l11-6.417l-1.008-1.727L16 28.842L5 22.426V9.575l11-6.417l11 6.416V17h2V9a1 1 0 0 0-.496-.864l-12-7A1 1 0 0 0 16 1"
      />
    </>
  ),
  members: (
    <path
      fill="currentColor"
      stroke="none"
      d="M3.5 7a5 5 0 1 1 10 0a5 5 0 0 1-10 0M5 14a5 5 0 0 0-5 5v2h17v-2a5 5 0 0 0-5-5zm19 7h-5v-2c0-1.959-.804-3.73-2.1-5H19a5 5 0 0 1 5 5zm-8.5-9a5 5 0 0 1-1.786-.329A6.97 6.97 0 0 0 15.5 7a6.97 6.97 0 0 0-1.787-4.671A5 5 0 1 1 15.5 12"
    />
  ),
  lock: (
    <>
      <path
        fill="currentColor"
        stroke="none"
        fillRule="evenodd"
        d="M5.93 8.96L18.08 8.97A2.58 2.58 0 0 1 20.66 11.55L20.66 20.02A2.58 2.58 0 0 1 18.08 22.6L5.92 22.6A2.58 2.58 0 0 1 3.34 20.02L3.35 11.54A2.58 2.58 0 0 1 5.93 8.96Z M12.23 13.41L12.42 13.47L12.59 13.57L12.74 13.71L12.86 13.87L12.94 14.05L12.99 14.24L13 14.38L13 16.97L12.98 17.17L12.92 17.36L12.83 17.54L12.7 17.69L12.54 17.81L12.36 17.9L12.17 17.96L11.97 17.97L11.77 17.94L11.58 17.88L11.41 17.78L11.26 17.65L11.14 17.49L11.06 17.3L11.01 17.11L11 16.97L11 14.38L11.02 14.18L11.08 13.99L11.18 13.82L11.3 13.66L11.46 13.54L11.64 13.45L11.83 13.39L12.03 13.38Z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="M12 1.47A5.13 5.13 0 0 0 6.87 6.6L6.87 9.46Q6.87 10.27 7.68 10.27L7.68 10.27Q8.49 10.27 8.49 9.46L8.49 6.6A3.51 3.51 0 0 1 15.51 6.6L15.51 9.46Q15.51 10.27 16.32 10.27L16.32 10.27Q17.13 10.27 17.13 9.46L17.13 6.6A5.13 5.13 0 0 0 12 1.47Z"
      />
    </>
  ),
  battery: (
    <>
      <path
        fill="currentColor"
        fillOpacity=".4"
        stroke="none"
        d="M5 5H15C17.20914 5 19 6.79086 19 9V15C19 17.20914 17.20914 19 15 19H5C2.79086 19 1 17.20914 1 15V9C1 6.79086 2.79086 5 5 5Z"
      />
      <path d="M22 9.5L22 14.5" />
    </>
  ),
  verified: (
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.888 21.98q.113.04.225 0C13.084 21.65 20 19.018 20 11.253V4.304a.4.4 0 0 0-.303-.389l-7.6-1.903a.4.4 0 0 0-.194 0l-7.6 1.903A.4.4 0 0 0 4 4.304v6.948c0 7.687 6.918 10.387 7.887 10.728m4.926-13.4a1 1 0 1 0-1.628-1.162l-4.314 6.04l-2.165-2.166a1 1 0 0 0-1.414 1.414l3 3a1 1 0 0 0 1.52-.126z"
    />
  ),
  cookie: (
    <>
      <path d="M20.8 13.5A9 9 0 1 1 10.5 3.2a3.4 3.4 0 0 0 4.2 4.2 3.4 3.4 0 0 0 4.4 4.4 3.4 3.4 0 0 0 1.7 1.7Z" />
      <circle cx="9" cy="10" r=".75" fill="currentColor" stroke="none" />
      <circle cx="13" cy="15" r=".75" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="16" r=".6" fill="currentColor" stroke="none" />
    </>
  ),
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBoxes[name] ?? "0 0 24 24"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
