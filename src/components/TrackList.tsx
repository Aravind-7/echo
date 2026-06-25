import type { Track } from "../api/itunes";
import { usePlayer } from "../context/PlayerContext";

export default function TrackList({ tracks }: { tracks: Track[] }) {
  const { playQueue, current, isPlaying } = usePlayer();

  return (
    <div className="space-y-1">
      {tracks.map((t, i) => {
        const active = current?.id === t.id;
        return (
          <button
            key={t.id}
            onClick={() => playQueue(tracks, i)}
            className={`group flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition hover:bg-white/10 ${
              active ? "bg-white/10" : ""
            }`}
          >
            <span className="w-5 text-center text-sm text-white/40">
              {active && isPlaying ? "♪" : i + 1}
            </span>
            <img src={t.artwork} alt={t.album} className="h-10 w-10 rounded" />
            <div className="min-w-0 flex-1">
              <p className={`truncate text-sm ${active ? "text-brand" : "text-white"}`}>{t.title}</p>
              <p className="truncate text-xs text-white/60">{t.artist}</p>
            </div>
            <span className="truncate text-xs text-white/40">{t.album}</span>
          </button>
        );
      })}
    </div>
  );
}
