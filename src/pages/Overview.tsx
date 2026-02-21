import { useNavigate } from "react-router-dom";
import {
  Building2,
  TrendingUp,
  Zap,
  BookMarked,
  ArrowRight,
  Star,
  Activity,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { ScoreBadge, StageBadge, SignalBadge } from "@/components/Badges";
import { mockCompanies } from "@/data/companies";
import { listsStorage, savedSearchStorage } from "@/lib/localStorage";

export default function OverviewPage() {
  const navigate = useNavigate();
  const lists = listsStorage.getAll();
  const savedSearches = savedSearchStorage.getAll();

  const topCompanies = [...mockCompanies]
    .sort((a, b) => b.signalScore - a.signalScore)
    .slice(0, 5);

  const recentSignals = mockCompanies
    .flatMap((c) => c.signals.map((s) => ({ ...s, company: c })))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  const hotCompanies = mockCompanies.filter((c) =>
    c.signals.some((s) => s.strength === "hot")
  ).length;

  const stats = [
    { label: "Companies Tracked", value: mockCompanies.length, icon: Building2, color: "text-brand-blue" },
    { label: "Hot Signal Companies", value: hotCompanies, icon: Zap, color: "text-brand-amber" },
    { label: "Saved Lists", value: lists.length, icon: BookMarked, color: "text-brand-green" },
    { label: "Saved Searches", value: savedSearches.length, icon: Star, color: "text-brand-purple" },
  ];

  return (
    <AppLayout title="Overview" subtitle="Your VC intelligence dashboard">
      <div className="p-6 space-y-6 max-w-6xl animate-fade-in">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-surface-1 border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-muted-foreground font-medium">{label}</p>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-4">
          {/* Top companies by signal score */}
          <div className="col-span-3 bg-surface-1 border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                <h2 className="text-sm font-semibold text-foreground">Top Companies by Signal Score</h2>
              </div>
              <button
                onClick={() => navigate("/companies")}
                className="text-xs text-primary hover:underline flex items-center gap-0.5"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div>
              {topCompanies.map((c, i) => (
                <div
                  key={c.id}
                  className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0 cursor-pointer hover:bg-surface-2 transition-colors"
                  onClick={() => navigate(`/companies/${c.id}`)}
                >
                  <span className="text-xs font-mono text-muted-foreground w-4">{i + 1}</span>
                  <div className="w-7 h-7 rounded-md bg-surface-3 border border-border flex items-center justify-center text-xs font-bold text-foreground shrink-0">
                    {c.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.sector} · {c.hq}</p>
                  </div>
                  <StageBadge stage={c.stage} />
                  <ScoreBadge score={c.signalScore} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent signals */}
          <div className="col-span-2 bg-surface-1 border border-border rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <Zap className="w-4 h-4 text-brand-amber" />
              <h2 className="text-sm font-semibold text-foreground">Recent Signals</h2>
            </div>
            <div className="p-3 space-y-2">
              {recentSignals.map((signal) => (
                <div
                  key={signal.id}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-surface-2 cursor-pointer transition-colors"
                  onClick={() => navigate(`/companies/${signal.company.id}`)}
                >
                  <div className="w-6 h-6 rounded-md bg-surface-3 border border-border flex items-center justify-center text-xs font-bold text-foreground shrink-0 mt-0.5">
                    {signal.company.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{signal.company.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{signal.title}</p>
                  </div>
                  <SignalBadge strength={signal.strength} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="bg-surface-1 border border-border rounded-xl p-5">
          <h2 className="text-sm font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                title: "Browse Companies",
                desc: "Search, filter and sort your company database",
                icon: Building2,
                color: "text-brand-blue bg-brand-blue/10 border-brand-blue/20",
                path: "/companies",
              },
              {
                title: "Manage Lists",
                desc: "Organize companies into curated watchlists",
                icon: BookMarked,
                color: "text-brand-green bg-brand-green/10 border-brand-green/20",
                path: "/lists",
              },
              {
                title: "Saved Searches",
                desc: "Re-run and manage your saved queries",
                icon: Star,
                color: "text-brand-purple bg-brand-purple/10 border-brand-purple/20",
                path: "/saved",
              },
            ].map(({ title, desc, icon: Icon, color, path }) => (
              <button
                key={title}
                onClick={() => navigate(path)}
                className="flex items-start gap-3 p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-surface-2 transition-colors text-left group"
              >
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
