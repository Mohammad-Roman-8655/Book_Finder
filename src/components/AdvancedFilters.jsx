import { useState } from "react";
import { LANGS, SORTS } from "../utils/helpers";
import React from "react";

function LabeledInput({ label, value, onChange, placeholder }) {
  return (
    <div className="grid gap-1">
      <label className="text-xs font-medium text-neutral-600">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded-xl border bg-white px-3 py-2"
      />
    </div>
  );
}

export default function AdvancedFilters({ query, onChange }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="mt-4 rounded-2xl border bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="font-semibold">Advanced Filters</div>
        <button onClick={() => setOpen((v) => !v)} className="text-sm text-neutral-600 hover:underline">
          {open ? "Hide" : "Show"}
        </button>
      </div>
      {open && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <LabeledInput
            label="Author"
            value={query.author}
            onChange={(v) => onChange("author", v)}
            placeholder="e.g., Agatha Christie"
          />
          <LabeledInput
            label="Subject"
            value={query.subject}
            onChange={(v) => onChange("subject", v)}
            placeholder="e.g., mystery"
          />
          <LabeledInput
            label="ISBN"
            value={query.isbn}
            onChange={(v) => onChange("isbn", v)}
            placeholder="e.g., 9780143127741"
          />

          <div className="grid gap-1">
            <label className="text-xs font-medium text-neutral-600">Language</label>
            <select
              value={query.language}
              onChange={(e) => onChange("language", e.target.value)}
              className="rounded-xl border bg-white px-3 py-2"
            >
              <option value="">Any</option>
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1">
            <label className="text-xs font-medium text-neutral-600">Sort</label>
            <select
              value={query.sort}
              onChange={(e) => onChange("sort", e.target.value)}
              className="rounded-xl border bg-white px-3 py-2"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
