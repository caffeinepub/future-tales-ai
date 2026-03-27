export const CYAN = "#19E6FF";
export const PURPLE = "#B24CFF";
export const MAGENTA = "#FF4FD8";
export const BG_DEEP = "#070A12";
export const BG_NAV = "#0B1630";
export const TEXT = "#E9EEF7";
export const MUTED = "#A6B0C3";

export const glassCard: React.CSSProperties = {
  background: "rgba(18,22,34,0.6)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.10)",
  borderRadius: 16,
};

export const neonInput: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: 10,
  padding: "13px 16px",
  color: TEXT,
  fontSize: 15,
  outline: "none",
  fontFamily: "'GeneralSans', system-ui, sans-serif",
  transition: "border-color 0.2s, box-shadow 0.2s",
  boxSizing: "border-box" as const,
};

export function cyanGlow(intensity = 0.5) {
  return `0 0 20px rgba(25,230,255,${intensity})`;
}
export function purpleGlow(intensity = 0.5) {
  return `0 0 20px rgba(178,76,255,${intensity})`;
}
