import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import TrackList from "./components/TrackList";
import AuthPage from "./components/AuthPage";
import { searchTracks, type Track } from "./api/itunes";
import { useAuth } from "./context/AuthContext";

const PLAYLISTS = ["Today's Hits", "Rock Classics", "Lofi Beats", "Jazz Vibes", "Pop Mix"];

export default function App() {
  const { user, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [playlist, setPlaylist] = useState(PLAYLISTS[0]);
  const [query, setQuery] = useState("");
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // All hooks must run before any conditional return.
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    const term = query.trim() || playlist;
    setLoading(true);
    setError("");
    const id = setTimeout(() => {
      searchTracks(term)
        .then((res) => !cancelled && setTracks(res))
        .catch(() => !cancelled && setError("Couldn't load tracks. Try again."))
        .finally(() => !cancelled && setLoading(false));
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [playlist, query, user]);

  if (!user) return <AuthPage />;

  const heading = query.trim() ? `Results for "${query}"` : playlist;

  return (
    <div className="flex h-screen flex-col bg-[#121212] text-white">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          playlists={PLAYLISTS}
          active={query.trim() ? "" : playlist}
          onSelect={(p) => {
            setQuery("");
            setPlaylist(p);
          }}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
        />

        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#1f1f1f] to-[#121212] p-6">
          {/* Top bar */}
          <div className="mb-6 flex items-center gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search songs or artists…"
              className="flex-1 max-w-md rounded-full bg-white/10 px-4 py-2 text-sm outline-none placeholder:text-white/40 focus:bg-white/20"
            />
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-sm text-white/60 sm:block">{user.name}</span>
              <button
                onClick={logout}
                className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/70 transition hover:bg-white/20 hover:text-white"
              >
                Sign out
              </button>
            </div>
          </div>

          <h2 className="mb-4 text-2xl font-bold">{heading}</h2>

          {loading && <p className="text-white/50">Loading…</p>}
          {error && <p className="text-red-400">{error}</p>}
          {!loading && !error && <TrackList tracks={tracks} />}
        </main>
      </div>

      <Player />
    </div>
  );
}
