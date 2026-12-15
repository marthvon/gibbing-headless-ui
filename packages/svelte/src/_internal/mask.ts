import type { TextGuard } from "./textbox";

export type MaskPart =
  | { text: string }
  | { key: string; size: number; min: number; max: number; step?: number; pad?: boolean }
  | { key: string; options: readonly string[] };
export type MaskRead = Partial<Record<string, number>>;

function sizeOf(part: Exclude<MaskPart, { text: string }>): number {
  return "options" in part ? part.options[0].length : part.size;
}

function option(part: { options: readonly string[] }, chunk: string): string | undefined {
  const typed = chunk.toLowerCase();
  return part.options.find((choice) => choice.toLowerCase().startsWith(typed));
}

function starts(part: MaskPart | undefined, char: string): boolean {
  if (!part || "text" in part) return false;
  return "options" in part ? option(part, char) !== undefined : /\d/.test(char);
}

function take(part: Exclude<MaskPart, { text: string }>, text: string, at: number): string {
  if (!("options" in part)) return /^\d*/.exec(text.slice(at, at + part.size))![0];
  let length = 0;
  while (length < sizeOf(part) && at + length < text.length && option(part, text.slice(at, at + length + 1))) length++;
  return text.slice(at, at + length);
}

function reachable(part: { size: number; min: number; max: number; step?: number }, digits: string): boolean {
  const step = part.step ?? 1;
  const low = Math.max(part.min, Number(digits.padEnd(part.size, "0")));
  const high = Math.min(part.max, Number(digits.padEnd(part.size, "9")));
  return Math.ceil(low / step) * step <= high;
}

function padded(part: { size: number; min: number; max: number; step?: number; pad?: boolean }, digits: string): string {
  if (!part.pad || !digits || digits.length >= part.size) return digits;
  for (let digit = 0; digit < 10; digit++) if (reachable(part, digits + digit)) return digits;
  const whole = digits.padStart(part.size, "0");
  return reachable(part, whole) ? whole : digits;
}

export function readMask(parts: readonly MaskPart[], text: string): MaskRead | null {
  const read: MaskRead = {};
  let at = 0;
  for (const part of parts) {
    if (at === text.length) break;
    if ("text" in part) {
      for (const char of part.text) {
        if (at === text.length) break;
        if (text[at++] !== char) return null;
      }
      continue;
    }
    const chunk = take(part, text, at);
    at += chunk.length;
    if (chunk.length < sizeOf(part) && at < text.length) return null;
    if ("options" in part) {
      if (chunk.length === sizeOf(part)) read[part.key] = part.options.indexOf(option(part, chunk)!);
      continue;
    }
    if (chunk && !reachable(part, chunk)) return null;
    if (chunk.length === part.size) read[part.key] = Number(chunk);
  }
  return at < text.length ? null : read;
}

export function separateMask(parts: readonly MaskPart[], text: string, eager: boolean): string {
  let out = "";
  let at = 0;
  for (let index = 0; index < parts.length; index++) {
    const part = parts[index];
    if ("text" in part) {
      if (at === text.length) {
        if (eager && out) out += part.text;
        break;
      }
      if (text.startsWith(part.text, at)) at += part.text.length;
      else if (!starts(parts[index + 1], text[at])) return out + text.slice(at);
      out += part.text;
      continue;
    }
    const typed = take(part, text, at);
    at += typed.length;
    const chunk = "options" in part ? typed : padded(part, typed);
    if ("options" in part && chunk) {
      const choices = part.options.filter((choice) => choice.toLowerCase().startsWith(chunk.toLowerCase()));
      const whole = eager && at === text.length && choices.length === 1;
      out += whole ? choices[0] : choices[0].slice(0, chunk.length);
      if (whole) continue;
    } else out += chunk;
    if (chunk.length < sizeOf(part)) break;
  }
  return out + text.slice(at);
}

export function maskGuard(parts: readonly MaskPart[], valid: (read: MaskRead) => boolean = () => true): TextGuard {
  return {
    test: (text) => {
      const read = readMask(parts, separateMask(parts, text, false));
      return read !== null && valid(read);
    }
  };
}

export function maskLength(parts: readonly MaskPart[]): number {
  return parts.reduce((total, part) => total + ("text" in part ? part.text.length : sizeOf(part)), 0);
}
