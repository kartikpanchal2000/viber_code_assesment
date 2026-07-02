import type { ReactElement, SVGProps } from "react";

export type IconName =
  | "instagram"
  | "youtube"
  | "tiktok"
  | "search"
  | "check"
  | "plus"
  | "x"
  | "trash"
  | "list"
  | "arrowLeft"
  | "verified"
  | "external"
  | "spinner";

const paths: Record<IconName, ReactElement> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: (
    <path d="M14 3v10.6a3.4 3.4 0 1 1-2.4-3.26V13a1.4 1.4 0 1 0 1 1.34V3h1.4a4.6 4.6 0 0 0 4 4.1V9.5a6.9 6.9 0 0 1-4-1.4V3z" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4.35-4.35" />
    </>
  ),
  check: <path d="M5 13l4 4L19 7" />,
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  x: (
    <>
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V4h6v3" />
      <path d="M6 7l1 13h10l1-13" />
    </>
  ),
  list: (
    <>
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M3 6h.01" />
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </>
  ),
  verified: (
    <path
      d="M12 2l2.2 1.5 2.6-.3 1 2.4 2.4 1-.3 2.6L21.4 12l-1.5 2.2.3 2.6-2.4 1-1 2.4-2.6-.3L12 22l-2.2-1.5-2.6.3-1-2.4-2.4-1 .3-2.6L2.6 12l1.5-2.2-.3-2.6 2.4-1 1-2.4 2.6.3z"
      fill="currentColor"
      stroke="none"
    />
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M10 14L20 4" />
      <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
    </>
  ),
  spinner: (
    <>
      <circle cx="12" cy="12" r="9" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </>
  ),
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 18, className, ...rest }: IconProps) {
  const isFilled = name === "verified";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={isFilled ? 0 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
