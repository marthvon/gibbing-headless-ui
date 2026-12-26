export type Hsva = { h: number; s: number; v: number; a: number };
export type Rgba = { r: number; g: number; b: number; a: number };

const HEX = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const pair = (n: number) => n.toString(16).padStart(2, "0");
const unit = (n: number) => Math.min(1, Math.max(0, Math.round(n * 1000) / 1000));

export const BLACK: Hsva = { h: 0, s: 0, v: 0, a: 1 };

export function parseHex(text: string): Rgba | null {
  const match = HEX.exec(text.trim());
  if (!match) return null;
  const short = match[1]!.length <= 4;
  const digits = short ? [...match[1]!].map((digit) => digit + digit).join("") : match[1]!;
  const channel = (at: number) => parseInt(digits.slice(at, at + 2), 16);
  return { r: channel(0), g: channel(2), b: channel(4), a: digits.length === 8 ? channel(6) / 255 : 1 };
}

export function hsvaToRgba({ h, s, v, a }: Hsva): Rgba {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255);
  };
  return { r: channel(5), g: channel(3), b: channel(1), a };
}

export function rgbaToHsva({ r, g, b, a }: Rgba, hue: number): Hsva {
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const max = Math.max(red, green, blue);
  const delta = max - Math.min(red, green, blue);
  let h = hue;
  if (delta) {
    if (max === red) h = 60 * (((green - blue) / delta + 6) % 6);
    else if (max === green) h = 60 * ((blue - red) / delta + 2);
    else h = 60 * ((red - green) / delta + 4);
  }
  return { h: Math.round(h * 100) / 100, s: max ? delta / max : 0, v: max, a };
}

export function rgbaToHex({ r, g, b, a }: Rgba, alpha: boolean): string {
  return `#${pair(r)}${pair(g)}${pair(b)}${alpha ? pair(Math.round(a * 255)) : ""}`;
}

export function hsvaToHex(hsva: Hsva, alpha: boolean): string {
  return rgbaToHex(hsvaToRgba(hsva), alpha);
}

export function sameColor(first: string, second: string, alpha = true): boolean {
  const one = parseHex(first);
  const two = parseHex(second);
  return !!one && !!two && one.r === two.r && one.g === two.g && one.b === two.b && (!alpha || Math.round(one.a * 255) === Math.round(two.a * 255));
}

export function follow(hsva: Hsva, text: string, alpha: boolean): Hsva {
  if (sameColor(hsvaToHex(hsva, alpha), text, alpha)) return hsva;
  const rgba = parseHex(text);
  if (!rgba) return hsva;
  const next = rgbaToHsva(alpha ? rgba : { ...rgba, a: 1 }, hsva.h);
  return next.v === 0 ? { ...next, s: hsva.s } : next;
}

export function padPoint(hsva: Hsva, rect: DOMRect, x: number, y: number): Hsva {
  return { ...hsva, s: unit((x - rect.left) / rect.width), v: unit(1 - (y - rect.top) / rect.height) };
}

export function padKey(hsva: Hsva, key: string, shift: boolean): Hsva | null {
  const step = shift ? 0.1 : 0.01;
  if (key === "ArrowLeft") return { ...hsva, s: unit(hsva.s - step) };
  if (key === "ArrowRight") return { ...hsva, s: unit(hsva.s + step) };
  if (key === "ArrowUp") return { ...hsva, v: unit(hsva.v + step) };
  if (key === "ArrowDown") return { ...hsva, v: unit(hsva.v - step) };
  if (key === "PageUp") return { ...hsva, v: unit(hsva.v + 0.1) };
  if (key === "PageDown") return { ...hsva, v: unit(hsva.v - 0.1) };
  if (key === "Home") return { ...hsva, s: 0 };
  if (key === "End") return { ...hsva, s: 1 };
  return null;
}

export function padText(saturation: number, brightness: number): string {
  return `Saturation ${Math.round(saturation * 100)}%, brightness ${Math.round(brightness * 100)}%`;
}
