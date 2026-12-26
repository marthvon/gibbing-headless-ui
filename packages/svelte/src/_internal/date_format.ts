import { orderedRange, type DateRange } from "./calendar";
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

function rangePartsOf(format: string, separator: string): MaskPart[] {
  const second = partsOf(format).map((part) => ("key" in part ? { ...part, key: part.key + "2" } : part));
  return [...partsOf(format), { text: separator }, ...second];
}

function realRange(read: MaskRead): boolean {
  return realDay(read) && realDay({ Y: read.Y2, M: read.M2, D: read.D2 });
}

export function rangeGuard(format: string, separator: string): TextGuard {
  return maskGuard(rangePartsOf(format, separator), realRange);
}

export function completeRange(text: string, format: string, separator: string, eager: boolean): string {
  return separateMask(rangePartsOf(format, separator), text, eager);
}

export function parseRange(text: string, format: string, separator: string): DateRange | undefined {
  if (text.slice(format.length, format.length + separator.length) !== separator) return undefined;
  const from = parseDate(text.slice(0, format.length), format);
  const to = parseDate(text.slice(format.length + separator.length), format);
  return from && to ? orderedRange(from, to) : undefined;
}

export function formatRange(range: DateRange, format: string, separator: string): string {
  if (!range.from) return "";
  return range.to ? formatDate(range.from, format) + separator + formatDate(range.to, format) : formatDate(range.from, format) + separator;
}
