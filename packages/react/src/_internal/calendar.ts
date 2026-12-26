import { CalendarNav } from "../presets.client";
import { ify } from "../utils";
import { dateFormat } from "./intl";

export type CalendarDay = {
  date: Date;
  iso: string;
  year: number;
  month: number;
  day: number;
  weekday: number;
  inMonth: boolean;
  today: boolean;
  weekend: boolean;
  selected: boolean;
};
export type DateRange = { from: string; to: string };
export type DateRangeMark = { inRange: boolean; start: boolean; end: boolean; preview: boolean };
export type DayCtx = CalendarDay;
export type WeekdayCtx = {
  dow: number;
  weekday: number;
  label: string;
  narrow: string;
  long: string;
  weekend: boolean;
};
export type CalendarViewKind = "month" | "week" | "day";
export type CalendarWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type CalendarDayPart = "cell" | "heading" | "allday" | "column";
export type HeadingPart = "title" | "prev" | "today" | "next";
export type DayMarks = { selected: readonly string[]; today: string };
export type HeadingCtx = {
  view: Date;
  date: Date;
  kind: CalendarViewKind;
  label: string;
  setView: (date: Date) => void;
};
export type CalendarRange = {
  iso: string;
  year: number;
  month: number;
  day: number;
  from: string;
  to: string;
};
export type CalendarReminderData = {
  label: string;
  color?: string;
  start?: string;
  end?: string;
};
export type CalendarDayOptions<R extends CalendarReminderData = CalendarReminderData> = {
  reminders?: readonly R[];
  onClick?: () => void;
};
export type CalendarDays<R extends CalendarReminderData = CalendarReminderData> =
  | Readonly<Record<string, CalendarDayOptions<R>>>
  | ((day: CalendarDay) => CalendarDayOptions<R> | undefined);
export type CalendarPickerProps = {
  unit: "month" | "year";
  value: number;
  text: string;
  locale: string | undefined;
  className: string;
  onPick: (value: number) => void;
};
export type MonthPanel = { key: string; offset: number; weeks: CalendarDay[][] };
export type WeekPanel = { key: string; offset: number; days: CalendarDay[] };
export type DayPanel = { key: string; offset: number; day: CalendarDay };
export type TimedReminder<R extends CalendarReminderData = CalendarReminderData> = { item: R; start: number; end: number; lane: number; lanes: number };
export type WheelOption = { value: number; text: string };

type WeekInfo = { firstDay: number; weekend: readonly number[] };

const OFFSETS = [-1, 0, 1];
const HOUR_LEAD = 0.25;

export const HOURS = Array.from({ length: 23 }, (_, at) => at + 1);

export const NAV_LABELS: Readonly<Record<CalendarViewKind, readonly [string, string]>> = {
  month: ["Previous month", "Next month"],
  week: ["Previous week", "Next week"],
  day: ["Previous day", "Next day"]
};

export function toIso(date: Date): string {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

export function parseIso(iso: string): Date | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (m == null) return undefined;
  const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (date.getFullYear() !== Number(m[1]) || date.getMonth() !== Number(m[2]) - 1 || date.getDate() !== Number(m[3])) return undefined;
  return date;
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function startOfWeek(date: Date, weekStart: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() - weekStart + 7) % 7));
}

export function addDays(date: Date, by: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + by);
}

function clampedDay(year: number, month: number, day: number): Date {
  return new Date(year, month, Math.min(day, new Date(year, month + 1, 0).getDate()));
}

export function shiftMonth(date: Date, by: number): Date {
  return clampedDay(date.getFullYear(), date.getMonth() + by, date.getDate());
}

export function withMonth(date: Date, month: number): Date {
  return clampedDay(date.getFullYear(), month - 1, date.getDate());
}

export function withYear(date: Date, year: number): Date {
  return clampedDay(year, date.getMonth(), date.getDate());
}

function weekInfo(locale?: string): WeekInfo | undefined {
  try {
    const intl = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as Intl.Locale & { getWeekInfo?: () => WeekInfo; weekInfo?: WeekInfo };
    return intl.getWeekInfo?.() ?? intl.weekInfo;
  } catch {
    return undefined;
  }
}

export function firstWeekDay(locale?: string): number {
  return (weekInfo(locale)?.firstDay ?? 7) % 7;
}

export function weekendDays(locale?: string): number[] {
  return (weekInfo(locale)?.weekend ?? [6, 7]).map((day) => day % 7);
}

export function orderedRange(a: string, b: string): DateRange {
  return a <= b ? { from: a, to: b } : { from: b, to: a };
}

