import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Globe,
  MapPin,
  Users,
  Calendar,
  DollarSign,
  Zap,
  BookmarkPlus,
  StickyNote,
  ExternalLink,
  CheckCircle,
  Tag,
  Clock,
  Loader2,
  RefreshCw,
  ChevronRight,
  Building2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { ScoreBadge, StageBadge, GrowthBadge, SignalBadge } from "@/components/Badges";
import { mockCompanies, type Company, type Signal } from "@/data/companies";
import {
  notesStorage,
  listsStorage,
  enrichmentCache,
  type Note,
  type SavedList,
} from "@/lib/localStorage";
import { enrichCompany } from "@/lib/enrich";
import { cn } from "@/lib/utils";

const SIGNAL_TYPE_ICONS: Record<Signal["type"], string> = {
  hiring: "👥",
  blog: "✍️",
  changelog: "🔄",
  press: "📰",
  funding: "💰",
  partnership: "🤝",
  product: "🚀",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function CompanyProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const company = mockCompanies.find((c) => c.id === id);

  const [activeTab, setActiveTab] = useState<"overview" | "signals" | "notes" | "enrichment">("overview");
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState("");
  const [lists, setLists] = useState<SavedList[]>([]);
  const [showAddToList, setShowAddToList] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [enrichment, setEnrichment] = useState(company?.enriched ?? enrichmentCache.get(id ?? "") ?? null);
  const [enriching, setEnriching] = useState(false);
  const [enrichError, setEnrichError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      setNotes(notesStorage.getByCompany(id));
      setLists(listsStorage.getAll());
    }
  }, [id]);

  if (!company) {
    return (
      <AppLayout title="Company not found">
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <Building2 className="w-12 h-12 text-muted-foreground" />
          <p className="text-muted-foreground">Company not found.</p>
          <button onClick={() => navigate("/companies")} className="text-sm text-primary hover:underline">
            ← Back to companies
          </button>
        </div>
      </AppLayout>
    );
  }

  async function handleEnrich() {
    setEnriching(true);
    setEnrichError(null);
    setActiveTab("enrichment");
    try {
      const result = await enrichCompany(company!.id, company!.website, company!.name);
      enrichmentCache.set(company!.id, result);
      setEnrichment(result);
    } catch (err) {
      setEnrichError("Enrichment failed. Please try again.");
    } finally {
      setEnriching(false);
    }
  }

  function handleAddNote() {
    if (!newNote.trim() || !id) return;
    const note = notesStorage.add(id, newNote.trim());
    setNotes([...notes, note]);
    setNewNote("");
  }

  function handleDeleteNote(noteId: string) {
    notesStorage.delete(noteId);
    setNotes(notes.filter((n) => n.id !== noteId));
  }

  function handleAddToList(listId: string) {
    listsStorage.addCompany(listId, company.id);
    setShowAddToList(false);
  }

  function handleCreateList() {
    if (!newListName.trim()) return;
    const list = listsStorage.create(newListName.trim());
    listsStorage.addCompany(list.id, company.id);
    setLists(listsStorage.getAll());
    setNewListName("");
    setShowAddToList(false);
  }

  const TABS = [
    { key: "overview", label: "Overview" },
    { key: "signals", label: `Signals (${company.signals.length})` },
    { key: "notes", label: `Notes (${notes.length})` },
    { key: "enrichment", label: "Enrichment" },
  ] as const;

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto p-6 space-y-6 animate-fade-in">
        {/* Back */}
        <button
          onClick={() => navigate("/companies")}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Companies
        </button>

        {/* Header */}
        <div className="bg-surface-1 border border-border rounded-xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-surface-3 border border-border flex items-center justify-center text-2xl font-bold text-foreground shrink-0">
                {company.name[0]}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-bold text-foreground">{company.name}</h1>
                  <StageBadge stage={company.stage} />
                  <ScoreBadge score={company.signalScore} />
                </div>
                <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{company.description}</p>
                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" /> {company.hq}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" /> {company.headcount} employees
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" /> Founded {company.founded}
                  </span>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-primary hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Globe className="w-3 h-3" /> {company.website.replace("https://", "")}
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
                <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                  {company.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-3 border border-border text-[10px] text-muted-foreground"
                    >
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 shrink-0">
              <button
                onClick={handleEnrich}
                disabled={enriching}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-60 transition-colors pulse-glow"
              >
                {enriching ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : enrichment ? (
                  <RefreshCw className="w-3.5 h-3.5" />
                ) : (
                  <Zap className="w-3.5 h-3.5" />
                )}
                {enrichment ? "Re-Enrich" : "Enrich"}
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowAddToList(!showAddToList)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-surface-2 text-sm text-foreground hover:border-primary/40 transition-colors w-full"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  Save to List
                </button>
                {showAddToList && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowAddToList(false)} />
                    <div className="absolute right-0 top-full mt-1 w-56 bg-surface-1 border border-border rounded-xl shadow-lg z-20 overflow-hidden animate-slide-up">
                      <div className="px-3 py-2 border-b border-border">
                        <p className="text-xs font-semibold text-muted-foreground">Add to list</p>
                      </div>
                      {lists.length > 0 && (
                        <div className="py-1">
                          {lists.map((list) => (
                            <button
                              key={list.id}
                              onClick={() => handleAddToList(list.id)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-surface-2 transition-colors text-left"
                            >
                              <CheckCircle className={cn(
                                "w-3.5 h-3.5",
                                list.companyIds.includes(company.id) ? "text-brand-green" : "text-muted-foreground"
                              )} />
                              {list.name}
                            </button>
                          ))}
                          <div className="my-1 border-t border-border" />
                        </div>
                      )}
                      <div className="px-3 py-2">
                        <p className="text-[10px] text-muted-foreground mb-1.5">Create new list</p>
                        <div className="flex gap-1">
                          <input
                            className="flex-1 px-2 py-1 rounded bg-surface-3 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
                            placeholder="List name..."
                            value={newListName}
                            onChange={(e) => setNewListName(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleCreateList()}
                          />
                          <button
                            onClick={handleCreateList}
                            className="px-2 py-1 rounded bg-primary text-primary-foreground text-xs hover:bg-primary/90 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
            {[
              { label: "Total Raised", value: `$${company.fundingTotal}M`, icon: DollarSign, color: "text-brand-green" },
              { label: "Last Round", value: company.lastRound ?? "—", sub: company.lastRoundDate, icon: Calendar, color: "text-brand-blue" },
              { label: "Headcount Growth", value: <GrowthBadge value={company.headcountGrowth} />, icon: Users, color: "" },
              { label: "Active Signals", value: company.signals.length, sub: `${company.signals.filter(s => s.strength === "hot").length} hot`, icon: Zap, color: "text-brand-amber" },
            ].map(({ label, value, sub, icon: Icon, color }) => (
              <div key={label} className="text-center">
                <p className="text-xs text-muted-foreground mb-1">{label}</p>
                <p className={cn("text-base font-bold text-foreground", color)}>
                  {typeof value === "object" ? value : value}
                </p>
                {sub && <p className="text-[10px] text-muted-foreground mt-0.5">{sub}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-border">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={cn(
                "px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px",
                activeTab === key
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-3 gap-4 animate-fade-in">
            {/* Founders */}
            {company.founders && (
              <div className="col-span-1 bg-surface-1 border border-border rounded-xl p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Founders</h3>
                <div className="space-y-3">
                  {company.founders.map((f) => (
                    <div key={f.name} className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-surface-3 border border-border flex items-center justify-center text-xs font-bold text-foreground shrink-0">
                        {f.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{f.name}</p>
                        <p className="text-xs text-muted-foreground">{f.title}</p>
                      </div>
                      {f.linkedin && (
                        <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="ml-auto text-primary hover:text-primary/80">
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Investors */}
            {company.investors && (
              <div className="col-span-1 bg-surface-1 border border-border rounded-xl p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Investors</h3>
                <div className="space-y-2">
                  {company.investors.map((inv) => (
                    <div key={inv} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                      <span className="text-sm text-foreground">{inv}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent signals preview */}
            <div className="col-span-1 bg-surface-1 border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-foreground">Recent Signals</h3>
                <button
                  onClick={() => setActiveTab("signals")}
                  className="text-xs text-primary hover:underline flex items-center gap-0.5"
                >
                  All <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-2">
                {company.signals.slice(0, 3).map((s) => (
                  <div key={s.id} className="flex items-start gap-2">
                    <span className="text-sm mt-0.5">{SIGNAL_TYPE_ICONS[s.type]}</span>
                    <div>
                      <p className="text-xs font-medium text-foreground leading-snug">{s.title}</p>
                      <p className="text-[10px] text-muted-foreground">{formatDate(s.date)}</p>
                    </div>
                    <SignalBadge strength={s.strength} className="ml-auto shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "signals" && (
          <div className="space-y-2 animate-fade-in">
            {company.signals.map((signal) => (
              <div
                key={signal.id}
                className="bg-surface-1 border border-border rounded-xl p-4 flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-surface-3 border border-border flex items-center justify-center text-lg shrink-0">
                  {SIGNAL_TYPE_ICONS[signal.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-foreground">{signal.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{signal.description}</p>
                    </div>
                    <SignalBadge strength={signal.strength} />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 rounded bg-surface-3 border border-border text-[10px] text-muted-foreground capitalize">
                      {signal.type}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="w-2.5 h-2.5" />
                      {formatDate(signal.date)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "notes" && (
          <div className="space-y-4 animate-fade-in">
            {/* Add note */}
            <div className="bg-surface-1 border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <StickyNote className="w-4 h-4 text-brand-amber" />
                <p className="text-sm font-medium text-foreground">Add a note</p>
              </div>
              <textarea
                className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 resize-none transition-colors"
                placeholder="Add your notes about this company..."
                rows={3}
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleAddNote();
                }}
              />
              <div className="flex items-center justify-between mt-2">
                <p className="text-[10px] text-muted-foreground">⌘+Enter to save</p>
                <button
                  onClick={handleAddNote}
                  disabled={!newNote.trim()}
                  className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Save Note
                </button>
              </div>
            </div>

            {/* Notes list */}
            {notes.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground text-sm">
                No notes yet. Add your first note above.
              </div>
            ) : (
              <div className="space-y-2">
                {notes.map((note) => (
                  <div key={note.id} className="bg-surface-1 border border-border rounded-xl p-4 group">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-foreground whitespace-pre-wrap flex-1">{note.content}</p>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-brand-red transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-2">
                      {formatDate(note.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "enrichment" && (
          <div className="animate-fade-in">
            {enriching ? (
              <div className="bg-surface-1 border border-border rounded-xl p-12 flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-2 border-primary/20 flex items-center justify-center">
                    <Loader2 className="w-6 h-6 text-primary animate-spin" />
                  </div>
                  <div className="absolute inset-0 rounded-full border-2 border-primary/10 animate-ping" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">Enriching {company.name}...</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Fetching public web pages and extracting structured signals
                  </p>
                </div>
                <div className="flex flex-col gap-1 text-xs text-muted-foreground text-center">
                  <span>→ Scraping {company.website}</span>
                  <span>→ Analyzing with AI</span>
                  <span>→ Extracting signals</span>
                </div>
              </div>
            ) : enrichError ? (
              <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 text-center">
                <p className="text-sm text-destructive">{enrichError}</p>
                <button onClick={handleEnrich} className="mt-3 text-xs text-primary hover:underline">
                  Try again
                </button>
              </div>
            ) : enrichment ? (
              <div className="space-y-4">
                {/* Summary */}
                <div className="bg-surface-1 border border-border rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-primary" /> Summary
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{enrichment.summary}</p>
                </div>

                {/* Bullets */}
                <div className="bg-surface-1 border border-border rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3">What they do</h3>
                  <ul className="space-y-2">
                    {enrichment.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ChevronRight className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Keywords */}
                  <div className="bg-surface-1 border border-border rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-3">Keywords</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {enrichment.keywords.map((k) => (
                        <span key={k} className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] text-primary">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Derived signals */}
                  <div className="bg-surface-1 border border-border rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-3">Derived Signals</h3>
                    <ul className="space-y-2">
                      {enrichment.signals.map((s, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-amber mt-1.5 shrink-0 animate-pulse" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sources */}
                <div className="bg-surface-1 border border-border rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-muted-foreground" /> Sources
                  </h3>
                  <div className="space-y-2">
                    {enrichment.sources.map((src) => (
                      <div key={src.url} className="flex items-center justify-between text-xs">
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline flex items-center gap-1"
                        >
                          {src.url} <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                        <span className="text-muted-foreground">
                          {new Date(src.scrapedAt).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-3">
                    Enriched: {new Date(enrichment.enrichedAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-surface-1 border border-border rounded-xl p-12 flex flex-col items-center gap-4 text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-base font-semibold text-foreground">Ready to enrich</p>
                  <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                    Click Enrich to fetch and analyze public web data for {company.name}. 
                    Extracts summary, keywords, and investment signals.
                  </p>
                </div>
                <button
                  onClick={handleEnrich}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors pulse-glow"
                >
                  <Zap className="w-4 h-4" />
                  Enrich {company.name}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
