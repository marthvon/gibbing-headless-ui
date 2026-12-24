import type { CSSProperties } from "react";
import { ify } from "../utils";

export type { CalendarReminderData } from "../_internal/calendar";

export default function CalendarReminder({ label, color, className }: { label: string; color?: string; className?: string }) {
  return (
    <span className={ify("calendar-reminder", className)} style={{ "--calendar-reminder-color": color } as CSSProperties}>
      <span className="calendar-reminder-label">{label}</span>
    </span>
  );
}
