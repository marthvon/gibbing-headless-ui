import { maskGuard, maskLength, readMask, separateMask, type MaskPart } from "./mask";
import type { TextGuard } from "./textbox";

export type TimeUnit = "hour" | "minute" | "second" | "meridiem";
export type TimeParts = { hour: number; minute: number; second: number };
export type TimeLayout = { units: readonly TimeUnit[]; twelve: boolean; seconds: boolean; upper: boolean };
export type TimeStep = 1 | 2 | 3 | 4 | 5 | 6 | 10 | 12 | 15 | 20 | 30 | 60;
export type TimeSteps = { minute: number; second: number };

const TOKENS = /HH|hh|mm|ss|A|a|[^HhmsAa]+/g;
const EVERY: TimeSteps = { minute: 1, second: 1 };

function divisor(step: number | undefined): number {
  return step !== undefined && Number.isInteger(step) && step > 0 && 60 % step === 0 ? step : 1;
}

export function timeSteps(minute: number | undefined, second: number | undefined): TimeSteps {
  return { minute: divisor(minute), second: divisor(second) };
}

export function unitStep(unit: TimeUnit, steps: TimeSteps): number {
  return unit === "minute" ? steps.minute : unit === "second" ? steps.second : 1;
}

function partsOf(format: string, steps: TimeSteps = EVERY): MaskPart[] {
  return (format.match(TOKENS) ?? []).map((token) =>
    token === "HH" ? { key: "H", size: 2, min: 0, max: 23, pad: true }
      : token === "hh" ? { key: "h", size: 2, min: 1, max: 12, pad: true }
      : token === "mm" ? { key: "m", size: 2, min: 0, max: 59, step: steps.minute, pad: true }
      : token === "ss" ? { key: "s", size: 2, min: 0, max: 59, step: steps.second, pad: true }
      : token === "A" ? { key: "p", options: ["AM", "PM"] }
      : token === "a" ? { key: "p", options: ["am", "pm"] }
      : { text: token }
  );
}

const pad = (value: number) => String(value).padStart(2, "0");

export function timeLayout(format: string): TimeLayout {
  const tokens: readonly string[] = format.match(TOKENS) ?? [];
  const units: TimeUnit[] = [];
  for (const token of tokens) {
    const unit: TimeUnit | undefined = token === "HH" || token === "hh" ? "hour" : token === "mm" ? "minute" : token === "ss" ? "second" : token === "A" || token === "a" ? "meridiem" : undefined;
    if (unit && !units.includes(unit)) units.push(unit);
  }
  return { units, twelve: tokens.includes("hh"), seconds: tokens.includes("ss"), upper: !tokens.includes("a") };
}

export function timeGuard(format: string, steps: TimeSteps = EVERY): TextGuard {
  return maskGuard(partsOf(format, steps));
}

export function timeLength(format: string): number {
  return maskLength(partsOf(format));
}

export function completeTime(text: string, format: string, eager: boolean): string {
  return separateMask(partsOf(format), text, eager);
}

export function readTime(value: string): TimeParts | undefined {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
  if (!match) return undefined;
  return { hour: Number(match[1]), minute: Number(match[2]), second: Number(match[3] ?? 0) };
}

export function writeTime(time: TimeParts, format: string): string {
  return `${pad(time.hour)}:${pad(time.minute)}${timeLayout(format).seconds ? `:${pad(time.second)}` : ""}`;
}

export function parseTime(text: string, format: string, steps: TimeSteps = EVERY): string | undefined {
  const parts = partsOf(format, steps);
  if (text.length !== maskLength(parts)) return undefined;
  const read = readMask(parts, text);
  if (!read) return undefined;
  for (const part of parts) if (!("text" in part) && read[part.key] === undefined) return undefined;
  const hour = read.H ?? (read.h !== undefined ? (read.h % 12) + (read.p === 1 ? 12 : 0) : 0);
  return writeTime({ hour, minute: read.m ?? 0, second: read.s ?? 0 }, format);
}

export function formatTime(value: string, format: string): string {
  const time = readTime(value);
  if (!time) return "";
  return format.replace(TOKENS, (token) =>
    token === "HH" ? pad(time.hour)
      : token === "hh" ? pad(time.hour % 12 || 12)
      : token === "mm" ? pad(time.minute)
      : token === "ss" ? pad(time.second)
      : token === "A" ? (time.hour < 12 ? "AM" : "PM")
      : token === "a" ? (time.hour < 12 ? "am" : "pm")
      : token
  );
}
