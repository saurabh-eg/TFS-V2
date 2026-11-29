/**
 * Tech Field Solution icon set.
 *
 * Our own line icons, drawn on a 24×24 grid with a 1.75 stroke and rounded
 * ends, used on every public page instead of a stock icon library. Each icon
 * takes normal SVG props (className, strokeWidth, size, aria-label…).
 * Without an aria-label an icon is decorative and hidden from screen readers.
 *
 * To add an icon: draw it on the 24×24 grid, add it below with `icon()`,
 * and keep the stroke style the same as the others.
 */
import { forwardRef, type ReactNode, type SVGProps } from "react";

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px (default 24). Tailwind w-/h- classes override it. */
  size?: number | string;
}

export type IconComponent = React.ForwardRefExoticComponent<
  IconProps & React.RefAttributes<SVGSVGElement>
>;

function icon(name: string, children: ReactNode): IconComponent {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 24, strokeWidth = 1.75, className, children: extra, ...props },
    ref
  ) {
    const labelled = Boolean(props["aria-label"] || props["aria-labelledby"]);
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className ? `tfs-icon ${className}` : "tfs-icon"}
        aria-hidden={labelled ? undefined : true}
        role={labelled ? "img" : undefined}
        focusable="false"
        {...props}
      >
        {children}
        {extra}
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}

// ---------------------------------------------------------------------------
// Arrows and chevrons
// ---------------------------------------------------------------------------

export const ArrowRight = icon("ArrowRight", <path d="M4.5 12h15M13.5 6l6 6-6 6" />);
export const ArrowLeft = icon("ArrowLeft", <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />);
export const ArrowUpRight = icon("ArrowUpRight", <path d="M7 17 17 7M8.5 7H17v8.5" />);
export const ChevronDown = icon("ChevronDown", <path d="m6 9.5 6 6 6-6" />);
export const ChevronLeft = icon("ChevronLeft", <path d="m14.5 6-6 6 6 6" />);
export const ChevronRight = icon("ChevronRight", <path d="m9.5 6 6 6-6 6" />);
export const CornerDownLeft = icon("CornerDownLeft", <path d="M19.5 5v6a3 3 0 0 1-3 3h-12M8.5 10l-4 4 4 4" />);
export const ExternalLink = icon(
  "ExternalLink",
  <path d="M14 4h6v6M20 4l-8.5 8.5M17.5 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h4" />
);
export const TrendingUp = icon("TrendingUp", <path d="m3.5 17 5.5-5.5 4 4L20.5 8M15 8h5.5v5.5" />);
export const Upload = icon(
  "Upload",
  <path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 15v3.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V15" />
);
export const Send = icon("Send", <path d="M20.5 3.5 10.8 13.2M20.5 3.5l-6 17-3.7-7.3-7.3-3.7z" />);
export const Repeat = icon(
  "Repeat",
  <path d="m17 2.5 3 3-3 3M4 11.5v-1.5a4.5 4.5 0 0 1 4.5-4.5H20M7 21.5l-3-3 3-3M20 12.5V14a4.5 4.5 0 0 1-4.5 4.5H4" />
);
export const RefreshCw = icon(
  "RefreshCw",
  <path d="M19.5 11A7.5 7.5 0 0 0 6 6.6L4 8.5M4 3.5v5h5M4.5 13A7.5 7.5 0 0 0 18 17.4l2-1.9M20 20.5v-5h-5" />
);

// ---------------------------------------------------------------------------
// Interface
// ---------------------------------------------------------------------------

export const Plus = icon("Plus", <path d="M12 5v14M5 12h14" />);
export const Minus = icon("Minus", <path d="M5 12h14" />);
export const X = icon("X", <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />);
/** Three bars, the last one shorter. */
export const Menu = icon("Menu", <path d="M4 7h16M4 12h16M4 17h10" />);
/** Three lines narrowing down, like a funnel. */
export const Filter = icon("Filter", <path d="M4 6h16M7 12h10M10 18h4" />);
export const Loader2 = icon("Loader2", <path d="M20.5 12A8.5 8.5 0 1 1 14.6 3.9" />);
export const CheckCircle = icon(
  "CheckCircle",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.3 12.4 2.5 2.5 5-5.3" />
  </>
);
export const CheckCircle2 = CheckCircle;
/**
 * Filled seal with a dark tick: the "premium" tick for feature lists.
 * The seal takes the text colour (e.g. text-accent); the tick stays dark.
 */
