/**
 * Homepage counters (StatsSection). Edit here.
 * Keep them true: buyers check. The start year comes from the Udyam
 * certificate (registered 13 Nov 2025). Team size is deliberately not shown.
 */

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Projects Delivered" },
  { value: 10, suffix: "+", label: "Clients Served" },
  { value: 24, suffix: "/7", label: "Support" },
  { value: 2025, suffix: "", label: "Established" },
];
