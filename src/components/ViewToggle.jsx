import { cn } from "../utils/helpers";
import React from "react";

export default function ViewToggle({ view, onChange }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border bg-white p-1">
      <button
        onClick={() => onChange("grid")}
        className={cn("rounded-xl px-3 py-2 text-sm", view === "grid" ? "bg-black text-white" : "hover:bg-neutral-100")}
      >
        Grid
      </button>
      <button
        onClick={() => onChange("list")}
        className={cn("rounded-xl px-3 py-2 text-sm", view === "list" ? "bg-black text-white" : "hover:bg-neutral-100")}
      >
        List
      </button>
    </div>
  );
}
