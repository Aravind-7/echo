export interface Track {
  id: number;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  preview: string; // 30s preview mp3
}

interface RawTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl: string;
}

// The iTunes Search API is free, keyless and CORS-enabled — perfect for a
// browser-only music demo. It returns 30-second preview clips.
export async function searchTracks(term: string): Promise<Track[]> {
  const url = `https://itunes.apple.com/search?media=music&limit=40&term=${encodeURIComponent(
    term
  )}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Search failed");
  const data: { results: RawTrack[] } = await res.json();
  return data.results
    .filter((t) => t.previewUrl)
    .map((t) => ({
      id: t.trackId,
      title: t.trackName,
      artist: t.artistName,
      album: t.collectionName,
      artwork: t.artworkUrl100.replace("100x100", "300x300"),
      preview: t.previewUrl,
    }));
}
