"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { PageSize, pageDigits, pageStep, pageTarget } from "../_internal/pagination";
import { PAGE_SIZES } from "../_internal/table_layout";
import { ify, type Content } from "../utils";

export type { PagerProps } from "../_internal/pagination";

export default function OffsetPaginationB({
  page, pages, onPage, pageSize = 10, pageSizes = PAGE_SIZES, onPageSize, label = "Pagination", className, sizeClass, buttonClass,
  inputClass, sizeCaption, previous, next, pageCaption, pageTotal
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
  inputClass?: string;
  sizeCaption?: Content;
  previous?: Content;
  next?: Content;
  pageCaption?: Content;
  pageTotal?: (pages: number) => ReactNode;
}) {
  const [draft, setDraft] = useState(String(page + 1));

  useEffect(() => setDraft(String(page + 1)), [page]);

  function go(to: number) {
    setDraft(String(to + 1));
    if (to !== page) onPage(to);
  }

  function commit() {
    const to = pageTarget(draft, pages);
    if (to === null) setDraft(String(page + 1));
    else go(to);
  }

  return (
    <nav className={ify("pagination", className)} aria-label={label}>
      {onPageSize && pageSizes.length > 0 ? (
        <PageSize pageSize={pageSize} pageSizes={pageSizes} onPageSize={onPageSize} sizeClass={sizeClass} sizeCaption={sizeCaption} />
      ) : null}
      <button type="button" className={ify("pagination-button", buttonClass)} disabled={page <= 0} onClick={() => onPage(page - 1)}>
        {typeof previous === "function" ? previous() : previous ?? "Previous"}
      </button>
      <label className="pagination-jump">
        {typeof pageCaption === "function" ? pageCaption() : <span>{pageCaption ?? "Page"}</span>}
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          size={Math.max(2, String(Math.max(pages, 1)).length)}
          value={draft}
          className={ify("pagination-input", inputClass)}
          onFocus={(event) => event.currentTarget.select()}
          onChange={(event) => setDraft(pageDigits(event.currentTarget.value))}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              commit();
            } else if (event.key === "Escape") {
              setDraft(String(page + 1));
            } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
              event.preventDefault();
              go(pageStep(pageTarget(draft, pages) ?? page, pages, event.key === "ArrowUp" ? 1 : -1));
            }
          }}
          onBlur={commit}
        />
        {pageTotal ? pageTotal(pages) : <span>of {pages}</span>}
      </label>
      <button type="button" className={ify("pagination-button", buttonClass)} disabled={page + 1 >= pages} onClick={() => onPage(page + 1)}>
        {typeof next === "function" ? next() : next ?? "Next"}
      </button>
    </nav>
  );
}
