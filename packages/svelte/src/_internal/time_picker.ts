import type { TimeLayout, TimeParts, TimeUnit } from "./time_format";

export type DialUnit = Exclude<TimeUnit, "meridiem">;
export type ClockMark = { value: number; text: string; x: number; y: number; inner: boolean };
export type ClockHand = { angle: number; radius: number };
export type ClockTick = { value: number; x: number; y: number };

const OUTER = 78;
const INNER = 52;
const pad = (value: number) => String(value).padStart(2, "0");

export const ZERO: TimeParts = { hour: 0, minute: 0, second: 0 };

export const UNIT_LABELS: Readonly<Record<TimeUnit, string>> = { hour: "Hours", minute: "Minutes", second: "Seconds", meridiem: "AM or PM" };

function point(angle: number, radius: number) {
  return { x: radius * Math.sin(angle), y: -radius * Math.cos(angle) };
}

export function dialUnits(layout: TimeLayout): DialUnit[] {
  return layout.units.filter((unit): unit is DialUnit => unit !== "meridiem");
}

export function markGap(step: number): number {
  return step >= 5 ? step : step * 5;
}

export function clockMarks(unit: DialUnit, twelve: boolean, step: number): ClockMark[] {
  if (unit !== "hour") {
    const gap = markGap(step);
    return Array.from({ length: 60 / gap }, (_, at) => ({ value: at * gap, text: pad(at * gap), inner: false, ...point((at * gap * Math.PI) / 30, OUTER) }));
  }
  const outer = Array.from({ length: 12 }, (_, at) => ({ value: at === 0 ? 12 : at, text: String(at === 0 ? 12 : at), inner: false, ...point((at * Math.PI) / 6, OUTER) }));
  if (twelve) return outer.map((mark) => ({ ...mark, value: mark.value % 12 }));
  const inner = Array.from({ length: 12 }, (_, at) => ({ value: at === 0 ? 0 : at + 12, text: at === 0 ? "00" : String(at + 12), inner: true, ...point((at * Math.PI) / 6, INNER) }));
  return [...outer, ...inner];
}

export function clockTicks(unit: DialUnit, step: number): ClockTick[] {
  if (unit === "hour" || step === 1) return [];
  const gap = markGap(step);
  return Array.from({ length: 60 / step }, (_, at) => at * step)
    .filter((value) => value % gap !== 0)
    .map((value) => ({ value, ...point((value * Math.PI) / 30, OUTER) }));
}

export function clockValue(unit: DialUnit, time: TimeParts): number {
  return unit === "hour" ? time.hour : unit === "minute" ? time.minute : time.second;
}

export function clockHand(unit: DialUnit, time: TimeParts, twelve: boolean): ClockHand {
  if (unit !== "hour") return { angle: clockValue(unit, time) * 6, radius: OUTER };
  const inner = !twelve && (time.hour === 0 || time.hour > 12);
  return { angle: (time.hour % 12) * 30, radius: inner ? INNER : OUTER };
}

export function clockMarkActive(unit: DialUnit, mark: ClockMark, time: TimeParts, twelve: boolean): boolean {
  if (unit !== "hour") return mark.value === clockValue(unit, time);
  return twelve ? mark.value === time.hour % 12 : mark.value === time.hour;
}

export function clockPick(unit: DialUnit, x: number, y: number, time: TimeParts, twelve: boolean, step: number): TimeParts {
  const angle = (Math.atan2(x, -y) + 2 * Math.PI) % (2 * Math.PI);
  if (unit !== "hour") {
    const value = (Math.round(angle / ((Math.PI / 30) * step)) * step) % 60;
    return unit === "minute" ? { ...time, minute: value } : { ...time, second: value };
  }
  const slot = Math.round(angle / (Math.PI / 6)) % 12;
  if (twelve) return { ...time, hour: slot + (time.hour >= 12 ? 12 : 0) };
  const inner = Math.hypot(x, y) < (OUTER + INNER) / 2;
  return { ...time, hour: inner ? (slot === 0 ? 0 : slot + 12) : slot === 0 ? 12 : slot };
}

export function clockStep(unit: DialUnit, time: TimeParts, delta: number, step: number): TimeParts {
  if (unit === "hour") return { ...time, hour: (time.hour + delta + 24) % 24 };
  const now = clockValue(unit, time);
  const from = delta > 0 ? Math.floor(now / step) * step : Math.ceil(now / step) * step;
  const value = (from + delta + 60) % 60;
  return unit === "minute" ? { ...time, minute: value } : { ...time, second: value };
}

export function withMeridiem(time: TimeParts, pm: boolean): TimeParts {
  return { ...time, hour: (time.hour % 12) + (pm ? 12 : 0) };
}

export function clockText(unit: DialUnit, time: TimeParts, twelve: boolean): string {
  return pad(unit === "hour" && twelve ? time.hour % 12 || 12 : clockValue(unit, time));
}

export function wheelItems(unit: TimeUnit, layout: TimeLayout, step: number): string[] {
  if (unit === "meridiem") return layout.upper ? ["AM", "PM"] : ["am", "pm"];
  if (unit === "hour") return layout.twelve ? Array.from({ length: 12 }, (_, at) => pad(at === 0 ? 12 : at)) : Array.from({ length: 24 }, (_, at) => pad(at));
  return Array.from({ length: 60 / step }, (_, at) => pad(at * step));
}

export function wheelIndex(unit: TimeUnit, time: TimeParts | undefined, layout: TimeLayout, step: number): number {
  if (!time) return -1;
  if (unit === "meridiem") return time.hour >= 12 ? 1 : 0;
  if (unit === "hour") return layout.twelve ? time.hour % 12 : time.hour;
  return Math.floor((unit === "minute" ? time.minute : time.second) / step);
}

export function wheelPick(unit: TimeUnit, index: number, time: TimeParts, layout: TimeLayout, step: number): TimeParts {
  if (unit === "meridiem") return withMeridiem(time, index === 1);
  if (unit === "hour") return { ...time, hour: layout.twelve ? index + (time.hour >= 12 ? 12 : 0) : index };
  return unit === "minute" ? { ...time, minute: index * step } : { ...time, second: index * step };
}
