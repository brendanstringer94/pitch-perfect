import { fetchFootballData } from "@/lib/api";

export default async function Standings() {
  const data = await fetchFootballData('/competitions/PL/standings');
  const table = data?.standings?.[0]?.table || [];

  return (
    <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
      <div className="p-4 border-b border-neutral-800 flex justify-between items-center">
        <h3 className="font-bold text-slate-100">Premier League Table</h3>
        <span className="text-xs text-neutral-500">Live</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-neutral-400 uppercase bg-neutral-950">
            <tr>
              <th className="px-4 py-3 w-12 text-center">#</th>
              <th className="px-4 py-3">Team</th>
              <th className="px-4 py-3 text-center">MP</th>
              <th className="px-4 py-3 text-center hidden sm:table-cell">GD</th>
              <th className="px-4 py-3 text-center font-bold text-emerald-500">Pts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {table.map((row: any) => {
              let rankColor = "text-neutral-500";
              let borderClass = "";
              
              if (row.position <= 4) {
                 borderClass = "border-l-4 border-emerald-500"; // UCL
                 rankColor = "text-emerald-500 font-bold";
              } else if (row.position >= 18) {
                 borderClass = "border-l-4 border-red-500"; // Relegation
                 rankColor = "text-red-500 font-bold";
              }

              return (
                <tr key={row.team.id} className={`hover:bg-neutral-800/50 transition-colors ${borderClass}`}>
                  <td className={`px-4 py-3 text-center ${rankColor}`}>{row.position}</td>
                  <td className="px-4 py-3 font-medium text-slate-200 flex items-center gap-2">
                    <img src={row.team.crest} alt="" className="w-5 h-5 object-contain" />
                    {row.team.shortName}
                  </td>
                  <td className="px-4 py-3 text-center text-neutral-400">{row.playedGames}</td>
                  <td className="px-4 py-3 text-center text-neutral-400 hidden sm:table-cell">
                    {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                  </td>
                  <td className="px-4 py-3 text-center font-bold text-slate-100">{row.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}