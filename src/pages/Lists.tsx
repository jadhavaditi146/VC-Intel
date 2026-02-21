import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  BookMarked,
  Trash2,
  Download,
  Building2,
  X,
  ChevronRight,
  FolderOpen,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { StageBadge, ScoreBadge } from "@/components/Badges";
import { listsStorage, exportCompaniesToCSV, type SavedList } from "@/lib/localStorage";
import { mockCompanies } from "@/data/companies";
import { cn } from "@/lib/utils";

export default function ListsPage() {
  const navigate = useNavigate();
  const [lists, setLists] = useState<SavedList[]>([]);
  const [selectedList, setSelectedList] = useState<SavedList | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  useEffect(() => {
    const data = listsStorage.getAll();
    setLists(data);
    if (data.length > 0) setSelectedList(data[0]);
  }, []);

  function refresh() {
    const data = listsStorage.getAll();
    setLists(data);
    if (selectedList) {
      setSelectedList(data.find((l) => l.id === selectedList.id) ?? data[0] ?? null);
    }
  }

  function handleCreate() {
    if (!newName.trim()) return;
    const list = listsStorage.create(newName.trim(), newDesc.trim() || undefined);
    setNewName("");
    setNewDesc("");
    setShowCreate(false);
    refresh();
    setSelectedList(list);
  }

  function handleDelete(id: string) {
    listsStorage.delete(id);
    if (selectedList?.id === id) setSelectedList(null);
    refresh();
  }

  function handleRemoveCompany(companyId: string) {
    if (!selectedList) return;
    listsStorage.removeCompany(selectedList.id, companyId);
    refresh();
  }

  function handleExport() {
    if (!selectedList) return;
    const companies = mockCompanies.filter((c) => selectedList.companyIds.includes(c.id));
    exportCompaniesToCSV(companies, `${selectedList.name.replace(/\s+/g, "_")}.csv`);
  }

  const listCompanies = selectedList
    ? mockCompanies.filter((c) => selectedList.companyIds.includes(c.id))
    : [];

  return (
    <AppLayout
      title="Lists"
      subtitle="Organize companies into curated lists"
      actions={
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          New List
        </button>
      }
    >
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-64 border-r border-border shrink-0 overflow-y-auto">
          <div className="p-3 space-y-1">
            {lists.length === 0 ? (
              <div className="px-3 py-8 text-center text-xs text-muted-foreground">
                No lists yet. Create your first one.
              </div>
            ) : (
              lists.map((list) => (
                <button
                  key={list.id}
                  onClick={() => setSelectedList(list)}
                  className={cn(
                    "w-full flex items-start gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors group",
                    selectedList?.id === list.id
                      ? "bg-surface-2 text-foreground"
                      : "text-muted-foreground hover:bg-surface-1 hover:text-foreground"
                  )}
                >
                  <BookMarked className={cn(
                    "w-4 h-4 mt-0.5 shrink-0",
                    selectedList?.id === list.id ? "text-primary" : ""
                  )} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{list.name}</p>
                    <p className="text-[10px] text-muted-foreground">{list.companyIds.length} companies</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(list.id); }}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-brand-red transition-all shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {showCreate && (
            <div className="mb-6 bg-surface-1 border border-border rounded-xl p-5 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Create new list</h3>
                <button onClick={() => setShowCreate(false)}>
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              </div>
              <div className="space-y-3">
                <input
                  autoFocus
                  className="w-full px-3 py-2 bg-surface-2 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
                  placeholder="List name..."
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                />
                <input
                  className="w-full px-3 py-2 bg-surface-2 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
                  placeholder="Description (optional)..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleCreate}
                    disabled={!newName.trim()}
                    className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-40 transition-colors"
                  >
                    Create List
                  </button>
                  <button
                    onClick={() => setShowCreate(false)}
                    className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {!selectedList ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
              <FolderOpen className="w-12 h-12 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">No list selected</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {lists.length === 0
                    ? "Create your first list to organize companies."
                    : "Select a list from the sidebar."}
                </p>
              </div>
              <button
                onClick={() => setShowCreate(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-4 h-4" /> Create List
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* List header */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-foreground">{selectedList.name}</h2>
                  {selectedList.description && (
                    <p className="text-sm text-muted-foreground mt-0.5">{selectedList.description}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {listCompanies.length} companies · Updated{" "}
                    {new Date(selectedList.updatedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleExport}
                    disabled={listCompanies.length === 0}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 disabled:opacity-40 transition-colors"
                  >
                    <Download className="w-3 h-3" /> Export CSV
                  </button>
                </div>
              </div>

              {/* Companies */}
              {listCompanies.length === 0 ? (
                <div className="bg-surface-1 border border-border rounded-xl p-12 text-center">
                  <Building2 className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm font-medium text-foreground">No companies in this list</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Open a company profile and use "Save to List" to add companies here.
                  </p>
                  <button
                    onClick={() => navigate("/companies")}
                    className="mt-4 text-xs text-primary hover:underline"
                  >
                    Browse companies →
                  </button>
                </div>
              ) : (
                <div className="bg-surface-1 border border-border rounded-xl overflow-hidden">
                  {listCompanies.map((company, i) => (
                    <div
                      key={company.id}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3 group transition-colors hover:bg-surface-2",
                        i < listCompanies.length - 1 && "border-b border-border"
                      )}
                    >
                      <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center text-sm font-bold text-foreground shrink-0">
                        {company.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{company.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{company.description.slice(0, 70)}...</p>
                      </div>
                      <StageBadge stage={company.stage} />
                      <ScoreBadge score={company.signalScore} />
                      <button
                        onClick={() => navigate(`/companies/${company.id}`)}
                        className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-surface-3 transition-colors"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleRemoveCompany(company.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 rounded text-muted-foreground hover:text-brand-red hover:bg-surface-3 transition-all"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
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
