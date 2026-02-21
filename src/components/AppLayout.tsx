import { Sidebar } from "./Sidebar";
import { GlobalSearch } from "./GlobalSearch";
import { Bell, HelpCircle } from "lucide-react";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function AppLayout({ children, title, subtitle, actions }: AppLayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 ">
        {/* Topbar */}
        <header className="h-12 flex items-center justify-between px-4 border-b border-border bg-background shrink-0">
          <div className="flex items-center gap-4">
            {title && (
              <div>
                <h1 className="text-sm font-semibold text-foreground leading-none">{title}</h1>
                {subtitle && (
                  <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <GlobalSearch />
            <button className="w-7 h-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors">
              <Bell className="w-3.5 h-3.5" />
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors">
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Page header */}
        {(title || actions) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background shrink-0">
            <div>
              {title && <h2 className="text-lg font-semibold text-foreground">{title}</h2>}
              {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
