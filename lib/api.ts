const API_TOKEN = 'efe0f1c4e536459187761e6716f001bf';
const BASE_URL = 'https://api.football-data.org/v4';

export const fetchFootballData = async (endpoint: string) => {
  // We force no-store to get fresh data, or use revalidate for caching
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      'X-Auth-Token': API_TOKEN,
    },
    next: { revalidate: 60 }, // Check for updates every 60 seconds
  });

  if (!res.ok) {
    console.error(`API Error: ${res.status} ${res.statusText}`);
    return null;
  }
  return res.json();
};