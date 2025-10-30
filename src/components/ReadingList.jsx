import { minimalItem } from "../utils/helpers";
import React from "react";

function Cover({ src, alt, className }) {
  if (!src) {
    return (
      <div className={`${className} grid place-items-center bg-neutral-100 text-neutral-400`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
          <path d="M6 2a2 2 0 0 0-2 2v16.5A1.5 1.5 0 0 0 5.5 22H19a1 1 0 1 0 0-2H6.5a.5.5 0 0 1-.5-.5V4a1 1 0 0 1 1-1h10.5a1 1 0 1 0 0-2H6z" />
          <path d="M9 7h8a1 1 0 1 1 0 2H9a1 1 0 1 1 0-2zm0 4h8a1 1 0 1 1 0 2H9a1 1 0 1 1 0-2z" />
        </svg>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" />;
}

export default function ReadingList({ items, onOpen, onRemove }) {
  return (
    <div className="rounded-2xl border bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Reading List</h3>
        {items.length > 0 && <span className="text-xs text-neutral-500">{items.length}</span>}
      </div>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-neutral-600">Save books you like to keep them handy.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {items.map((b) => (
            <li key={b.key} className="flex gap-3">
              <Cover src={b.cover} alt={b.title} className="h-16 w-12 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{b.title}</div>
                <div className="truncate text-xs text-neutral-600">{b.authors.slice(0, 2).join(", ")}</div>
                <div className="text-[10px] text-neutral-500">{b.first_publish_year || ""}</div>
                <div className="mt-1 flex gap-2">
                  <button
                    className="rounded-lg border px-2 py-1 text-xs hover:bg-neutral-100"
                    onClick={() => onOpen(minimalItem(b))}
                  >
                    Open
                  </button>
                  <button
                    className="rounded-lg border px-2 py-1 text-xs hover:bg-neutral-100"
                    onClick={() => onRemove(b.key)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
