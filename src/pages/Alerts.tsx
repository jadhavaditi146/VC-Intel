import { AppLayout } from "@/components/AppLayout";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { alertsStorage, Alert } from "@/lib/alertsStorage";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const stored = alertsStorage.getAll();
    setAlerts(stored);
  }, []);

  const handleMarkAsRead = (id: string) => {
    alertsStorage.markAsRead(id);
    const updated = alertsStorage.getAll();
    setAlerts(updated);
  };

  return (
    <AppLayout title="Alerts" subtitle="System notifications">
      <div className="p-6 max-w-3xl space-y-4">

        {alerts.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-surface-2 flex items-center justify-center border border-border">
                <Bell className="w-6 h-6 text-muted-foreground" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  No alerts yet
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  You'll see notifications here when activity happens.
                </p>
              </div>
            </div>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              onClick={() => handleMarkAsRead(alert.id)}
              className={`p-4 rounded-xl border cursor-pointer transition 
                ${alert.read 
                  ? "bg-surface-1 border-border" 
                  : "bg-surface-2 border-primary/40"}
              `}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {alert.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {alert.description}
                  </p>
                </div>

                {!alert.read && (
                  <span className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                    New
                  </span>
                )}
              </div>

              <p className="text-[10px] text-muted-foreground mt-2">
                {new Date(alert.date).toLocaleString()}
              </p>
            </div>
          ))
        )}

      </div>
    </AppLayout>
  );
}