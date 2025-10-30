import { cn } from "../utils/helpers";
import React from "react";

export default function ResultsHeader({ total, page, totalPages, onPage }) {
  const canPrev = page > 1;
  const canNext = page < totalPages;
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
      <div className="text-sm text-neutral-600">
        {total ? (
          <span>
            Showing page <span className="font-semibold text-neutral-900">{page}</span> of {totalPages} •{" "}
            {total.toLocaleString()} results
          </span>
        ) : (
          <span>Start typing above to search books. Use Advanced Filters for precision.</span>
        )}
      </div>
      {total > 0 && (
        <div className="flex items-center gap-2">
          <button
            disabled={!canPrev}
            onClick={() => canPrev && onPage(page - 1)}
            className={cn(
              "rounded-xl border px-3 py-2 text-sm",
              canPrev ? "hover:bg-neutral-100" : "opacity-50 cursor-not-allowed"
            )}
          >
            ← Prev
          </button>
          <div className="min-w-16 text-center text-sm">
            {page} / {totalPages}
          </div>
          <button
            disabled={!canNext}
            onClick={() => canNext && onPage(page + 1)}
            className={cn(
              "rounded-xl border px-3 py-2 text-sm",
              canNext ? "hover:bg-neutral-100" : "opacity-50 cursor-not-allowed"
            )}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
