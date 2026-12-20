/** 
   * Created with claude AI
   * 
   * please finish the styling for the profile part in tailwind based on this screenshot. Rewrite the existing css to tailwind as well and make the css more readable
   * ## Added return code blocks for frontend files and css files.
  */

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    viewBox: "0 0 24 24",
} as const;

export const SearchIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></svg>
);

export const UnreadIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><path d="M3 6h17M3 11h8M3 16h8M15 11l5 5M20 11l-5 5" /></svg>
);

export const ChatIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><path d="M21 12a9 9 0 0 1-13 8l-5 1 1-5A9 9 0 1 1 21 12Z" /></svg>
);

export const SmileIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></svg>
);

export const SendIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z" /></svg>
);

export const MailIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);

export const SettingsIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><path d="M3 7h11M20 7h1M3 17h1M10 17h11" /><circle cx="17" cy="7" r="3" /><circle cx="7" cy="17" r="3" /></svg>
);

export const LogoutIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
);

export const CloseIcon =(p: IconProps) => (
    <svg {...stroke} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>
);

export const BackIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><path d="m15 18-6-6 6-6" /></svg>
);

export const ChevronIcon = (p: IconProps) => (
    <svg {...stroke} {...p}><path d="m6 9 6 6 6-6" /></svg>
);