export function rangeSpan(range: DateRange): DateRange | undefined {
  if (range.from === "" && range.to === "") return undefined;
  return orderedRange(range.from || range.to, range.to || range.from);
}

export function rangeMark(day: CalendarDay, span: DateRange | undefined, outside: boolean, preview: boolean): DateRangeMark {
  const inRange = span !== undefined && (outside || day.inMonth) && span.from <= day.iso && day.iso <= span.to;
  return { inRange, start: inRange && day.iso === span.from, end: inRange && day.iso === span.to, preview: inRange && preview };
}

export function rangeDayClass(_day: CalendarDay, mark: DateRangeMark): string | undefined {
  if (!mark.inRange) return undefined;
  return ify("daterange-day", mark.start && "daterange-start", mark.end && "daterange-end", mark.preview && "daterange-preview");
}

export function selectedList(selected: string | readonly string[] | undefined): readonly string[] {
  return selected === undefined ? [] : typeof selected === "string" ? [selected] : selected;
}

export function calendarDay(date: Date, month: number, weekend: readonly number[], marks: DayMarks): CalendarDay {
  const iso = toIso(date);
  return {
    date,
    iso,
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay(),
    inMonth: date.getMonth() === month,
    today: iso === marks.today,
    weekend: weekend.includes(date.getDay()),
    selected: marks.selected.includes(iso)
  };
}

export function calendarWeeks(view: Date, weekStart: number, weekend: readonly number[], marks: DayMarks): CalendarDay[][] {
  const first = startOfWeek(startOfMonth(view), weekStart);
  return Array.from({ length: 6 }, (_, week) => Array.from({ length: 7 }, (_, at) =>
    calendarDay(addDays(first, week * 7 + at), view.getMonth(), weekend, marks)));
}

export function monthPanels(anchor: Date, weekStart: number, weekend: readonly number[], marks: DayMarks, outside = true): MonthPanel[] {
  return OFFSETS.map((offset) => {
    const month = new Date(anchor.getFullYear(), anchor.getMonth() + offset, 1);
    const weeks = calendarWeeks(month, weekStart, weekend, marks);
    return { key: toIso(month), offset, weeks: outside ? weeks : weeks.filter((week) => week.some((day) => day.inMonth)) };
  });
}

export function weekPanels(anchor: Date, weekStart: number, weekend: readonly number[], marks: DayMarks): WeekPanel[] {
  const first = startOfWeek(anchor, weekStart);
  return OFFSETS.map((offset) => {
    const start = addDays(first, offset * 7);
    return { key: toIso(start), offset, days: Array.from({ length: 7 }, (_, at) => calendarDay(addDays(start, at), anchor.getMonth(), weekend, marks)) };
  });
}

export function dayPanels(anchor: Date, weekend: readonly number[], marks: DayMarks): DayPanel[] {
  return OFFSETS.map((offset) => {
    const date = addDays(anchor, offset);
    return { key: toIso(date), offset, day: calendarDay(date, date.getMonth(), weekend, marks) };
  });
}

export function calendarRange(anchor: Date, months: readonly MonthPanel[], weeks: readonly WeekPanel[], days: readonly DayPanel[], outside = true): CalendarRange {
  const iso = toIso(anchor);
  const edges = [
    ...months.flatMap((panel) => {
      const shown = panel.weeks.flat().filter((day) => outside || day.inMonth);
      return [shown[0].iso, shown[shown.length - 1].iso];
    }),
    ...weeks.flatMap((panel) => [panel.days[0].iso, panel.days[6].iso]),
    ...days.map((panel) => panel.day.iso)
  ];
  return {
    iso,
    year: anchor.getFullYear(),
    month: anchor.getMonth() + 1,
    day: anchor.getDate(),
    from: edges.reduce((least, at) => (at < least ? at : least), iso),
    to: edges.reduce((most, at) => (at > most ? at : most), iso)
  };
}

export function weekdayLabels(locale: string | undefined, weekStart: number, weekend: readonly number[]): WeekdayCtx[] {
  const short = dateFormat(locale, { weekday: "short" });
  const narrow = dateFormat(locale, { weekday: "narrow" });
  const long = dateFormat(locale, { weekday: "long" });
  return Array.from({ length: 7 }, (_, at) => {
    const dow = (weekStart + at) % 7;
    const date = new Date(2024, 0, 7 + dow);
    return { dow, weekday: dow, label: short.format(date), narrow: narrow.format(date), long: long.format(date), weekend: weekend.includes(dow) };
  });
}

