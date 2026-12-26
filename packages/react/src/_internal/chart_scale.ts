import { scaleBand, scaleLinear, scalePoint, scaleTime, scaleUtc } from "d3-scale";
import { clockOf, dateRange, dateText, dateTicks, isoDate, isoText, numberText, numberTicks, shareText, type ChartValue } from "./chart_format";

export type ChartDomain = readonly (ChartValue | null)[];
export type ChartFormat = (value: any) => string;
export type ChartScale = { (value: any): any; copy(): any; domain(): any[]; range(): any[] };
export type ChartPolar = { start?: number; end?: number; inner?: number; outer?: number };

export type ChartAxisView = {
  discrete: boolean;
  width: number;
  base: number;
  values: readonly ChartValue[];
  at: (value: ChartValue) => number;
  ticks: (count: number, asked?: boolean) => ChartValue[];
  labels: (values: readonly ChartValue[]) => string[];
  text: (value: ChartValue) => string;
  range: (from: ChartValue, to: ChartValue) => string;
};
export type ChartAxisInput = {
  side: "x" | "y";
  role: "shared" | "value" | "free";
  band: boolean;
  point: boolean;
  zero: boolean;
  room: number;
  nice: boolean;
  share: boolean;
  padding: number;
  edge: number;
  wrap: boolean;
  values: readonly ChartValue[];
  marks: readonly ChartValue[];
  scale: ChartScale | undefined;
  domain: ChartDomain | undefined;
  format: ChartFormat | undefined;
  locale: string | undefined;
};
export type ChartDisc = { start: number; end: number; inner: number; outer: number; left: number; top: number; width: number; height: number };

const DAY = 86_400_000;

export const slotKey = (value: ChartValue) => (value instanceof Date ? `@${+value}` : String(value));

export function unique(values: readonly ChartValue[]): ChartValue[] {
  const seen = new Map<string, ChartValue>();
  for (const value of values) if (!seen.has(slotKey(value))) seen.set(slotKey(value), value);
  return [...seen.values()];
}

function niceEnds(low: number, high: number): [number, number] {
  const found = [5, 4, 6, 3].flatMap((count) => {
    const scale = scaleLinear().domain([low, high]).nice(count);
    return scale.ticks(count).length > 8 ? [] : [scale.domain() as [number, number]];
  });
  return found.reduce((best, ends) => (ends[1] - ends[0] < (best[1] - best[0]) * 0.95 ? ends : best), found[0] ?? scaleLinear().domain([low, high]).nice().domain());
}

function evenTicks(low: number, high: number, count: number, whole: boolean, asked = false): number[] {
  const scale = scaleLinear().domain([low, high]);
  const full = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    .map((tries) => scale.ticks(tries))
    .filter((ticks) => ticks.length > 1 && (!whole || ticks.every(Number.isInteger)) && Math.abs(ticks[ticks.length - 1] - ticks[0]) >= Math.abs(high - low) * (1 - 1e-9));
  const thinned = full.flatMap((ticks) => [2, 3, 4].flatMap((stride) => {
    const step = Math.abs(ticks[stride] - ticks[0]);
    const lead = Math.round((step / 10 ** Math.floor(Math.log10(step))) * 100) / 100;
    const kept = ticks.filter((_, index) => index % stride === 0);
    return (ticks.length - 1) % stride === 0 && [1, 2, 2.5, 3, 4, 5, 6, 8].includes(lead) && (low * high >= 0 || kept.includes(0)) ? [kept] : [];
  }));
  const miss = (ticks: readonly number[]) => Math.abs(ticks.length - 1 - count);
  for (const sets of asked ? [[...full, ...thinned]] : [full, thinned]) {
    const best = sets.reduce<number[] | null>((least, ticks) => (!least || miss(ticks) < miss(least) ? ticks : least), null);
    if (best && miss(best) <= Math.max(1, count / 2)) return best;
  }
  return scale.ticks(count).filter((tick) => !whole || Number.isInteger(tick));
}

