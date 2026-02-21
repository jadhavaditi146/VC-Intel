import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Trash2,
  Play,
  Clock,
  ChevronRight,
  Star,
  Plus,
  X,
  Filter,
  Tag,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { savedSearchStorage, type SavedSearch } from "@/lib/localStorage";
import { mockCompanies } from "@/data/companies";
import { cn } from "@/lib/utils";

function formatRelative(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function runSearch(search: SavedSearch) {
  return mockCompanies.filter((c) => {
    const q = search.query.toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.sector.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q));

    const matchesSectors =
      !search.filters.sectors?.length ||
      search.filters.sectors.includes(c.sector);

    const matchesStages =
      !search.filters.stages?.length ||
      search.filters.stages.includes(c.stage);

    return matchesQuery && matchesSectors && matchesStages;
  });
}

export default function SavedPage() {
  const navigate = useNavigate();
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [selectedSearch, setSelectedSearch] = useState<SavedSearch | null>(null);
  const [results, setResults] = useState<typeof mockCompanies>([]);

  useEffect(() => {
    const data = savedSearchStorage.getAll();
    setSearches(data);
  }, []);

  function refresh() {
    const data = savedSearchStorage.getAll();
    setSearches(data);
  }

  function handleRun(search: SavedSearch) {
    const r = runSearch(search);
    savedSearchStorage.updateLastRun(search.id, r.length);
    setSelectedSearch({ ...search, lastRunAt: new Date().toISOString(), resultCount: r.length });
    setResults(r);
    refresh();
  }

  function handleDelete(id: string) {
    savedSearchStorage.delete(id);
    if (selectedSearch?.id === id) {
      setSelectedSearch(null);
      setResults([]);
    }
    refresh();
  }

  return (
    <AppLayout
      title="Saved Searches"
      subtitle="Re-run and manage your saved search queries"
    >
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-72 border-r border-border shrink-0 overflow-y-auto">
          <div className="p-3 space-y-1">
            {searches.length === 0 ? (
              <div className="px-3 py-8 text-center text-xs text-muted-foreground">
                <Star className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-40" />
                No saved searches yet.
                <br />
                <br />
                Go to the{" "}
                <button
                  onClick={() => navigate("/companies")}
                  className="text-primary hover:underline"
                >
                  Companies page
                </button>{" "}
                and click "Save Search" to save a query.
              </div>
            ) : (
              searches.map((search) => (
                <div
                  key={search.id}
                  className={cn(
                    "flex items-start gap-2 px-3 py-2.5 rounded-lg cursor-pointer group transition-colors",
                    selectedSearch?.id === search.id
                      ? "bg-surface-2 text-foreground"
                      : "text-muted-foreground hover:bg-surface-1 hover:text-foreground"
                  )}
                  onClick={() => handleRun(search)}
                >
                  <Search className={cn(
                    "w-4 h-4 mt-0.5 shrink-0",
                    selectedSearch?.id === search.id ? "text-primary" : ""
                  )} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate text-foreground">{search.name}</p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      {search.query && (
                        <span className="text-[10px] text-muted-foreground font-mono">
                          "{search.query}"
                        </span>
                      )}
                      {(search.filters.sectors?.length ?? 0) + (search.filters.stages?.length ?? 0) > 0 && (
                        <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                          <Filter className="w-2.5 h-2.5" />
                          {(search.filters.sectors?.length ?? 0) + (search.filters.stages?.length ?? 0)} filters
                        </span>
                      )}
                    </div>
                    {search.lastRunAt && (
                      <p className="text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {formatRelative(search.lastRunAt)} · {search.resultCount} results
                      </p>
                    )}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(search.id); }}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-brand-red transition-all shrink-0 mt-0.5"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {!selectedSearch ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
              <Star className="w-12 h-12 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">No search selected</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {searches.length === 0
                    ? "Save searches from the Companies page to run them here."
                    : "Select a saved search from the sidebar to run it."}
                </p>
              </div>
              <button
                onClick={() => navigate("/companies")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <Search className="w-4 h-4" /> Browse Companies
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              {/* Search header */}
              <div className="bg-surface-1 border border-border rounded-xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-base font-bold text-foreground">{selectedSearch.name}</h2>
                    <div className="flex items-center gap-3 mt-2 flex-wrap">
                      {selectedSearch.query && (
                        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-2 border border-border text-xs">
                          <Search className="w-3 h-3 text-muted-foreground" />
                          <span className="font-mono text-foreground">"{selectedSearch.query}"</span>
                        </span>
                      )}
                      {selectedSearch.filters.sectors?.map((s) => (
                        <span key={s} className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-border text-[10px] text-muted-foreground bg-surface-2">
                          <Tag className="w-2.5 h-2.5" /> {s}
                        </span>
                      ))}
                      {selectedSearch.filters.stages?.map((s) => (
                        <span key={s} className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-border text-[10px] text-muted-foreground bg-surface-2">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleRun(selectedSearch)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Re-run
                    </button>
                    <button
                      onClick={() => handleDelete(selectedSearch.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm text-muted-foreground hover:text-brand-red hover:border-brand-red/40 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Saved: {new Date(selectedSearch.createdAt).toLocaleDateString()}
                  </span>
                  {selectedSearch.lastRunAt && (
                    <span className="flex items-center gap-1">
                      <Play className="w-3 h-3" />
                      Last run: {formatRelative(selectedSearch.lastRunAt)}
                    </span>
                  )}
                  <span className="font-medium text-foreground">{results.length} results</span>
                </div>
              </div>

              {/* Results */}
              {results.length === 0 ? (
                <div className="bg-surface-1 border border-border rounded-xl p-12 text-center">
                  <p className="text-sm text-muted-foreground">No companies match this search.</p>
                </div>
              ) : (
                <div className="bg-surface-1 border border-border rounded-xl overflow-hidden">
                  {results.map((company, i) => (
                    <div
                      key={company.id}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3 cursor-pointer transition-colors hover:bg-surface-2",
                        i < results.length - 1 && "border-b border-border"
                      )}
                      onClick={() => navigate(`/companies/${company.id}`)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center text-sm font-bold text-foreground shrink-0">
                        {company.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{company.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{company.description.slice(0, 80)}...</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-muted-foreground">{company.sector}</span>
                        <span className="text-xs font-mono text-foreground">${company.fundingTotal}M</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
