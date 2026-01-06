import { fetchFootballData } from "@/lib/api";
import { Clock } from "lucide-react";

// Helper for "12:30 PM"
const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

// Helper for "Jan 3"
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default async function LiveTicker() {
  // Fetch all matches
  const data = await fetchFootballData('/competitions/PL/matches');
  const allMatches = data?.matches || [];

  // 1. Separate matches
  const finishedMatches = allMatches.filter((m: any) => m.status === "FINISHED");
  const upcomingMatches = allMatches.filter((m: any) => m.status !== "FINISHED");

  // 2. Get recent and upcoming
  const recentResults = finishedMatches.slice(-3);
  const nextFixtures = upcomingMatches.slice(0, 5);

  // 3. Combine them
  const tickerMatches = [...recentResults, ...nextFixtures];

  return (
    <div className="w-full bg-neutral-900 border-b border-neutral-800 overflow-hidden py-4">
      <div className="container mx-auto px-4 mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-500 font-bold tracking-wider uppercase text-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Matchday Center
        </div>
      </div>
      
      {/* Scrollable Area */}
      <div className="flex gap-4 overflow-x-auto pb-2 px-4 scrollbar-hide">
        {tickerMatches.map((match: any) => {
          const isLive = match.status === 'IN_PLAY' || match.status === 'PAUSED';
          
          return (
            <div 
              key={match.id} 
              className={`flex-shrink-0 w-64 bg-neutral-950 border rounded-lg p-3 transition-colors ${
                isLive ? 'border-emerald-500/50' : 'border-neutral-800'
              }`}
            >
              {/* Header: Date, Time & Status */}
              <div className="flex justify-between items-center text-xs text-neutral-400 mb-2">
                <span className={`flex items-center gap-1 ${isLive ? 'text-emerald-500 font-bold' : ''}`}>
                  {isLive && <Clock className="w-3 h-3 animate-spin-slow" />}
                  {isLive ? (
                    "LIVE"
                  ) : (
                    <span>{formatDate(match.utcDate)} • {formatTime(match.utcDate)}</span>
                  )}
                </span>
                <span className={match.status === "FINISHED" ? "text-neutral-600" : "text-emerald-600"}>
                  {match.status === "FINISHED" ? "FT" : `MD ${match.matchday}`}
                </span>
              </div>
              
              {/* Scoreboard */}
              <div className="space-y-3">
                {/* Home Team */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    {/* LOGO ADDED HERE */}
                    <img 
                      src={match.homeTeam.crest} 
                      alt={match.homeTeam.shortName} 
                      className="w-6 h-6 object-contain"
                    />
                    <span className="font-semibold text-slate-100 text-sm">
                      {match.homeTeam.shortName}
                    </span>
                  </div>
                  <span className="font-mono text-lg font-bold text-slate-50">
                    {match.score.fullTime.home ?? '-'}
                  </span>
                </div>

                {/* Away Team */}
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-3">
                    {/* LOGO ADDED HERE */}
                    <img 
                      src={match.awayTeam.crest} 
                      alt={match.awayTeam.shortName} 
                      className="w-6 h-6 object-contain"
                    />
                    <span className="font-semibold text-slate-100 text-sm">
                      {match.awayTeam.shortName}
                    </span>
                  </div>
                  <span className="font-mono text-lg font-bold text-slate-50">
                    {match.score.fullTime.away ?? '-'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        
        {tickerMatches.length === 0 && (
          <div className="text-neutral-500 text-sm px-4">No match data available right now.</div>
        )}
      </div>
    </div>
  );
}