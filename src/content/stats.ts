/**
 * Homepage counters (StatsSection). Edit here.
 * Moved from data/admin-settings.json on 2026-11-27; the values are the ones
 * shown on the live site that day. Keep them true: buyers check.
 */

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 25, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Team Members" },
];
