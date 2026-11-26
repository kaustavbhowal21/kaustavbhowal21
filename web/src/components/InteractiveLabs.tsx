"use client";

import React, { useMemo, useState } from "react";
import { Cpu, RotateCcw, Play, Zap } from "lucide-react";

const PIPELINE_STAGES = [
  {
    id: "IF",
    label: "Instruction Fetch",
    baseline: "Fetches scalar RV32IM loop instructions from BRAM sequentially.",
    custom: "Streams packed firmware + Custom-0 SIMD physics opcodes.",
  },
  {
    id: "ID",
    label: "Decode",
    baseline: "Decodes branch-heavy scalar collision and fixed-point calls.",
    custom: "Recognizes 0x0B Custom-0 opcode for Q8/Q16 & parallel AABB.",
  },
  {
    id: "EX",
    label: "Execute",
    baseline: "4-axis sequential bounding checks + software trig loops.",
    custom: "Single-cycle parallel AABB + 64-angle hardware barrel unit.",
  },
  {
    id: "MEM",
    label: "Memory",
    baseline: "CPU stalls writing damaged wall tiles to frame memory.",
    custom: "Autonomous destructible-wall writeback frees CPU pipeline.",
  },
  {
    id: "WB",
    label: "Writeback & Telemetry",
    baseline: "Blocking UART polling prints telemetry byte by byte.",
    custom: "128-byte non-blocking UART telemetry FIFO drains asynchronously.",
  },
];

