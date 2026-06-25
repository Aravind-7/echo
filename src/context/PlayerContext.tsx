import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Track } from "../api/itunes";

interface PlayerValue {
  queue: Track[];
  current: Track | null;
  isPlaying: boolean;
  progress: number; // 0..1
  duration: number;
  volume: number;
  playQueue: (tracks: Track[], startIndex: number) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (fraction: number) => void;
  setVolume: (v: number) => void;
}

const PlayerContext = createContext<PlayerValue | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (!audioRef.current) audioRef.current = new Audio();

  const [queue, setQueue] = useState<Track[]>([]);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVol] = useState(0.8);

  const current = queue[index] ?? null;

  // Wire up the single, persistent audio element.
  useEffect(() => {
    const audio = audioRef.current!;
    const onTime = () => {
      setProgress(audio.duration ? audio.currentTime / audio.duration : 0);
      setDuration(audio.duration || 0);
    };
    const onEnded = () => setIndex((i) => (i + 1 < queue.length ? i + 1 : i));
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, [queue.length]);

  // Load and play whenever the current track changes.
  useEffect(() => {
    const audio = audioRef.current!;
    if (!current) return;
    audio.src = current.preview;
    audio.volume = volume;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  const value: PlayerValue = {
    queue,
    current,
    isPlaying,
    progress,
    duration,
    volume,
    playQueue: (tracks, startIndex) => {
      setQueue(tracks);
      setIndex(startIndex);
    },
    toggle: () => {
      const audio = audioRef.current!;
      if (audio.paused) {
        audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    },
    next: () => setIndex((i) => (i + 1 < queue.length ? i + 1 : i)),
    prev: () => setIndex((i) => (i > 0 ? i - 1 : i)),
    seek: (fraction) => {
      const audio = audioRef.current!;
      if (audio.duration) audio.currentTime = fraction * audio.duration;
    },
    setVolume: (v) => {
      setVol(v);
      audioRef.current!.volume = v;
    },
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}
