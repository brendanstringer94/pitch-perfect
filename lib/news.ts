// lib/news.ts

// I added quotes around your key below:
const NEWS_API_KEY = '4c27ec594c6848d08c74dfaf4bf27de2'; 

export async function fetchNews() {
  // We search for "Premier League" specifically
  const url = `https://newsapi.org/v2/everything?q=Premier League&language=en&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour
    
    if (!res.ok) {
      throw new Error("Failed to fetch news");
    }

    const data = await res.json();
    
    // Return only the first 6 articles that have valid images
    return data.articles
      .filter((article: any) => article.urlToImage && article.title !== "[Removed]")
      .slice(0, 6);
      
  } catch (error) {
    console.error("News API Error:", error);
    return [];
  }
}