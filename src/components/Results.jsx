import { coverUrl } from "../utils/helpers";
import React from "react";

function Cover({ src, alt, className }) {
  if (!src) {
    return (
      <div className={`${className} grid place-items-center bg-neutral-100 text-neutral-400`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-10 w-10">
          <path d="M6 2a2 2 0 0 0-2 2v16.5A1.5 1.5 0 0 0 5.5 22H19a1 1 0 1 0 0-2H6.5a.5.5 0 0 1-.5-.5V4a1 1 0 0 1 1-1h10.5a1 1 0 1 0 0-2H6z" />
          <path d="M9 7h8a1 1 0 1 1 0 2H9a1 1 0 1 1 0-2zm0 4h8a1 1 0 1 1 0 2H9a1 1 0 1 1 0-2z" />
        </svg>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" />;
}

export default function Results({ docs, loading, view, onOpen, onSave }) {
  if (loading) {
    return (
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-2xl border bg-white p-4 animate-pulse">
            <div className="h-40 w-full rounded-xl bg-neutral-100" />
            <div className="mt-3 h-4 w-2/3 rounded bg-neutral-100" />
            <div className="mt-2 h-4 w-1/3 rounded bg-neutral-100" />
            <div className="mt-3 h-8 w-28 rounded-xl bg-neutral-100" />
          </div>
        ))}
      </div>
    );
  }

  if (!docs?.length) {
    return <div className="mt-6 text-sm text-neutral-500">No results yet. Try a broader search or different filters.</div>;
  }

  if (view === "list") {
    return (
      <div className="mt-6 divide-y rounded-2xl border bg-white">
        {docs.map((doc) => (
          <div key={doc.key} className="flex gap-4 p-4">
            <Cover src={coverUrl(doc)} alt={doc.title} className="h-28 w-20 rounded-lg" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-lg font-semibold">{doc.title}</div>
              <div className="text-sm text-neutral-600">{(doc.author_name || []).slice(0, 2).join(", ")}</div>
              <div className="mt-1 text-xs text-neutral-500">
                {doc.first_publish_year ? `First publish: ${doc.first_publish_year}` : ""}
                {doc.edition_count ? ` • Editions: ${doc.edition_count}` : ""}
                {doc.language ? ` • Languages: ${doc.language.length}` : ""}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(doc.subject || []).slice(0, 5).map((s) => (
                  <span key={s} className="rounded-full bg-neutral-100 px-2 py-1 text-xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button className="rounded-xl border px-3 py-2 text-sm hover:bg-neutral-100" onClick={() => onOpen(doc)}>
                Details
              </button>
              <button className="rounded-xl bg-black px-3 py-2 text-sm text-white hover:opacity-90" onClick={() => onSave(doc)}>
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // grid
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {docs.map((doc) => (
        <div key={doc.key} className="group rounded-2xl border bg-white p-4 transition hover:shadow-md">
          <Cover src={coverUrl(doc)} alt={doc.title} className="h-56 w-full rounded-xl object-cover" />
          <div className="mt-3 line-clamp-2 text-lg font-semibold leading-snug">{doc.title}</div>
          <div className="text-sm text-neutral-600">{(doc.author_name || []).slice(0, 2).join(", ")}</div>
          <div className="mt-1 text-xs text-neutral-500">
            {doc.first_publish_year ? `First: ${doc.first_publish_year}` : ""}{doc.edition_count ? ` • Ed.: ${doc.edition_count}` : ""}
          </div>
          <div className="mt-3 flex gap-2">
            <button className="flex-1 rounded-xl border px-3 py-2 text-sm hover:bg-neutral-100" onClick={() => onOpen(doc)}>
              Details
            </button>
            <button className="flex-1 rounded-xl bg-black px-3 py-2 text-sm text-white hover:opacity-90" onClick={() => onSave(doc)}>
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
