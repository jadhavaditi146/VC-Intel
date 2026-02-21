import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Filter,
  X,
  Download,
  Star,
  ExternalLink,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { ScoreBadge, StageBadge, GrowthBadge, SignalBadge } from "@/components/Badges";
import { mockCompanies, SECTORS, STAGES, type Company } from "@/data/companies";
import { exportCompaniesToCSV, savedSearchStorage } from "@/lib/localStorage";
import { cn } from "@/lib/utils";

type SortKey = "name" | "signalScore" | "headcount" | "headcountGrowth" | "fundingTotal" | "founded";
type SortDir = "asc" | "desc";

const PAGE_SIZE = 8;

function SortIcon({ col, sort, dir }: { col: SortKey; sort: SortKey; dir: SortDir }) {
  if (col !== sort) return <ChevronsUpDown className="w-3 h-3 opacity-30" />;
  return dir === "asc" ? <ChevronUp className="w-3 h-3 text-primary" /> : <ChevronDown className="w-3 h-3 text-primary" />;
}

export default function CompaniesPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedStages, setSelectedStages] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("signalScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
    setPage(1);
  }

  function toggleSector(s: string) {
    setSelectedSectors((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
    setPage(1);
  }

  function toggleStage(s: string) {
    setSelectedStages((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
    setPage(1);
  }

  const filtered = useMemo(() => {
    let data = [...mockCompanies];
    if (query.trim()) {
      const q = query.toLowerCase();
      data = data.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.sector.toLowerCase().includes(q) ||
          c.subSector.toLowerCase().includes(q) ||
          c.hq.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (selectedSectors.length) {
      data = data.filter((c) => selectedSectors.includes(c.sector));
    }
    if (selectedStages.length) {
      data = data.filter((c) => selectedStages.includes(c.stage));
    }
    data.sort((a, b) => {
      const va = a[sortKey] as number | string;
      const vb = b[sortKey] as number | string;
      const cmp = typeof va === "string" ? va.localeCompare(vb as string) : (va as number) - (vb as number);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return data;
  }, [query, selectedSectors, selectedStages, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSaveSearch() {
    savedSearchStorage.add({
      name: query || "All companies",
      query,
      filters: {
        sectors: selectedSectors,
        stages: selectedStages,
      },
      resultCount: filtered.length,
    });
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  }

  const activeFilters = selectedSectors.length + selectedStages.length;

  return (
    <AppLayout
      title="Companies"
      subtitle={`${filtered.length} companies`}
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={handleSaveSearch}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          >
            <Star className="w-3 h-3" />
            {savedMsg ? "Saved!" : "Save Search"}
          </button>
          <button
            onClick={() => exportCompaniesToCSV(filtered)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          >
            <Download className="w-3 h-3" />
            Export CSV
          </button>
        </div>
      }
    >
      <div className="p-6 space-y-4">
        {/* Search + Filter bar */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              className="w-full pl-9 pr-4 py-2 bg-surface-1 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:bg-surface-2 transition-colors"
              placeholder="Search by name, sector, tags..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
            {query && (
              <button
                onClick={() => { setQuery(""); setPage(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm transition-colors",
              showFilters
                ? "border-primary/60 bg-primary/10 text-primary"
                : "border-border bg-surface-1 text-muted-foreground hover:text-foreground hover:border-primary/40"
            )}
          >
            <Filter className="w-3.5 h-3.5" />
            Filters
            {activeFilters > 0 && (
              <span className="w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">
                {activeFilters}
              </span>
            )}
          </button>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="bg-surface-1 border border-border rounded-xl p-4 animate-fade-in">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Sector</p>
                <div className="flex flex-wrap gap-1.5">
                  {SECTORS.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSector(s)}
                      className={cn(
                        "px-2.5 py-1 rounded-full text-xs border transition-colors",
                        selectedSectors.includes(s)
                          ? "border-primary/60 bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Stage</p>
                <div className="flex flex-wrap gap-1.5">
                  {STAGES.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleStage(s)}
                      className={cn(
                        "px-2.5 py-1 rounded-full text-xs border transition-colors",
                        selectedStages.includes(s)
                          ? "border-primary/60 bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {activeFilters > 0 && (
              <button
                onClick={() => { setSelectedSectors([]); setSelectedStages([]); setPage(1); }}
                className="mt-3 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Table */}
        <div className="bg-surface-1 border border-border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {([
                  { key: "name", label: "Company", w: "w-48" },
                  { key: "signalScore", label: "Score", w: "w-20" },
                  { key: null, label: "Stage", w: "w-24" },
                  { key: null, label: "Sector", w: "w-36" },
                  { key: "headcount", label: "Team", w: "w-20" },
                  { key: "headcountGrowth", label: "Growth", w: "w-20" },
                  { key: "fundingTotal", label: "Raised", w: "w-24" },
                  { key: null, label: "Signals", w: "w-28" },
                  { key: null, label: "", w: "w-10" },
                ] as const).map(({ key, label, w }) => (
                  <th
                    key={label}
                    className={cn(
                      "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider",
                      w,
                      key && "cursor-pointer hover:text-foreground select-none"
                    )}
                    onClick={() => key && toggleSort(key as SortKey)}
                  >
                    <span className="flex items-center gap-1">
                      {label}
                      {key && <SortIcon col={key as SortKey} sort={sortKey} dir={sortDir} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-muted-foreground text-sm">
                    No companies match your filters.
                  </td>
                </tr>
              ) : (
                pageData.map((company) => (
                  <CompanyRow
                    key={company.id}
                    company={company}
                    onClick={() => navigate(`/companies/${company.id}`)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-2.5 py-1 rounded border border-border hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    "w-7 h-6 rounded border text-xs transition-colors",
                    p === page
                      ? "border-primary/60 bg-primary/10 text-primary"
                      : "border-border hover:bg-surface-2 text-muted-foreground"
                  )}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-2.5 py-1 rounded border border-border hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function CompanyRow({ company, onClick }: { company: Company; onClick: () => void }) {
  const hotSignals = company.signals.filter((s) => s.strength === "hot").length;
  const topSignal = company.signals[0];

  return (
    <tr
      className="border-b border-border table-row-hover cursor-pointer"
      onClick={onClick}
    >
      {/* Company */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center text-sm font-bold text-foreground shrink-0">
            {company.name[0]}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground text-sm leading-none">{company.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[160px]">{company.hq}</p>
          </div>
        </div>
      </td>
      {/* Score */}
      <td className="px-4 py-3">
        <ScoreBadge score={company.signalScore} />
      </td>
      {/* Stage */}
      <td className="px-4 py-3">
        <StageBadge stage={company.stage} />
      </td>
      {/* Sector */}
      <td className="px-4 py-3">
        <span className="text-xs text-muted-foreground">{company.sector}</span>
      </td>
      {/* Team */}
      <td className="px-4 py-3">
        <span className="flex items-center gap-1 text-xs text-foreground">
          <Users className="w-3 h-3 text-muted-foreground" />
          {company.headcount}
        </span>
      </td>
      {/* Growth */}
      <td className="px-4 py-3">
        <GrowthBadge value={company.headcountGrowth} />
      </td>
      {/* Raised */}
      <td className="px-4 py-3">
        <span className="text-xs font-mono text-foreground">${company.fundingTotal}M</span>
      </td>
      {/* Signals */}
      <td className="px-4 py-3">
        {topSignal && (
          <SignalBadge strength={topSignal.strength} label={`${company.signals.length} signals${hotSignals > 0 ? ` · ${hotSignals} 🔥` : ""}`} />
        )}
      </td>
      {/* Arrow */}
      <td className="px-4 py-3">
        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
      </td>
    </tr>
  );
}
