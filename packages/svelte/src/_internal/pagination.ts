import type { Snippet } from "svelte";
import type { Content } from "../utils";

export type PagerProps = {
  page: number;
  pages: number;
  hasNext: boolean;
  pageSize: number;
  pageSizes: readonly number[];
  onpage: (page: number) => void;
  onpagesize: ((size: number) => void) | undefined;
  className: string | undefined;
  sizeClass: string | undefined;
  buttonClass: string | undefined;
  sizeCaption: Content | undefined;
  previous: Content | undefined;
  next: Content | undefined;
  pageText: Snippet<[number, number]> | undefined;
};

export function pageDigits(text: string): string {
  return text.replace(/\D+/g, "");
}

export function pageTarget(text: string, pages: number): number | null {
  const typed = Number.parseInt(text, 10);
  if (!Number.isFinite(typed)) return null;
  return Math.min(Math.max(pages, 1), Math.max(1, typed)) - 1;
}

export function pageStep(page: number, pages: number, delta: number): number {
  return Math.min(Math.max(pages, 1) - 1, Math.max(0, page + delta));
}