export const SealCheck = icon(
  "SealCheck",
  <>
    <path
      d="M9.83 3.89Q12 1.8 14.17 3.89Q17.1 3.17 17.94 6.06Q20.83 6.9 20.11 9.83Q22.2 12 20.11 14.17Q20.83 17.1 17.94 17.94Q17.1 20.83 14.17 20.11Q12 22.2 9.83 20.11Q6.9 20.83 6.06 17.94Q3.17 17.1 3.89 14.17Q1.8 12 3.89 9.83Q3.17 6.9 6.06 6.06Q6.9 3.17 9.83 3.89Z"
      fill="currentColor"
      stroke="none"
    />
    <path d="m8.3 12.3 2.5 2.5 4.9-5.2" stroke="var(--tick-color, #0a0a0a)" strokeWidth="2.2" />
  </>
);
/** Shield with a tick, for verified things (e.g. the MSME registration). */
export const BadgeCheck = icon(
  "BadgeCheck",
  <>
    <path d="M12 3 19 5.8v5.4c0 4.4-2.9 8.1-7 9.8-4.1-1.7-7-5.4-7-9.8V5.8z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.4" />
  </>
);
export const HelpCircle = icon(
  "HelpCircle",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.6 9.4a2.5 2.5 0 0 1 4.9.7c0 1.8-2.5 2.2-2.5 3.9M12 17.3v.2" />
  </>
);
export const Eye = icon(
  "Eye",
  <>
    <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="2.8" />
  </>
);
export const EyeOff = icon(
  "EyeOff",
  <path d="M3.5 3.5l17 17M10.4 5.6A8.6 8.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.7 3.4M6.6 6.7C4 8.4 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.7 0 3.2-.5 4.5-1.2M10 10a2.8 2.8 0 0 0 4 4" />
);
export const Lock = icon(
  "Lock",
  <>
    <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" />
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.8v2.4" />
  </>
);
export const Share2 = icon(
  "Share2",
  <>
    <circle cx="17.5" cy="5.5" r="2.5" />
    <circle cx="6.5" cy="12" r="2.5" />
    <circle cx="17.5" cy="18.5" r="2.5" />
    <path d="m8.7 10.7 6.6-3.9M8.7 13.3l6.6 3.9" />
  </>
);
export const Star = icon(
  "Star",
  <path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
);
export const Play = icon("Play", <path d="M7.5 4.8v14.4a.8.8 0 0 0 1.2.7l11.5-7.2a.8.8 0 0 0 0-1.4L8.7 4.1a.8.8 0 0 0-1.2.7z" />);
/** Two open quote marks. */
export const Quote = icon(
  "Quote",
  <path d="M4.5 18.5v-4.5h4.5v4.5zM4.5 14c0-3.6 1.4-6.2 4.5-7.8M14 18.5v-4.5h4.5v4.5zM14 14c0-3.6 1.4-6.2 4.5-7.8" />
);
export const ThumbsUp = icon(
  "ThumbsUp",
  <path d="M7 10.5V20.5H4.5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM7 10.5l3.8-7c1.6 0 2.9 1.3 2.9 2.9V9.5h5a2 2 0 0 1 2 2.3l-1.1 6.9a2 2 0 0 1-2 1.8H7" />
);
export const Lightbulb = icon(
  "Lightbulb",
  <path d="M9.5 18h5M10.3 21h3.4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1v.1h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z" />
);

// ---------------------------------------------------------------------------
// Contact and info
// ---------------------------------------------------------------------------

