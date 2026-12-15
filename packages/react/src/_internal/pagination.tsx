import type { ReactNode } from "react";
import { ify, type Content } from "../utils";

export type PagerProps = {
  page: number;
  pages: number;
  hasNext: boolean;
  pageSize: number;
  pageSizes: readonly number[];
  onPage: (page: number) => void;
  onPageSize: ((size: number) => void) | undefined;
  className: string | undefined;
  sizeClass: string | undefined;
  buttonClass: string | undefined;
  sizeCaption: Content | undefined;
  previous: Content | undefined;
  next: Content | undefined;
  pageText: ((page: number, pages: number) => ReactNode) | undefined;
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

export function PageSize({ pageSize, pageSizes, onPageSize, sizeClass, sizeCaption }: {
  pageSize: number;
  pageSizes: readonly number[];
  onPageSize: (size: number) => void;
  sizeClass: string | undefined;
  sizeCaption: Content | undefined;
}) {
  return (
    <label className="pagination-size">
      {typeof sizeCaption === "function" ? sizeCaption() : sizeCaption ?? "Rows"}
      <select className={ify("pagination-size-select", sizeClass)} value={pageSize} onChange={(event) => onPageSize(Number(event.currentTarget.value))}>
        {pageSizes.map((size) => (
          <option key={size} value={size}>{size}</option>
        ))}
      </select>
    </label>
  );
}
