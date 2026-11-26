"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Compass, ArrowRight } from "lucide-react";
import { atlasLocations } from "@/data/media";

export function AtlasClient() {
  const [activeId, setActiveId] = useState("guwahati");
  const active = atlasLocations.find((loc) => loc.id === activeId) ?? atlasLocations[0];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase" style={{ color: "var(--folio-emerald)" }}>
          <Compass className="w-4 h-4" aria-hidden="true" />
          <span>Contest &amp; Campus Journey Atlas</span>
        </div>
        <h1 className="font-serif-display text-3xl sm:text-4xl">
          Across India: From Kolkata RMO to IIT Guwahati, Kanpur, Mumbai &amp; Chennai
        </h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--folio-muted)" }}>
          Interactive journey map tracing academic milestones, national contest finals, and travel vlogs across India.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Stylized Interactive Coordinate Map */}
        <section
          className="lg:col-span-7 folio-card rounded-2xl p-6 relative overflow-hidden min-h-96 flex flex-col justify-between"
          aria-label="Interactive travel map pins"
          style={{
            backgroundImage:
              "radial-gradient(var(--folio-border) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="flex items-center justify-between text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
            <span>India Contest &amp; Campus Route Grid</span>
            <span>6 Locations</span>
          </div>

          <div className="relative w-full h-80 my-4">
            {/* Connecting SVG routes */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
              <path
                d="M 69 51 Q 76 44, 83 37 M 83 37 Q 68 35, 52 38 M 83 37 Q 55 46, 28 60 M 83 37 Q 68 62, 53 78 M 53 78 Q 47 83, 40 86"
                fill="none"
                stroke="var(--folio-navy)"
                strokeWidth="0.6"
                strokeDasharray="1.5 1.5"
                opacity="0.65"
              />
            </svg>

            {atlasLocations.map((loc) => {
              const selected = loc.id === active.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveId(loc.id)}
                  style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-2"
                >
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium shadow-sm transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: selected ? "var(--folio-accent)" : "var(--folio-surface)",
                      borderColor: selected ? "var(--folio-accent)" : "var(--folio-border)",
                      color: selected ? "#FFFFFF" : "var(--folio-text)",
                    }}
                  >
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    <span>{loc.city}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
            Click any pin to inspect milestones, photo albums, or contest stories.
          </div>
        </section>

        {/* Active Location Details */}
        <aside className="lg:col-span-5 folio-card rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span style={{ color: "var(--folio-accent)" }}>{active.city}</span>
              <span style={{ color: "var(--folio-muted)" }}>{active.period}</span>
            </div>

            <h2 className="font-serif-display text-2xl sm:text-3xl">{active.title}</h2>

            <ul className="space-y-2.5 text-sm">
              {active.highlights.map((h) => (
                <li
                  key={h}
                  className="p-3 rounded-xl border"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {atlasLocations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveId(loc.id)}
                  className="px-2.5 py-1 rounded-lg border text-xs font-mono-code cursor-pointer"
                  style={{
                    borderColor: loc.id === active.id ? "var(--folio-accent)" : "var(--folio-border)",
                    backgroundColor: loc.id === active.id ? "var(--folio-accent-soft)" : "var(--folio-surface-alt)",
                    color: loc.id === active.id ? "var(--folio-accent)" : "var(--folio-muted)",
                  }}
                >
                  {loc.city}
                </button>
              ))}
            </div>

            <Link
              href={active.relatedLink}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5"
              style={{ backgroundColor: "var(--folio-accent)", color: "#FFFFFF" }}
            >
              <span>Explore Connected Section</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
