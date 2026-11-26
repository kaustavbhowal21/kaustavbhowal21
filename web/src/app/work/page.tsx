import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { AlnsRouteVisualizer, FpgaPipelineLab } from "@/components/InteractiveLabs";

export const metadata: Metadata = {
  title: "Work & Labs",
  description: "FPGA RISC-V hardware design, C++ ALNS routing optimization, Quant & ML projects by Kaustav Bhowal.",
};

export default function WorkPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
          Engineering Portfolio &amp; Interactive Labs
        </div>
        <h1 className="font-serif-display text-3xl sm:text-4xl">
          Hardware Pipelines, Optimization Solvers &amp; ML Systems
        </h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--folio-muted)" }}>
          Selected technical projects spanning Verilog/RISC-V architecture, C++ combinatorial routing, game-theoretic AI, and classical ML.
        </p>
      </header>

      {/* Interactive Simulators */}
      <FpgaPipelineLab />
      <AlnsRouteVisualizer />

      {/* Full Case Study Cards */}
      <section className="space-y-5" aria-labelledby="projects-list-heading">
        <h2 id="projects-list-heading" className="font-serif-display text-2xl sm:text-3xl">
          Project Case Studies
        </h2>
        <div className="space-y-5">
          {profile.projects.map((proj) => (
            <article
              key={proj.slug}
              id={proj.slug}
              className="folio-card rounded-2xl p-6 sm:p-7 space-y-4 scroll-mt-24"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code">
                    <span style={{ color: "var(--folio-accent)" }}>{proj.category}</span>
                    <span style={{ color: "var(--folio-muted)" }}>· {proj.period}</span>
                    {proj.badge && (
                      <span
                        className="px-2 py-0.5 rounded"
                        style={{ backgroundColor: "var(--folio-navy-soft)", color: "var(--folio-navy)" }}
                      >
                        {proj.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif-display text-2xl">{proj.title}</h3>
                </div>

                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium hover:border-[var(--folio-accent)]"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                {proj.summary}
              </p>

              <ul className="space-y-1.5 text-sm list-disc pl-5">
                {proj.highlights.map((hl) => (
                  <li key={hl} className="leading-relaxed">
                    {hl}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t" style={{ borderColor: "var(--folio-border)" }}>
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono-code"
                      style={{ backgroundColor: "var(--folio-surface-alt)", border: "1px solid var(--folio-border)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 text-xs font-mono-code">
                  {proj.metrics.map((m) => (
                    <div key={m.label}>
                      <span style={{ color: "var(--folio-muted)" }}>{m.label}: </span>
                      <span className="font-semibold" style={{ color: "var(--folio-emerald)" }}>{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="folio-card rounded-2xl p-6 sm:p-7 space-y-5" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="font-serif-display text-2xl">
          Technical Stack &amp; Tooling
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profile.skills.map((grp) => (
            <div
              key={grp.group}
              className="p-4 rounded-xl border space-y-2.5"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              <h3 className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
                {grp.group}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {grp.items.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded text-xs"
                    style={{ backgroundColor: "var(--folio-surface)", border: "1px solid var(--folio-border)" }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
