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

export default function DetailsModal({ doc, onClose, onSave }) {
  const openUrl = doc?.key ? `https://openlibrary.org${doc.key}` : null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-3xl rounded-2xl bg-white p-4 sm:p-6">
        <div className="flex items-start gap-4">
          <Cover src={coverUrl(doc)} alt={doc.title} className="h-40 w-32 rounded-xl object-cover" />
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold leading-tight">{doc.title}</h2>
            <div className="text-sm text-neutral-600">{(doc.author_name || []).join(", ")}</div>
            <div className="mt-1 text-xs text-neutral-500">
              {doc.first_publish_year ? `First publish: ${doc.first_publish_year}` : ""}
              {doc.edition_count ? ` • Editions: ${doc.edition_count}` : ""}
              {doc.language ? ` • Languages: ${doc.language.length}` : ""}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(doc.subject || []).slice(0, 12).map((s) => (
                <span key={s} className="rounded-full bg-neutral-100 px-2 py-1 text-xs">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          {openUrl && (
            <a
              href={openUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border px-4 py-2 text-sm hover:bg-neutral-100"
            >
              View on Open Library
            </a>
          )}
          <button className="rounded-xl bg-black px-4 py-2 text-sm text-white hover:opacity-90" onClick={onSave}>
            Add to Reading List
          </button>
          <button className="rounded-xl border px-4 py-2 text-sm hover:bg-neutral-100" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
