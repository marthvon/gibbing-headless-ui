import { maskGuard, readMask, separateMask, type MaskPart, type MaskRead } from "./mask";
import type { TextGuard } from "./textbox";

function partsOf(format: string): MaskPart[] {
  return (format.match(/YYYY|MM|DD|[^YMD]+/g) ?? []).map((token) =>
    token === "YYYY" ? { key: "Y", size: 4, min: 1, max: 9999 }
      : token === "MM" ? { key: "M", size: 2, min: 1, max: 12 }
      : token === "DD" ? { key: "D", size: 2, min: 1, max: 31 }
      : { text: token }
  );
}

function daysIn(month: number, year = 2000): number {
  return new Date(year, month, 0).getDate();
}

function realDay(read: MaskRead): boolean {
  return !read.M || !read.D || read.D <= daysIn(read.M, read.Y);
}

export function dateGuard(format: string): TextGuard {
  return maskGuard(partsOf(format), realDay);
}

export function completeDate(text: string, format: string, eager: boolean): string {
  return separateMask(partsOf(format), text, eager);
}

export function parseDate(text: string, format: string): string | undefined {
  const read = text.length === format.length ? readMask(partsOf(format), text) : null;
  if (!read?.Y || !read.M || !read.D || !realDay(read)) return undefined;
  return `${String(read.Y).padStart(4, "0")}-${String(read.M).padStart(2, "0")}-${String(read.D).padStart(2, "0")}`;
}

export function formatDate(iso: string, format: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return "";
  return format.replace(/YYYY|MM|DD/g, (token) => (token === "YYYY" ? match[1] : token === "MM" ? match[2] : match[3]));
}
