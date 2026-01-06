// src/components/stats-zone.tsx
import { fetchFootballData } from "@/lib/api";
import StatsWidget from "./stats.widget"; // (or ./stats.widget if you kept that name)

export default async function StatsZone() {
  const data = await fetchFootballData('/competitions/PL/scorers');
  const scorers = data?.scorers || [];

  return (
    <div> {/* Removed h-full here too just to be safe */}
      <StatsWidget scorers={scorers} />
    </div>
  );
}