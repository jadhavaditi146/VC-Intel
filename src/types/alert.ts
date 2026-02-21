export type AlertType =
  | "new_company"
  | "signal_spike"
  | "hot_signal"
  | "list_update";

export interface Alert {
  id: string;
  type: AlertType;
  title: string;
  description: string;
  date: string;
  read: boolean;
}