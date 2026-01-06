import LiveTicker from "@/components/live-ticker";
import NewsFeed from "@/components/news-feed";
import Standings from "@/components/standings";
import StatsZone from "@/components/stats-zone";
import { Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30">
      
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Pitch<span className="text-emerald-500">Perfect</span></h1>
          </div>
          <button className="text-sm font-medium bg-neutral-800 hover:bg-neutral-700 px-4 py-2 rounded-full transition-colors text-emerald-400">
            Sign In
          </button>
        </div>
      </header>

      {/* Hero: Live Scoreboard */}
      <LiveTicker />

      {/* Main Grid Layout */}
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (News & Stats) - Spans 8 cols */}
        <div className="lg:col-span-8 space-y-8">
          <NewsFeed />
          <StatsZone />
        </div>

        {/* Right Column (Standings) - Spans 4 cols */}
        <div className="lg:col-span-4">
          <div className="sticky top-24">
             <Standings />
          </div>
        </div>

      </div>
    </main>
  );
}