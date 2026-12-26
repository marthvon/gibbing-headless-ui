export type ChartValue = string | number | Date;

const ISO = /^\d{4}-\d{2}(-\d{2})?(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;
const GRAINS = ["year", "month", "day", "minute", "second"] as const;
const KEPT = 10_000;

type Write = (value: number | Date) => string;
const made = new Map<string, unknown>();

function once<F>(kind: string, locale: string | undefined, options: object, make: () => F): F {
  const key = `${kind} ${locale} ${JSON.stringify(options)}`;
  if (!made.has(key)) made.set(key, make());
  return made.get(key) as F;
}

function keep(format: (value: number) => string): Write {
  const texts = new Map<number, string>();
  return (value) => {
    const at = +value + 0;
    const known = texts.get(at);
    if (known !== undefined) return known;
    if (texts.size >= KEPT) texts.clear();
    const text = format(at);
    texts.set(at, text);
    return text;
  };
}

const writeNumber = (locale: string | undefined, options: Intl.NumberFormatOptions) => once("number", locale, options, () => keep(new Intl.NumberFormat(locale, options).format));
const writeDate = (locale: string | undefined, options: Intl.DateTimeFormatOptions) => once("date", locale, options, () => keep(new Intl.DateTimeFormat(locale, options).format));

export type ChartClock = { grain: (typeof GRAINS)[number]; utc: boolean };

export function isoText(value: unknown): value is string {
  return typeof value === "string" && ISO.test(value);
}

export function isoDate(text: string): Date {
  if (text.includes("T")) return new Date(text);
  const [year, month, day = 1] = text.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function clockOf(dates: readonly Date[]): ChartClock {
  const local = dates.every((date) => !date.getHours() && !date.getMinutes() && !date.getSeconds());
  const utc = !local && dates.every((date) => +date % 86_400_000 === 0);
  let rank = 0;
  for (const date of dates) {
    const [month, day, clock, seconds] = utc
      ? [date.getUTCMonth(), date.getUTCDate(), 0, 0]
      : [date.getMonth(), date.getDate(), date.getHours() || date.getMinutes(), date.getSeconds()];
    rank = Math.max(rank, seconds ? 4 : clock ? 3 : day !== 1 ? 2 : month ? 1 : 0);
  }
  return { grain: GRAINS[rank], utc };
}

const TICK: Record<ChartClock["grain"], Intl.DateTimeFormatOptions> = {
  year: { year: "numeric" },
  month: { month: "short" },
  day: { month: "short", day: "numeric" },
  minute: { hour: "numeric", minute: "2-digit" },
  second: { hour: "numeric", minute: "2-digit", second: "2-digit" }
};
const FULL: Record<ChartClock["grain"], Intl.DateTimeFormatOptions> = {
  year: { year: "numeric" },
  month: { month: "long", year: "numeric" },
  day: { weekday: "short", month: "short", day: "numeric", year: "numeric" },
  minute: { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" },
  second: { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", second: "2-digit" }
};

export function dateTicks(locale: string | undefined, dates: readonly Date[], utc: boolean): string[] {
  const zone = utc ? { timeZone: "UTC" } : undefined;
  const { grain } = clockOf(dates);
  const text = (options: Intl.DateTimeFormatOptions) => writeDate(locale, { ...options, ...zone });
  const years = new Set(dates.map((date) => (utc ? date.getUTCFullYear() : date.getFullYear())));
  if (grain === "month" && years.size > 1) return dates.map(text({ month: "short", year: "numeric" }));
  if (grain !== "minute") return dates.map(text(TICK[grain]));
  const clock = text(dates.some((date) => date.getMinutes()) ? TICK.minute : { hour: "numeric" });
  const day = text(TICK.day);
  const days = new Set(dates.map((date) => date.toDateString()));
  return dates.map((date) => (days.size > 1 && !date.getHours() && !date.getMinutes() ? day : clock)(date));
}

export function dateText(locale: string | undefined, dates: readonly Date[], utc: boolean): (date: Date) => string {
  return writeDate(locale, { ...FULL[clockOf(dates).grain], ...(utc ? { timeZone: "UTC" } : undefined) });
}

export function dateRange(locale: string | undefined, dates: readonly Date[], utc: boolean): (from: Date, to: Date) => string {
  const options = { ...FULL[clockOf(dates).grain], ...(utc ? { timeZone: "UTC" } : undefined) };
  const text = once("range", locale, options, () => new Intl.DateTimeFormat(locale, options));
  return (from, to) => text.formatRange(+from < +to ? from : to, +from < +to ? to : from);
}

export function numberTicks(locale: string | undefined, values: readonly number[], named: boolean, share: boolean): string[] {
  const most = Math.max(...values.map(Math.abs), 0);
  const step = values.length > 1 ? Math.min(...values.slice(1).map((value, at) => Math.abs(value - values[at])).filter(Boolean)) : 0;
  const decimals = step > 0 && Number.isFinite(step) ? Math.min(6, Math.max(0, Math.ceil(-Math.log10(step) - 1e-9))) : 2;
  const whole = values.every(Number.isInteger);
  const options: Intl.NumberFormatOptions = share
    ? { style: "percent", maximumFractionDigits: 0 }
    : named && whole && most < 10_000
      ? { useGrouping: false }
      : most >= 10_000
        ? { notation: "compact", maximumFractionDigits: 2 }
        : { maximumFractionDigits: whole ? 0 : Math.max(1, decimals) };
  return values.map(writeNumber(locale, options));
}

export function numberText(locale: string | undefined, named: boolean): (value: number) => string {
  const plain = writeNumber(locale, { useGrouping: false });
  const large = writeNumber(locale, { maximumFractionDigits: 2 });
  const small = writeNumber(locale, { maximumSignificantDigits: 3 });
  return (value) => (named && Number.isInteger(value) && Math.abs(value) < 10_000 ? plain : value && Math.abs(value) < 1 ? small : large)(value);
}

export function shareText(locale: string | undefined): (share: number) => string {
  return writeNumber(locale, { style: "percent", maximumFractionDigits: 1 });
}
