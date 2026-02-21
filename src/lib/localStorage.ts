import type { Company, EnrichmentResult } from "@/data/companies";

// ── Types ──────────────────────────────────────────────────────────────────
export type Note = {
  id: string;
  companyId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

export type SavedList = {
  id: string;
  name: string;
  description?: string;
  companyIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type SavedSearch = {
  id: string;
  name: string;
  query: string;
  filters: {
    sectors?: string[];
    stages?: string[];
    minScore?: number;
    maxScore?: number;
    minHeadcount?: number;
    maxHeadcount?: number;
    hq?: string;
  };
  createdAt: string;
  lastRunAt?: string;
  resultCount?: number;
};

// ── Keys ───────────────────────────────────────────────────────────────────
const KEYS = {
  NOTES: "vc_intel_notes",
  LISTS: "vc_intel_lists",
  SAVED_SEARCHES: "vc_intel_saved_searches",
  ENRICHMENTS: "vc_intel_enrichments",
  SAVED_COMPANIES: "vc_intel_saved_companies",
} as const;

// ── Helpers ────────────────────────────────────────────────────────────────
function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("localStorage write failed:", e);
  }
}

function uuid(): string {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
}

// ── Notes ──────────────────────────────────────────────────────────────────
export const notesStorage = {
  getAll(): Note[] {
    return getItem<Note[]>(KEYS.NOTES, []);
  },
  getByCompany(companyId: string): Note[] {
    return this.getAll().filter((n) => n.companyId === companyId);
  },
  add(companyId: string, content: string): Note {
    const note: Note = {
      id: uuid(),
      companyId,
      content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setItem(KEYS.NOTES, [...this.getAll(), note]);
    return note;
  },
  update(id: string, content: string): void {
    const notes = this.getAll().map((n) =>
      n.id === id ? { ...n, content, updatedAt: new Date().toISOString() } : n
    );
    setItem(KEYS.NOTES, notes);
  },
  delete(id: string): void {
    setItem(
      KEYS.NOTES,
      this.getAll().filter((n) => n.id !== id)
    );
  },
};

// ── Lists ──────────────────────────────────────────────────────────────────
export const listsStorage = {
  getAll(): SavedList[] {
    return getItem<SavedList[]>(KEYS.LISTS, []);
  },
  get(id: string): SavedList | undefined {
    return this.getAll().find((l) => l.id === id);
  },
  create(name: string, description?: string): SavedList {
    const list: SavedList = {
      id: uuid(),
      name,
      description,
      companyIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setItem(KEYS.LISTS, [...this.getAll(), list]);
    return list;
  },
  update(id: string, updates: Partial<Pick<SavedList, "name" | "description">>): void {
    const lists = this.getAll().map((l) =>
      l.id === id ? { ...l, ...updates, updatedAt: new Date().toISOString() } : l
    );
    setItem(KEYS.LISTS, lists);
  },
  delete(id: string): void {
    setItem(
      KEYS.LISTS,
      this.getAll().filter((l) => l.id !== id)
    );
  },
  addCompany(listId: string, companyId: string): void {
    const lists = this.getAll().map((l) => {
      if (l.id !== listId) return l;
      if (l.companyIds.includes(companyId)) return l;
      return { ...l, companyIds: [...l.companyIds, companyId], updatedAt: new Date().toISOString() };
    });
    setItem(KEYS.LISTS, lists);
  },
  removeCompany(listId: string, companyId: string): void {
    const lists = this.getAll().map((l) => {
      if (l.id !== listId) return l;
      return {
        ...l,
        companyIds: l.companyIds.filter((id) => id !== companyId),
        updatedAt: new Date().toISOString(),
      };
    });
    setItem(KEYS.LISTS, lists);
  },
};

// ── Saved Searches ─────────────────────────────────────────────────────────
export const savedSearchStorage = {
  getAll(): SavedSearch[] {
    return getItem<SavedSearch[]>(KEYS.SAVED_SEARCHES, []);
  },
  add(search: Omit<SavedSearch, "id" | "createdAt">): SavedSearch {
    const saved: SavedSearch = {
      ...search,
      id: uuid(),
      createdAt: new Date().toISOString(),
    };
    setItem(KEYS.SAVED_SEARCHES, [...this.getAll(), saved]);
    return saved;
  },
  updateLastRun(id: string, resultCount: number): void {
    const searches = this.getAll().map((s) =>
      s.id === id
        ? { ...s, lastRunAt: new Date().toISOString(), resultCount }
        : s
    );
    setItem(KEYS.SAVED_SEARCHES, searches);
  },
  delete(id: string): void {
    setItem(
      KEYS.SAVED_SEARCHES,
      this.getAll().filter((s) => s.id !== id)
    );
  },
};

// ── Enrichments Cache ──────────────────────────────────────────────────────
export const enrichmentCache = {
  get(companyId: string): EnrichmentResult | null {
    const cache = getItem<Record<string, EnrichmentResult>>(KEYS.ENRICHMENTS, {});
    return cache[companyId] ?? null;
  },
  set(companyId: string, result: EnrichmentResult): void {
    const cache = getItem<Record<string, EnrichmentResult>>(KEYS.ENRICHMENTS, {});
    setItem(KEYS.ENRICHMENTS, { ...cache, [companyId]: result });
  },
  clear(companyId: string): void {
    const cache = getItem<Record<string, EnrichmentResult>>(KEYS.ENRICHMENTS, {});
    delete cache[companyId];
    setItem(KEYS.ENRICHMENTS, cache);
  },
};

// ── CSV Export ─────────────────────────────────────────────────────────────
export function exportCompaniesToCSV(companies: Company[], filename = "companies.csv"): void {
  const headers = [
    "Name", "Website", "Stage", "Sector", "HQ", "Founded",
    "Headcount", "Headcount Growth %", "Funding ($M)", "Signal Score", "Tags",
  ];
  const rows = companies.map((c) => [
    c.name,
    c.website,
    c.stage,
    c.sector,
    c.hq,
    c.founded,
    c.headcount,
    c.headcountGrowth,
    c.fundingTotal,
    c.signalScore,
    c.tags.join("; "),
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}
