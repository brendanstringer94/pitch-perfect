import { fetchNews } from "@/lib/news";
import { ArrowUpRight, Newspaper } from "lucide-react";

// Helper to calculate "2 hours ago"
function formatTimeAgo(dateString: string) {
  const diff = Date.now() - new Date(dateString).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  
  if (hours < 1) return "Just now";
  if (hours === 1) return "1h ago";
  if (hours > 24) return Math.floor(hours / 24) + "d ago";
  return `${hours}h ago`;
}

export default async function NewsFeed() {
  const news = await fetchNews();
  const displayNews = news.slice(0, 5);

  // REMOVED "h-full" from the className below to fix the grey space issue
  return (
    <section className="bg-neutral-900 rounded-xl border border-neutral-800 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-emerald-500 flex items-center gap-2">
          <Newspaper className="w-5 h-5" />
          Latest Headlines
        </h2>
        <span className="text-xs text-neutral-500">Powered by NewsAPI</span>
      </div>

      <div className="space-y-4">
        {displayNews.map((item: any, i: number) => (
          <a 
            key={i} 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group block bg-neutral-950 rounded-lg border border-neutral-800 hover:border-emerald-500/50 transition-all overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row gap-4 p-3">
              <div className="relative w-full sm:w-24 h-32 sm:h-24 flex-shrink-0 rounded-md overflow-hidden bg-neutral-800">
                {item.urlToImage ? (
                  <img 
                    src={item.urlToImage} 
                    alt={item.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-600">
                    <Newspaper className="w-8 h-8" />
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-slate-200 leading-tight group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-2">
                    {item.description}
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-900">
                  <span className="text-[10px] uppercase tracking-wider text-emerald-600 font-bold">
                    {item.source.name}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-neutral-500">
                    {formatTimeAgo(item.publishedAt)}
                    <ArrowUpRight className="w-3 h-3 group-hover:text-emerald-500" />
                  </div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}