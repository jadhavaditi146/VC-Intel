import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, Command } from "lucide-react";
import { mockCompanies } from "@/data/companies";
import { cn } from "@/lib/utils";

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filtered = query.trim().length > 0
    ? mockCompanies
        .filter(
          (c) =>
            c.name.toLowerCase().includes(query.toLowerCase()) ||
            c.sector.toLowerCase().includes(query.toLowerCase()) ||
            c.description.toLowerCase().includes(query.toLowerCase()) ||
            c.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
        )
        .slice(0, 6)
    : [];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-surface-1 text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all text-sm w-64"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="flex-1 text-left">Search companies...</span>
        <kbd className="hidden sm:flex items-center gap-0.5 px-1 py-0.5 rounded text-[10px] bg-surface-3 border border-border">
          <Command className="w-2.5 h-2.5" />K
        </kbd>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
            onClick={() => { setOpen(false); setQuery(""); }}
          />
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg bg-surface-1 border border-border rounded-xl shadow-lg overflow-hidden animate-slide-up">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                autoFocus
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                placeholder="Search companies, sectors, tags..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") { setOpen(false); setQuery(""); }
                  if (e.key === "Enter" && filtered.length > 0) {
                    navigate(`/companies/${filtered[0].id}`);
                    setOpen(false); setQuery("");
                  }
                }}
              />
              <button onClick={() => { setOpen(false); setQuery(""); }}>
                <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
              </button>
            </div>

            {filtered.length > 0 ? (
              <ul className="max-h-80 overflow-y-auto py-2">
                {filtered.map((c) => (
                  <li key={c.id}>
                    <button
                      className="w-full flex items-start gap-3 px-4 py-2.5 hover:bg-surface-2 transition-colors text-left"
                      onClick={() => {
                        navigate(`/companies/${c.id}`);
                        setOpen(false); setQuery("");
                      }}
                    >
                      <div className="w-7 h-7 rounded-md bg-surface-3 border border-border flex items-center justify-center text-xs font-bold text-foreground shrink-0 mt-0.5">
                        {c.name[0]}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">{c.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{c.description.slice(0, 60)}...</p>
                      </div>
                      <div className="shrink-0 flex flex-col items-end gap-1">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface-3 border border-border text-muted-foreground">
                          {c.stage}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{c.sector}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            ) : query.trim().length > 0 ? (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                No companies found for "{query}"
              </div>
            ) : (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                Start typing to search...
              </div>
            )}

            <div className="px-4 py-2 border-t border-border flex items-center justify-between text-[10px] text-muted-foreground">
              <span>{mockCompanies.length} companies in database</span>
              <div className="flex items-center gap-3">
                <span>↵ to open</span>
                <span>esc to close</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
