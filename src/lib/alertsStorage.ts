const STORAGE_KEY = "vcintel_alerts";

export interface Alert {
  id: string;
  type: string;
  title: string;
  description: string;
  date: string;
  read: boolean;
}

export const alertsStorage = {
  getAll(): Alert[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  },

  save(alerts: Alert[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  },

  add(alert: Alert) {
    const alerts = this.getAll();
    this.save([alert, ...alerts]);
  },

  markAsRead(id: string) {
    const alerts = this.getAll().map((a) =>
      a.id === id ? { ...a, read: true } : a
    );
    this.save(alerts);
  }
};