export function makeAxis({ side, role, band, point, zero, room, nice, share, padding, edge, wrap, values, marks, scale: given, domain, format, locale }: ChartAxisInput): ChartAxisView {
  const wanted = domain?.filter((value) => value !== null) ?? [];
  const seen = values.length || wanted.length ? [...values, ...wanted] : marks;
  const dated = seen.length > 0 && seen.every((value) => value instanceof Date || isoText(value));
  const counted = (value: ChartValue) => typeof value === "number" || (role !== "shared" && typeof value === "string" && !!value.trim() && Number.isFinite(+value));
  const numeric = !dated && seen.every(counted);
  const parse = (value: ChartValue): any => (dated && typeof value === "string" ? isoDate(value) : numeric ? +value : value);
  const dates: Date[] = dated ? seen.map(parse) : [];
  const { utc } = clockOf(dates);
  const time = dated ? dateText(locale, dates, utc) : String;
  const number = share ? shareText(locale) : numberText(locale, role === "shared");
  const text = format ?? ((value: ChartValue) => (dated ? time(parse(value)) : numeric ? number(+value) : String(value)));
  const span = dated && !format ? dateRange(locale, dates, utc) : undefined;
  const words = {
    text,
    range: (from: ChartValue, to: ChartValue) => (span ? span(parse(from), parse(to)) : `${text(from)} – ${text(to)}`),
    labels: (ticks: readonly ChartValue[]) => {
      if (format) return ticks.map(format);
      if (dated) return dateTicks(locale, ticks.map(parse), utc);
      return numeric ? numberTicks(locale, ticks.map(Number), role === "shared", share) : ticks.map(String);
    }
  };

  if (given ? "bandwidth" in given : band || (!dated && !numeric)) {
    const known = domain ? unique(wanted) : unique(values);
    if (!domain && (dated || numeric)) known.sort((a, b) => +parse(a) - +parse(b));
    const dots = point && !band;
    const scale = given?.copy() ?? (dots ? scalePoint<any>().padding(wrap ? 0 : edge) : scaleBand<any>().paddingInner(padding).paddingOuter(padding / 2));
    scale.domain(known).range([0, wrap && dots && known.length ? 1 - 1 / known.length : 1]);
    const width = scale.bandwidth();
    return {
      ...words,
      discrete: true,
      width,
      base: side === "y" ? 1 : 0,
      values: known,
      at: (value) => {
        const start = scale(value);
        return start === undefined ? NaN : start + width / 2;
      },
      ticks: (count) => {
        if (dated && known.length > 12) {
          const days = new Map(known.map((value) => [+parse(value), value]));
          const even = (utc ? scaleUtc() : scaleTime()).domain([parse(known[0]), parse(known[known.length - 1])]).ticks(count).flatMap((tick) => days.get(+tick) ?? []);
          if (even.length > 1) return even;
        }
        const stride = Math.ceil(known.length / 60);
        return known.filter((_, at) => at % stride === 0);
      }
    };
  }

  const log = !!given && "base" in given;
  const numbers = [...values, ...marks].map((value) => +parse(value)).filter((value) => Number.isFinite(value) && (!log || value > 0));
  if (zero && !dated && !log) numbers.push(0);
  let low = numbers.reduce((least, value) => Math.min(least, value), Infinity);
  let high = numbers.reduce((most, value) => Math.max(most, value), -Infinity);
  if (low > high) [low, high] = log ? [1, 10] : [0, 1];
  if (low === high) [low, high] = dated ? [low - DAY / 2, high + DAY / 2] : low ? [low - Math.abs(low) / 2, high + Math.abs(high) / 2] : [0, 1];
  if (room && !dated && !log) [low, high] = [zero && low === 0 ? 0 : low - (high - low) * room, zero && high === 0 ? 0 : high + (high - low) * room];
  const scale = given?.copy() ?? (dated ? (utc ? scaleUtc() : scaleTime()) : scaleLinear());
  const [first, last] = [domain?.[0] ?? null, domain?.[1] ?? null];
  const ends = (found: any[]) => [first === null ? found[0] : parse(first), last === null ? found[found.length - 1] : parse(last)];
  scale.domain(ends([low, high])).range(side === "x" ? [0, 1] : [1, 0]);
  if (nice && scale.nice) scale.domain(ends(given || dated ? scale.nice(5).domain() : niceEnds(low, high)));
  const [from, to] = scale.domain().map(Number);
  const least = Math.min(from, to);
  const whole = numeric && !share && numbers.every(Number.isInteger);
  return {
    ...words,
    discrete: false,
    width: 0,
    base: scale(!dated && least <= 0 && Math.max(from, to) >= 0 ? 0 : least),
    values: scale.domain(),
    at: (value) => {
      const at = scale(parse(value));
      return Number.isFinite(at) ? at : NaN;
    },
    ticks: (count, asked) => (given || dated ? (scale.ticks?.(count) ?? scale.domain()) : evenTicks(from, to, count, whole, asked))
  };
}

const polar = (angle: number, radius: number): [number, number] => [Math.sin((angle * Math.PI) / 180) * radius, -Math.cos((angle * Math.PI) / 180) * radius];

export function makeDisc({ start = 0, end = 360, inner = 0, outer = 1 }: ChartPolar): ChartDisc {
  const [from, to] = [Math.min(start, end), Math.max(start, end)];
  const angles = to - from >= 360 ? [] : [from, to];
  for (let turn = Math.ceil(from / 90) * 90; turn <= Math.min(to, from + 360); turn += 90) angles.push(turn);
  const points = angles.flatMap((angle) => [polar(angle, inner), polar(angle, 1)]);
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  return { start, end, inner, outer, left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
}

export function discSpot(disc: ChartDisc, x: number, y: number): { angle: number; radius: number } {
  return { angle: disc.start + x * (disc.end - disc.start), radius: disc.outer * (disc.inner + (1 - y) * (1 - disc.inner)) };
}

export function discPoint(disc: ChartDisc, angle: number, radius: number): [number, number] {
  const [x, y] = polar(angle, radius);
  return [(x - disc.left) / disc.width, (y - disc.top) / disc.height];
}

export function discRead(disc: ChartDisc, x: number, y: number): { angle: number; radius: number } {
  const [right, down] = [disc.left + x * disc.width, disc.top + y * disc.height];
  const turn = (Math.atan2(right, -down) * 180) / Math.PI;
  const low = Math.min(disc.start, disc.end);
  return { angle: low + ((((turn - low) % 360) + 360) % 360), radius: Math.hypot(right, down) };
}
