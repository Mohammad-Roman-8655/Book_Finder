// src/components/SearchBar.jsx
import React,{ useRef } from 'react';

export default function SearchBar({ value, onChange, onClear, onSubmit }) {
  const ref = useRef(null);

  return (
    <form
      className="group relative mt-2 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();     // trigger a fetch immediately
      }}
    >
      <input
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title (quick search)…"
        className="w-full rounded-2xl border bg-white px-4 py-3 outline-none ring-0 transition focus:border-black/70"
      />
      {value && (
        <button
          type="button"
          onClick={() => { onClear(); ref.current?.focus(); }}
          className="rounded-xl border px-3 py-2 text-sm hover:bg-neutral-100"
        >
          Clear
        </button>
      )}
      <button
        type="submit"
        className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90"
      >
        Search
      </button>
    </form>
  );
}
