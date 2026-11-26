"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer"
      style={{ backgroundColor: "var(--folio-accent)", color: "#FFFFFF" }}
    >
      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
