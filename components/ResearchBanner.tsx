"use client";

import { useState } from "react";
import { X, Flask } from "@phosphor-icons/react";

export default function ResearchBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#111111] text-white text-xs py-2.5 px-4 flex items-center justify-between relative z-50">
      <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
        <Flask size={14} weight="fill" className="text-[#C5050C] shrink-0" />
        <span className="text-center flex-1 text-[#CCCCCC]">
          <strong className="text-white">For Research Use Only.</strong> All products are intended
          strictly for in-vitro scientific research. Not for human consumption, therapeutic use, or
          self-administration.
        </span>
        <button
          onClick={() => setDismissed(true)}
          className="shrink-0 text-[#888888] hover:text-white transition-colors ml-2"
          aria-label="Dismiss"
        >
          <X size={14} weight="bold" />
        </button>
      </div>
    </div>
  );
}