export function headingOrder(nav: CalendarNav): HeadingPart[] {
  if (nav === CalendarNav.AROUND) return ["prev", "title", "next", "today"];
  if (nav === CalendarNav.BEFORE) return ["prev", "today", "next", "title"];
  return ["title", "prev", "today", "next"];
}


export function headingParts(locale: string | undefined, date: Date, kind: CalendarViewKind): Intl.DateTimeFormatPart[] {
  return dateFormat(locale, kind === "day" ? { day: "numeric", month: "long", year: "numeric" } : { month: "long", year: "numeric" }).formatToParts(date);
}

export function headingLabel(locale: string | undefined, date: Date, kind: CalendarViewKind): string {
  const title = headingParts(locale, date, kind).map((part) => part.value).join("");
  return kind === "day" ? `${dateFormat(locale, { weekday: "long" }).format(date)}, ${title}` : title;
}

export function dayOptions<R extends CalendarReminderData>(days: CalendarDays<R> | undefined, day: CalendarDay): CalendarDayOptions<R> | undefined {
  return typeof days === "function" ? days(day) : days?.[day.iso];
}

export function clockHours(text: string | undefined): number | undefined {
  const m = /^(\d{1,2}):(\d{2})$/.exec(text ?? "");
  if (m == null || Number(m[1]) > 24 || Number(m[2]) > 59) return undefined;
  return Math.min(24, Number(m[1]) + Number(m[2]) / 60);
}

export function splitReminders<R extends CalendarReminderData>(reminders: readonly R[] | undefined): { allDay: R[]; timed: TimedReminder<R>[] } {
  const allDay: R[] = [];
  const spans: { item: R; start: number; end: number }[] = [];
  for (const item of reminders ?? []) {
    const start = clockHours(item.start);
    if (start === undefined || start >= 24) {
      allDay.push(item);
      continue;
    }
    const end = clockHours(item.end);
    spans.push({ item, start, end: Math.min(24, end !== undefined && end > start ? end : start + 1) });
  }
  spans.sort((a, b) => a.start - b.start || b.end - a.end);
  const timed: TimedReminder<R>[] = [];
  let cluster: TimedReminder<R>[] = [];
  let lanes: number[] = [];
  let reach = 0;
  const close = () => {
    for (const event of cluster) event.lanes = lanes.length;
    cluster = [];
    lanes = [];
    reach = 0;
  };
  for (const { item, start, end } of spans) {
    if (cluster.length && start >= reach) close();
    let lane = lanes.findIndex((free) => free <= start);
    if (lane === -1) lane = lanes.push(end) - 1;
    else lanes[lane] = end;
    const event = { item, start, end, lane, lanes: 1 };
    cluster.push(event);
    timed.push(event);
    reach = Math.max(reach, end);
  }
  close();
  return { allDay, timed };
}

export function clockText(locale: string | undefined, hours: number): string {
  return dateFormat(locale, { hour: "numeric", minute: "2-digit" }).format(new Date(2024, 0, 1, Math.floor(hours), Math.round((hours % 1) * 60)));
}

export function hourText(locale: string | undefined, hour: number): string {
  return dateFormat(locale, { hour: "numeric" }).format(new Date(2024, 0, 1, hour));
}

export function wheelOptions(unit: "month" | "year", locale: string | undefined, value: number, from?: number, to?: number): WheelOption[] {
  if (unit === "month") {
    const name = dateFormat(locale, { month: "long" });
    return Array.from({ length: 12 }, (_, at) => ({ value: at + 1, text: name.format(new Date(2024, at, 1)) }));
  }
  const now = new Date().getFullYear();
  const first = Math.min(from ?? now - 100, value);
  const last = Math.max(to ?? now + 100, value);
  const name = dateFormat(locale, { year: "numeric" });
  return Array.from({ length: last - first + 1 }, (_, at) => ({ value: first + at, text: name.format(new Date(first + at, 6, 1)) }));
}

export function followHours(box: HTMLElement, start: number, shared: { hours?: number }): () => void {
  let shown = false;
  const hour = () => ((box.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0) / 24;
  const observer = new ResizeObserver(() => {
    const visible = box.clientHeight > 0;
    if (visible && !shown && hour() > 0) box.scrollTop = ((shared.hours ?? start) - HOUR_LEAD) * hour();
    shown = visible;
  });
  const scrolled = () => {
    if (box.clientHeight > 0 && hour() > 0) shared.hours = box.scrollTop / hour() + HOUR_LEAD;
  };
  observer.observe(box);
  box.addEventListener("scroll", scrolled);
  return () => {
    observer.disconnect();
    box.removeEventListener("scroll", scrolled);
  };
}
