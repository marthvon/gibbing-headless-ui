"use client";

import type { ReactNode } from "react";
import { PageSize } from "../_internal/pagination";
import { PAGE_SIZES } from "../_internal/table_layout";
import { ify, type Content } from "../utils";

export type { PagerProps } from "../_internal/pagination";

export default function OffsetPaginationA({
  page, pages, onPage, pageSize = 10, pageSizes = PAGE_SIZES, onPageSize, label = "Pagination", className, sizeClass, buttonClass,
  sizeCaption, previous, next, pageText
}: {
  page: number;
  pages: number;
  onPage: (page: number) => void;
  pageSize?: number;
  pageSizes?: readonly number[];
  onPageSize?: (size: number) => void;
  label?: string;
  className?: string;
  sizeClass?: string;
  buttonClass?: string;
  sizeCaption?: Content;
  previous?: Content;
  next?: Content;
  pageText?: (page: number, pages: number) => ReactNode;
}) {
  return (
    <nav className={ify("pagination", className)} aria-label={label}>
      {onPageSize && pageSizes.length > 0 ? (
        <PageSize pageSize={pageSize} pageSizes={pageSizes} onPageSize={onPageSize} sizeClass={sizeClass} sizeCaption={sizeCaption} />
      ) : null}
      <button type="button" className={ify("pagination-button", buttonClass)} disabled={page <= 0} onClick={() => onPage(page - 1)}>
        {typeof previous === "function" ? previous() : previous ?? "Previous"}
      </button>
      {pageText ? pageText(page, pages) : <span className="pagination-text">Page {page + 1} of {pages}</span>}
      <button type="button" className={ify("pagination-button", buttonClass)} disabled={page + 1 >= pages} onClick={() => onPage(page + 1)}>
        {typeof next === "function" ? next() : next ?? "Next"}
      </button>
    </nav>
  );
}