export const Mail = icon(
  "Mail",
  <>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.8 6.8 8.2 6.2 8.2-6.2" />
  </>
);
export const Phone = icon(
  "Phone",
  <path d="M5.2 3.8h3.2l1.6 4.1-2.1 1.4a11.3 11.3 0 0 0 6.8 6.8l1.4-2.1 4.1 1.6v3.2a2 2 0 0 1-2.2 2A16.3 16.3 0 0 1 3.2 6a2 2 0 0 1 2-2.2z" />
);
export const MapPin = icon(
  "MapPin",
  <>
    <path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>
);
export const Clock = icon(
  "Clock",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.2 2" />
  </>
);
export const Calendar = icon(
  "Calendar",
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>
);
export const Tag = icon(
  "Tag",
  <>
    <path d="M3.5 12.3V4.5a1 1 0 0 1 1-1h7.8a1 1 0 0 1 .7.3l7.7 7.7a1 1 0 0 1 0 1.4l-7.8 7.8a1 1 0 0 1-1.4 0l-7.7-7.7a1 1 0 0 1-.3-.7z" />
    <circle cx="8" cy="8" r="1.4" />
  </>
);
export const User = icon(
  "User",
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
  </>
);
export const Users = icon(
  "Users",
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.7a3.5 3.5 0 0 1 0 6.6M18.2 14.2A6.5 6.5 0 0 1 21.5 20" />
  </>
);
export const Briefcase = icon(
  "Briefcase",
  <>
    <rect x="3" y="7" width="18" height="13" rx="2.5" />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
  </>
);
export const Building2 = icon(
  "Building2",
  <path d="M4.5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M15.5 9h3a1 1 0 0 1 1 1v11M2.5 21h19M8.5 7.5h3M8.5 11.5h3M8.5 15.5h3" />
);
export const Receipt = icon(
  "Receipt",
  <path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21zM9 8h6M9 12h6M9 16h3.5" />
);
export const Home = icon(
  "Home",
  <path d="M4 11 12 4l8 7M6 9.3V20h12V9.3M10 20v-5h4v5" />
);
export const Landmark = icon(
  "Landmark",
  <path d="M3 21h18M4 18h16M4 9.5 12 4l8 5.5zM6.5 9.5V18M10 9.5V18M14 9.5V18M17.5 9.5V18" />
);

// ---------------------------------------------------------------------------
// Tech
// ---------------------------------------------------------------------------

export const Terminal = icon(
  "Terminal",
  <>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="m7 9 3 3-3 3M12.5 15H17" />
  </>
);
export const Cpu = icon(
  "Cpu",
  <>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    <path d="M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5" />
  </>
);
export const Atom = icon(
  "Atom",
  <>
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-60 12 12)" />
  </>
);
export const Sigma = icon("Sigma", <path d="M17.5 6.5V4h-11l6 8-6 8h11v-2.5" />);

// ---------------------------------------------------------------------------
// Social (simple outline versions of each network's mark)
// ---------------------------------------------------------------------------

export const Linkedin = icon(
  "Linkedin",
  <>
    <rect x="3" y="3" width="18" height="18" rx="3.5" />
    <path d="M7.8 10.5v6M7.8 7.4v.2M11.3 16.5v-6M11.3 13.2a2.5 2.5 0 0 1 5 0v3.3" />
  </>
);
/** The X (formerly Twitter) mark. */
export const Twitter = icon(
  "Twitter",
  <path d="M4.5 4h4.3l10.7 16h-4.3zM19.3 4l-6.4 7.2M4.7 20l6.4-7.2" />
);
export const Facebook = icon(
  "Facebook",
  <>
    <rect x="3" y="3" width="18" height="18" rx="3.5" />
    <path d="M15.5 7.5h-1.7a2.3 2.3 0 0 0-2.3 2.3V21M9 13h6" />
  </>
);
export const Instagram = icon(
  "Instagram",
  <>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.2 6.8v.1" />
  </>
);
export const Youtube = icon(
  "Youtube",
  <>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10.3 9.4v5.2l4.5-2.6z" />
  </>
);
export const Github = icon(
  "Github",
  <path d="M6 9.7c0-1 .3-1.9.9-2.7l-.4-3 3 1.2a8.4 8.4 0 0 1 5 0l3-1.2-.4 3c.6.8.9 1.7.9 2.7 0 3.4-2.7 5.6-6 5.6s-6-2.2-6-5.6zM10 15.1c-.6.5-.9 1.3-.9 2.1V21M14 15.1c.6.5.9 1.3.9 2.1V21M9.1 18.6c-2.4.5-3.4-.6-4.3-2" />
);
