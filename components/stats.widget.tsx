"use client";

import { User } from "lucide-react";

export default function StatsWidget({ scorers }: { scorers: any[] }) {
  // Safe Check: If scorers is missing/null, use an empty list
  const safeScorers = scorers || [];
  const topScorers = safeScorers.slice(0, 10);

  return (
    <div className="bg-neutral-900 rounded-xl border border-neutral-800 flex flex-col">
      
      {/* Header */}
      <div className="p-4 border-b border-neutral-800">
        <h3 className="font-bold text-slate-100 flex items-center gap-2">
           <div className="w-1 h-4 bg-emerald-500 rounded-full" />
           Golden Boot Race
        </h3>
      </div>

      {/* List Area */}
      <div className="p-2 space-y-1">
        {topScorers.map((item: any, i: number) => {
          // SAFETY CHECKS ADDED HERE (?)
          const name = item?.player?.name || "Unknown Player";
          const teamName = item?.team?.shortName || item?.team?.name || "Unknown Team";
          const crest = item?.team?.crest || "";
          const goals = item?.goals || 0;

          return (
            <div key={item?.player?.id || i} className="flex items-center justify-between p-2 rounded-lg hover:bg-neutral-800 transition-colors group">
              <div className="flex items-center gap-3">
                {/* Rank Number */}
                <span className={`font-mono text-sm w-4 text-center ${i < 3 ? 'text-emerald-500 font-bold' : 'text-neutral-600'}`}>
                  {i + 1}
                </span>
                
                {/* Team Crest */}
                <div className="relative">
                    {crest ? (
                      <img src={crest} alt={teamName} className="w-8 h-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                    ) : (
                      <div className="w-8 h-8 bg-neutral-800 rounded-full" />
                    )}
                    
                    {/* Tiny User Icon Overlay */}
                    <div className="absolute -bottom-1 -right-1 bg-neutral-900 rounded-full p-0.5">
                       <User className="w-3 h-3 text-neutral-400" />
                    </div>
                </div>

                {/* Name & Team */}
                <div>
                  <p className="text-sm font-semibold text-slate-200 leading-none">{name}</p>
                  <p className="text-[10px] text-neutral-500 mt-1">{teamName}</p>
                </div>
              </div>

              {/* Goal Count */}
              <div className="text-right">
                 <span className="text-lg font-bold text-slate-100">{goals}</span>
                 <p className="text-[9px] uppercase text-neutral-600 font-bold hidden group-hover:block">Goals</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}