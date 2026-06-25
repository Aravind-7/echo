import { usePlayer } from "../context/PlayerContext";

function fmt(seconds: number) {
  if (!seconds || !isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Player() {
  const { current, isPlaying, progress, duration, volume, toggle, next, prev, seek, setVolume } =
    usePlayer();

  if (!current)
    return (
      <footer className="flex h-20 items-center justify-center border-t border-white/10 bg-black text-sm text-white/40">
        Pick a track to start listening
      </footer>
    );

  return (
    <footer className="flex h-20 items-center gap-4 border-t border-white/10 bg-black px-4 text-white">
      <div className="flex w-1/4 min-w-0 items-center gap-3">
        <img src={current.artwork} alt={current.album} className="h-12 w-12 rounded" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{current.title}</p>
          <p className="truncate text-xs text-white/60">{current.artist}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center gap-1">
        <div className="flex items-center gap-5">
          <button onClick={prev} className="text-white/70 hover:text-white" aria-label="Previous">
            ⏮
          </button>
          <button
            onClick={toggle}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={next} className="text-white/70 hover:text-white" aria-label="Next">
            ⏭
          </button>
        </div>
        <div className="flex w-full max-w-md items-center gap-2 text-[10px] text-white/50">
          <span>{fmt(progress * duration)}</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={progress}
            onChange={(e) => seek(parseFloat(e.target.value))}
            className="h-1 flex-1 accent-brand"
            aria-label="Seek"
          />
          <span>{fmt(duration)}</span>
        </div>
      </div>

      <div className="flex w-1/4 items-center justify-end gap-2">
        <span className="text-white/60">🔊</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="h-1 w-24 accent-brand"
          aria-label="Volume"
        />
      </div>
    </footer>
  );
}
