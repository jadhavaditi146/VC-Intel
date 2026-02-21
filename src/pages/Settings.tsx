import { AppLayout } from "@/components/AppLayout";
import { useState, useEffect } from "react";
import { Save, Trash2, RotateCcw } from "lucide-react";
import { toast } from "sonner";

const STORAGE_KEY = "vcintel_settings";

interface Settings {
  name: string;
  email: string;
}

const defaultSettings: Settings = {
  name: "Analyst",
  email: "analyst@fund.com",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setSettings(JSON.parse(raw));
      } catch (err) {
        console.error("Error loading settings:", err);
      }
    }
  }, []);

  const handleSave = () => {
  localStorage.setItem("vcintel_settings", JSON.stringify(settings));

  window.dispatchEvent(new Event("storage"));

  toast.success("Settings saved successfully");
};

  const clearAlerts = () => {
    localStorage.removeItem("vcintel_alerts");
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSettings));
    window.dispatchEvent(new Event("settingsUpdated"));
  };

  return (
    <AppLayout title="Settings" subtitle="Manage your account">
      <div className="p-6 max-w-3xl space-y-6">

        {/* Profile Section */}
        <div className="bg-surface-1 border border-border rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            Profile Information
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">Name</label>
              <input
                type="text"
                value={settings.name}
                onChange={(e) =>
                  setSettings({ ...settings, name: e.target.value })
                }
                className="mt-1 w-full rounded-md px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) =>
                  setSettings({ ...settings, email: e.target.value })
                }
                className="mt-1 w-full rounded-md px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-surface-1 border border-border rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            Danger Zone
          </h3>

          <div className="flex gap-4">
            <button
              onClick={clearAlerts}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:opacity-90"
            >
              <Trash2 className="w-4 h-4" />
              Clear All Alerts
            </button>

            <button
              onClick={resetSettings}
              className="flex items-center gap-2 px-4 py-2 bg-muted text-foreground rounded-md hover:bg-muted/80"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Profile
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>

      </div>
    </AppLayout>
  );
}