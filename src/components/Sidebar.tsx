interface Props {
  playlists: string[];
  active: string;
  onSelect: (name: string) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ playlists, active, onSelect, collapsed, onToggle }: Props) {
  return (
    <aside
      className={`hidden flex-none flex-col gap-1 bg-black text-white transition-all duration-300 md:flex ${
        collapsed ? "w-14 p-2" : "w-56 p-4"
      }`}
    >
      {/* Header */}
      <div className={`mb-4 flex items-center ${collapsed ? "justify-center" : "justify-between"}`}>
        {!collapsed && <h1 className="text-2xl font-extrabold text-brand">Echo</h1>}
        <button
          onClick={onToggle}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="rounded p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          )}
        </button>
      </div>

      {/* Section label */}
      {!collapsed && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-white/40">
          Playlists
        </p>
      )}

      {/* Playlist buttons */}
      {playlists.map((p) => (
        <button
          key={p}
          onClick={() => onSelect(p)}
          title={p}
          className={`flex w-full items-center rounded py-2 text-sm transition hover:bg-white/10 ${
            active === p ? "bg-white/10 text-brand" : "text-white/80"
          } ${collapsed ? "justify-center px-0" : "gap-3 px-3"}`}
        >
          <span
            className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold ${
              active === p ? "bg-brand text-black" : "bg-white/10 text-white"
            }`}
          >
            {p.charAt(0)}
          </span>
          {!collapsed && <span className="truncate">{p}</span>}
        </button>
      ))}
    </aside>
  );
}
