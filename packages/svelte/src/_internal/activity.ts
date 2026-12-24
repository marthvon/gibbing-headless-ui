export type ActivityData = { id: string; at?: string | number | Date; label?: string; color?: string };

export type ActivityGroup<T extends ActivityData = ActivityData> = {
  id: string;
  key: string;
  label: string;
  date: Date | undefined;
  items: T[];
  start: number;
};

export type ActivityFooterCtx = { loading: boolean; ended: boolean; more: () => void };

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/;

const formats = new Map<string, Intl.DateTimeFormat | Intl.RelativeTimeFormat>();

function dateFormat(locale: string | undefined, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `date|${locale ?? ""}|${JSON.stringify(options)}`;
  let format = formats.get(key) as Intl.DateTimeFormat | undefined;
  if (!format) formats.set(key, (format = new Intl.DateTimeFormat(locale, options)));
  return format;
}

function relativeFormat(locale: string | undefined): Intl.RelativeTimeFormat {
  const key = `relative|${locale ?? ""}`;
  let format = formats.get(key) as Intl.RelativeTimeFormat | undefined;
  if (!format) formats.set(key, (format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" })));
  return format;
}

function parseDay(text: string): Date | undefined {
  const match = ISO_DAY.exec(text);
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : undefined;
}

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function capitalize(text: string, locale: string | undefined): string {
  return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);
}

export function toDate(at: string | number | Date): Date {
  if (at instanceof Date) return at;
  return (typeof at === "string" ? parseDay(at) : undefined) ?? new Date(at);
}

export function activityDay(item: ActivityData): string {
  if (item.at === undefined) return "";
  const date = toDate(item.at);
  if (Number.isNaN(date.getTime())) return "";
  return `${String(date.getFullYear()).padStart(4, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function dayLabel(key: string, locale: string | undefined, today: Date): string {
  const date = parseDay(key);
  if (!date) return key;
  const days = Math.round((date.getTime() - startOfDay(today)) / DAY);
  if (Math.abs(days) <= 1) return capitalize(relativeFormat(locale).format(days, "day"), locale);
  return dateFormat(
    locale,
    date.getFullYear() === today.getFullYear()
      ? { weekday: "long", month: "long", day: "numeric" }
      : { weekday: "long", month: "long", day: "numeric", year: "numeric" }
  ).format(date);
}

export function groupItems<T extends ActivityData>(
  items: readonly T[], group: ((item: T) => string) | false, locale: string | undefined, today: Date
): ActivityGroup<T>[] {
  const groups: ActivityGroup<T>[] = [];
  const repeats = new Map<string, number>();
  let current: ActivityGroup<T> | undefined;
  items.forEach((item, at) => {
    const key = group === false ? "" : group(item);
    if (current && current.key === key) {
      current.items.push(item);
      return;
    }
    const repeat = repeats.get(key) ?? 0;
    repeats.set(key, repeat + 1);
    current = { id: repeat === 0 ? key : `${key}\n${repeat}`, key, label: key ? dayLabel(key, locale, today) : "", date: parseDay(key), items: [item], start: at };
    groups.push(current);
  });
  return groups;
}

export function relativeTime(date: Date, now: Date, locale?: string): string {
  const words = relativeFormat(locale);
  const diff = date.getTime() - now.getTime();
  const span = Math.abs(diff);
  if (span < 45_000) return words.format(0, "second");
  if (span < 45 * MINUTE) return words.format(Math.round(diff / MINUTE), "minute");
  if (span < 22 * HOUR) return words.format(Math.round(diff / HOUR), "hour");
  const days = Math.round((startOfDay(date) - startOfDay(now)) / DAY);
  if (Math.abs(days) < 7) return words.format(days, "day");
  return dateFormat(
    locale,
    date.getFullYear() === now.getFullYear() ? { month: "short", day: "numeric" } : { month: "short", day: "numeric", year: "numeric" }
  ).format(date);
}

export function fullTime(date: Date, locale?: string): string {
  return dateFormat(locale, { dateStyle: "full", timeStyle: "short" }).format(date);
}

export function initials(name: string, locale?: string): string {
  const words = name.trim().split(/\s+/).filter((word) => word.length > 0);
  const first = words.length > 0 ? Array.from(words[0])[0] : "";
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] : "";
  return (first + last).toLocaleUpperCase(locale);
}

const ticking = new Set<() => void>();
let ticker: ReturnType<typeof setInterval> | undefined;

export function subscribeClock(tick: () => void): () => void {
  ticking.add(tick);
  ticker ??= setInterval(() => ticking.forEach((listener) => listener()), 30_000);
  return () => {
    ticking.delete(tick);
    if (ticking.size > 0 || ticker === undefined) return;
    clearInterval(ticker);
    ticker = undefined;
  };
}

export function untilTomorrow(now: Date = new Date()): number {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime() + 1000;
}

export class EndWatch {
  private observer: IntersectionObserver | undefined;
  private target: Element | undefined;
  private visible = false;
  private pending = false;
  private shape: string | undefined;
  private idle = false;

  constructor(private readonly ask: () => void) {}

  attach(target: Element | null | undefined) {
    if ((target ?? undefined) === this.target) return;
    this.stop();
    this.target = target ?? undefined;
    if (!this.target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (observer !== this.observer) return;
      this.visible = entries[entries.length - 1].isIntersecting;
      if (!this.visible) this.pending = false;
      this.check();
    });
    this.observer = observer;
    observer.observe(this.target);
  }

  update(items: readonly ActivityData[], idle: boolean) {
    const shape = `${items.length}\n${items[0]?.id ?? ""}\n${items[items.length - 1]?.id ?? ""}`;
    const changed = shape !== this.shape;
    const woke = idle && !this.idle;
    this.shape = shape;
    this.idle = idle;
    if (changed) this.pending = false;
    if (!(changed || woke) || !this.observer || !this.target) return;
    // An observer only reports changes, so observing again makes it report whether the sentinel is still in view.
    this.observer.unobserve(this.target);
    this.observer.observe(this.target);
  }

  more() {
    this.pending = true;
    this.ask();
  }

  stop() {
    this.observer?.disconnect();
    this.observer = undefined;
    this.target = undefined;
    this.visible = false;
  }

  private check() {
    if (!this.visible || !this.idle || this.pending) return;
    this.pending = true;
    this.ask();
  }
}
