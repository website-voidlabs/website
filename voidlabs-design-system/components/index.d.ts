/** voidlabs components, exposed on window.Voidlabs. Load tokens.css, bundle.css, React 18 and bundle.js. */
export type LogoVariant = 'wordmark' | 'short' | 'stacked' | 'symbol';
export interface LogoProps {
  /** Lockup. Default 'wordmark'. */
  variant?: LogoVariant;
  /** 'color' keeps the orbit red; 'mono' draws it in the letters' ink with a cut gap. Default 'color'. */
  tone?: 'color' | 'mono';
  /** Height in px. Width follows the lockup. Default 40. */
  size?: number;
  /** Accessible name. Default 'voidlabs'. */
  title?: string;
  /** Orbit stroke in logo units. Default 9; use 14 to 16 below 32px tall. */
  ringWeight?: number;
  className?: string;
  /** Set '--orbit' here to change the ring on an approved ground (white on orbit red). */
  style?: Record<string, string | number>;
}
export interface OrbitLoaderProps {
  /** Height in px. Default 48. */
  size?: number;
  /** Accessible name. Default 'Loading'. */
  label?: string;
  /** Visible status line, e.g. 'Acquiring signal'. */
  children?: any;
}
export type IconName = 'orbit' | 'satellite' | 'launch' | 'ground-station' | 'signal' | 'telemetry' | 'clock' | 'check' | 'close' | 'plus' | 'info' | 'caution' | 'fault' | 'external' | 'search' | 'menu';
export interface IconProps {
  name: IconName;
  /** 16, 20 or 24. Default 20. */
  size?: 16 | 20 | 24;
  /** Accessible name when the icon stands alone. Omit when text sits beside it. */
  label?: string;
  className?: string;
}
export interface ButtonProps {
  /** Default 'secondary'. One 'primary' per view; 'destructive' for abort, delete and safe-mode actions. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  /** sm 32px, md 40px, lg 48px. Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
  icon?: IconName;
  iconEnd?: IconName;
  disabled?: boolean;
  onClick?: (e: any) => void;
  type?: 'button' | 'submit' | 'reset';
  children?: any;
}
export type Status = 'nominal' | 'caution' | 'fault' | 'offline';
export interface StatusPillProps {
  status?: Status;
  /** Replaces the default word, e.g. 'In contact'. */
  children?: any;
}
export interface NoticeProps {
  /** Default 'info'. 'fault' is announced as an alert. */
  tone?: 'info' | 'nominal' | 'caution' | 'fault';
  /** One short line naming what happened. */
  title?: string;
  /** Consequence and next step. */
  children?: any;
  /** Optional small Button. */
  action?: any;
}
export interface TelemetryProps {
  label: string;
  /** Pre-formatted with a fixed precision, e.g. '525.3'. */
  value: string;
  /** SI symbol, e.g. 'km/s'. */
  unit?: string;
  status?: Status;
  /** Source or trend line. */
  detail?: string;
  size?: 'md' | 'lg';
}
export interface CountdownProps {
  /** Seconds until the event; negative counts up as T+. */
  seconds: number;
  /** Tick once per second. */
  live?: boolean;
  label?: string;
}
export interface TextFieldProps {
  label: string;
  unit?: string;
  hint?: string;
  /** Replaces the hint and marks the field invalid. Write it as the fix. */
  error?: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (e: any) => void;
}
export interface NavBarProps {
  links?: { label: string; href?: string; current?: boolean }[];
  homeHref?: string;
  /** One element, normally a small primary Button. */
  action?: any;
}

/* ---- Graphics: built from the logo's orbit geometry; theme-aware. */
export interface OrbitFieldProps {
  /** Minimum height in px. Default 360. */
  height?: number;
  /** Planet position as fractions of the frame. Default 0.72, 0.58. */
  x?: number;
  y?: number;
  /** Content laid over the field; keep it on the side away from the planet. */
  children?: any;
}
export interface GroundTrackProps {
  /** Height in px. Default 240. */
  height?: number;
  /** Satellite position along the width, 0 to 1. Default 0.62. */
  position?: number;
  /** Accessible name when meaningful; otherwise decorative. */
  label?: string;
}
export interface MoonGridProps {
  /** Dot spacing in px; the tile repeats every 8 dots. Default 24. */
  pitch?: number;
  /** Minimum height in px. Default 200. */
  height?: number;
  children?: any;
}
export interface EclipseProps {
  /** Size in px. Default 240. */
  size?: number;
  label?: string;
}
/** OrbitDivider takes no props; it fills its container's width. */
export interface OrbitDividerProps {}
export interface TransitStripProps {
  /** Frames. Default 8. */
  count?: number;
  /** Frame size in px. Default 64. */
  cell?: number;
  label?: string;
}
export interface ImageFrameProps {
  /** The image, video or graphic; cropped to fill. */
  children: any;
  height?: number;
  /** Short real data: coordinates, a UTC timestamp, a spacecraft ID. */
  caption?: string;
  /** Hide the centre cross. Default true (shown). */
  cross?: boolean;
}
