import { Link, useLocation } from "react-router-dom";
import {
  Building2,
  BookMarked,
  Search,
  LayoutDashboard,
  ChevronRight,
  Zap,
  Settings,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { path: "/", icon: LayoutDashboard, label: "Overview" },
  { path: "/companies", icon: Building2, label: "Companies" },
  { path: "/lists", icon: BookMarked, label: "Lists" },
  { path: "/saved", icon: Search, label: "Saved Searches" },
];

export function Sidebar() {
  const location = useLocation();

  const [userSettings, setUserSettings] = useState(() => {
    const raw = localStorage.getItem("vcintel_settings");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    const updateSettings = () => {
      const raw = localStorage.getItem("vcintel_settings");
      setUserSettings(raw ? JSON.parse(raw) : null);
    };

    window.addEventListener("settingsUpdated", updateSettings);

    return () => {
      window.removeEventListener("settingsUpdated", updateSettings);
    };
  }, []);

  return (
    <aside className="flex flex-col w-56 h-screen bg-sidebar border-r border-sidebar-border shrink-0">

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-sidebar-border">
        <div className="w-7 h-7 rounded-lg gradient-brand flex items-center justify-center shrink-0">
          <Zap className="w-3.5 h-3.5 text-primary-foreground" />
        </div>
        <div>
          <span className="text-sm font-semibold text-sidebar-foreground tracking-tight">
            VCIntel
          </span>
          <span className="block text-[10px] text-sidebar-foreground leading-none">
            Intelligence Platform
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-0.5">
        <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground opacity-50">
          Workspace
        </p>

        {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
          const active =
            path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(path);

          return (
            <Link
              key={path}
              to={path}
              className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium transition-colors group",
                active
                  ? "bg-sidebar-accent text-sidebar-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{label}</span>
              {active && (
                <ChevronRight className="w-3 h-3 opacity-60" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-2 py-3 border-t border-sidebar-border space-y-1">

        <Link
          to="/alerts"
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <Bell className="w-4 h-4" />
          Alerts
        </Link>

        <Link
          to="/settings"
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>

        {/* User Info */}
        <div className="flex items-center gap-2.5 px-2.5 py-3 mt-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-[10px] font-bold text-primary">
            VC
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-sidebar-foreground truncate">
              {userSettings?.name || "Analyst"}
            </p>
            <p className="text-[10px] text-sidebar-foreground truncate">
              {userSettings?.email || "analyst@fund.com"}
            </p>
          </div>
        </div>

      </div>
    </aside>
  );
}