export function FpgaPipelineLab() {
  const [mode, setMode] = useState<"baseline" | "custom">("custom");
  const [activeStage, setActiveStage] = useState(2);

  const isCustom = mode === "custom";
  const stage = PIPELINE_STAGES[activeStage];

  return (
    <section
      className="folio-card rounded-2xl p-6 space-y-5"
      aria-labelledby="fpga-lab-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
            <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Interactive Hardware Explorer · Artix-7 FPGA</span>
          </div>
          <h2 id="fpga-lab-heading" className="font-serif-display text-2xl mt-1">
            5-Stage RV32IM Pipeline &amp; Custom-0 Accelerators
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("baseline")}
            className="px-3 py-1.5 rounded-lg border text-xs font-mono-code cursor-pointer"
            style={{
              borderColor: !isCustom ? "var(--folio-accent)" : "var(--folio-border)",
              backgroundColor: !isCustom ? "var(--folio-accent-soft)" : "var(--folio-surface-alt)",
              color: !isCustom ? "var(--folio-accent)" : "var(--folio-text)",
            }}
          >
            Baseline Scalar RV32IM
          </button>
          <button
            type="button"
            onClick={() => setMode("custom")}
            className="px-3 py-1.5 rounded-lg border text-xs font-mono-code cursor-pointer"
            style={{
              borderColor: isCustom ? "var(--folio-accent)" : "var(--folio-border)",
              backgroundColor: isCustom ? "var(--folio-accent-soft)" : "var(--folio-surface-alt)",
              color: isCustom ? "var(--folio-accent)" : "var(--folio-text)",
            }}
          >
            Custom-0 SIMD + Accelerators
          </button>
        </div>
      </div>

      {/* Stage selector */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {PIPELINE_STAGES.map((s, idx) => {
          const active = idx === activeStage;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStage(idx)}
              className="p-3 rounded-xl border text-left cursor-pointer transition-colors"
              style={{
                borderColor: active ? "var(--folio-accent)" : "var(--folio-border)",
                backgroundColor: active ? "var(--folio-accent-soft)" : "var(--folio-surface-alt)",
              }}
            >
              <div className="text-xs font-mono-code font-semibold" style={{ color: active ? "var(--folio-accent)" : "var(--folio-navy)" }}>
                {s.id}
              </div>
              <div className="text-xs font-medium mt-0.5 truncate">{s.label}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div
          className="md:col-span-8 p-4 rounded-xl border space-y-1.5"
          style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
        >
          <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
            Stage {stage.id} ({stage.label}) · {isCustom ? "Accelerated Hardware Path" : "Pure Software Loop"}
          </div>
          <p className="text-sm leading-relaxed">{isCustom ? stage.custom : stage.baseline}</p>
        </div>

        <div
          className="md:col-span-4 p-4 rounded-xl border space-y-2"
          style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
        >
          <div className="flex items-center justify-between text-xs font-mono-code">
            <span style={{ color: "var(--folio-muted)" }}>CPU Cycle Load</span>
            <span className="font-semibold" style={{ color: isCustom ? "var(--folio-emerald)" : "var(--folio-accent)" }}>
              {isCustom ? "< 30% (-70%+ saved)" : "100% Baseline"}
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--folio-border)" }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: isCustom ? "28%" : "100%",
                backgroundColor: isCustom ? "var(--folio-emerald)" : "var(--folio-accent)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface StopNode {
  id: number;
  x: number;
  y: number;
  kind: "depot" | "pickup" | "delivery";
}

const STOPS: StopNode[] = [
  { id: 0, x: 150, y: 110, kind: "depot" },
  { id: 1, x: 55, y: 45, kind: "pickup" },
  { id: 2, x: 110, y: 35, kind: "delivery" },
  { id: 3, x: 245, y: 42, kind: "pickup" },
  { id: 4, x: 265, y: 145, kind: "delivery" },
  { id: 5, x: 205, y: 185, kind: "pickup" },
  { id: 6, x: 85, y: 175, kind: "delivery" },
  { id: 7, x: 40, y: 120, kind: "pickup" },
  { id: 8, x: 155, y: 192, kind: "delivery" },
];

const ITERATION_STATES = [
  {
    label: "Initial Greedy Insertion",
    cost: 418.4,
    routes: [
      [0, 1, 4, 2, 0],
      [0, 3, 6, 5, 0],
      [0, 7, 8, 0],
    ],
  },
  {
    label: "ALNS Shaw Destroy + Regret-2 Repair",
    cost: 342.9,
    routes: [
      [0, 1, 2, 3, 4, 0],
      [0, 7, 6, 5, 8, 0],
    ],
  },
  {
    label: "Converged Heterogeneous Fleet Optimum",
    cost: 294.2,
    routes: [
      [0, 1, 2, 7, 6, 0],
      [0, 3, 4, 5, 8, 0],
    ],
  },
];

export function AlnsRouteVisualizer() {
  const [step, setStep] = useState(0);
  const current = ITERATION_STATES[step];

  const routeColors = ["var(--folio-accent)", "var(--folio-navy)", "var(--folio-emerald)"];

  const paths = useMemo(() => {
    return current.routes.map((seq) =>
      seq
        .map((nodeId, idx) => {
          const n = STOPS[nodeId];
          return `${idx === 0 ? "M" : "L"} ${n.x} ${n.y}`;
        })
        .join(" ")
    );
  }, [current]);

  return (
    <section
      className="folio-card rounded-2xl p-6 space-y-5"
      aria-labelledby="alns-lab-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-code uppercase" style={{ color: "var(--folio-navy)" }}>
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Interactive Routing Demo · Kriti 2026 (CVRP-PDTW)</span>
          </div>
          <h2 id="alns-lab-heading" className="font-serif-display text-2xl mt-1">
            ALNS Destroy &amp; Regret-k Repair Simulator
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => (s + 1) % ITERATION_STATES.length)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
            style={{ backgroundColor: "var(--folio-accent)", color: "#FFFFFF" }}
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{step === ITERATION_STATES.length - 1 ? "Next Cycle" : "Run Regret-k Step"}</span>
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            aria-label="Reset ALNS simulation"
            className="p-1.5 rounded-lg border cursor-pointer"
            style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div
          className="md:col-span-7 rounded-xl border p-4"
          style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
        >
          <svg viewBox="0 0 300 220" className="w-full h-56" role="img" aria-label="ALNS vehicle routing graph">
            {paths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke={routeColors[idx % routeColors.length]}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={step === 0 ? "5 4" : "none"}
              />
            ))}
            {STOPS.map((stop) => (
              <g key={stop.id}>
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={stop.kind === "depot" ? 8 : 5.5}
                  fill={
                    stop.kind === "depot"
                      ? "var(--folio-text)"
                      : stop.kind === "pickup"
                      ? "var(--folio-accent)"
                      : "var(--folio-navy)"
                  }
                  stroke="var(--folio-surface)"
                  strokeWidth="2"
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3 text-xs">
          <div
            className="p-4 rounded-xl border space-y-1.5"
            style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
          >
            <div className="font-mono-code" style={{ color: "var(--folio-muted)" }}>
              Iteration State ({step + 1}/{ITERATION_STATES.length})
            </div>
            <div className="text-sm font-semibold">{current.label}</div>
            <div className="text-2xl font-mono-code font-semibold pt-1" style={{ color: "var(--folio-emerald)" }}>
              Obj: {current.cost.toFixed(1)}
            </div>
            <div style={{ color: "var(--folio-muted)" }}>
              Active Vehicles: {current.routes.length} heterogeneous units
            </div>
          </div>

          <div className="flex flex-wrap gap-3 px-1" style={{ color: "var(--folio-muted)" }}>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--folio-text)" }} /> Depot
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--folio-accent)" }} /> Pickup
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--folio-navy)" }} /> Drop-off
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
