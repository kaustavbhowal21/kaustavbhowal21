import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { academics } from "@/data/academics";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description: "Printable single-source resume for Kaustav Bhowal (B.Tech. CSE, IIT Guwahati).",
};

export default function ResumePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="no-print flex items-center justify-between gap-4">
        <p className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
          Generated from single source of truth · Privacy-scrubbed public edition
        </p>
        <PrintButton />
      </div>

      <section className="folio-card rounded-2xl p-6 sm:p-10 space-y-6">
        <header className="border-b pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4" style={{ borderColor: "var(--folio-border)" }}>
          <div>
            <h1 className="font-serif-display text-3xl sm:text-4xl">{profile.name}</h1>
            <p className="text-sm mt-1" style={{ color: "var(--folio-muted)" }}>
              {academics.program} · {academics.discipline} · {academics.institution} ({academics.duration})
            </p>
          </div>
          <div className="text-xs font-mono-code space-y-0.5 sm:text-right" style={{ color: "var(--folio-muted)" }}>
            <div>{profile.email}</div>
            <div>github.com/{profile.socials.github.handle}</div>
            <div>codeforces.com/profile/{profile.socials.codeforces.handle}</div>
            <div>linkedin.com/in/{profile.socials.linkedin.handle}</div>
          </div>
        </header>

        {/* Education */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-mono-code uppercase tracking-wider" style={{ color: "var(--folio-accent)" }}>
            Education
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b" style={{ borderColor: "var(--folio-border)", color: "var(--folio-muted)" }}>
                  <th className="py-2 pr-4">Degree / Certificate</th>
                  <th className="py-2 pr-4">Institute / Board</th>
                  <th className="py-2 pr-4">Score / CPI</th>
                  <th className="py-2">Year</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b" style={{ borderColor: "var(--folio-border)" }}>
                  <td className="py-2 pr-4 font-semibold">B.Tech. Major (CSE)</td>
                  <td className="py-2 pr-4">Indian Institute of Technology, Guwahati</td>
                  <td className="py-2 pr-4 font-mono-code font-semibold">{academics.currentCpi} (Current)</td>
                  <td className="py-2 font-mono-code">2025–Present</td>
                </tr>
                {academics.schooling.map((s) => (
                  <tr key={s.level} className="border-b" style={{ borderColor: "var(--folio-border)" }}>
                    <td className="py-2 pr-4 font-semibold">{s.level}</td>
                    <td className="py-2 pr-4">{s.board}</td>
                    <td className="py-2 pr-4 font-mono-code">{s.score}</td>
                    <td className="py-2 font-mono-code">{s.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono-code uppercase tracking-wider" style={{ color: "var(--folio-accent)" }}>
            Projects
          </h2>
          <div className="space-y-3.5">
            {profile.projects.map((p) => (
              <div key={p.slug} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold">
                    {p.title}{" "}
                    <span className="font-normal text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                      | {p.stack.join(", ")}
                    </span>
                  </div>
                  <div className="text-xs font-mono-code" style={{ color: "var(--folio-navy)" }}>
                    {p.badge ?? p.period}
                  </div>
                </div>
                <ul className="list-disc pl-5 text-xs space-y-0.5" style={{ color: "var(--folio-muted)" }}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-mono-code uppercase tracking-wider" style={{ color: "var(--folio-accent)" }}>
            Competitive Achievements
          </h2>
          <ul className="list-disc pl-5 text-xs space-y-1">
            {profile.achievements.map((a) => (
              <li key={a.title}>
                <strong>{a.title}:</strong> {a.detail}
              </li>
            ))}
          </ul>
        </section>

        {/* Leadership & Extra-Curriculars */}
        <section className="space-y-2">
          <h2 className="text-xs font-mono-code uppercase tracking-wider" style={{ color: "var(--folio-accent)" }}>
            Positions &amp; Extra-Curriculars
          </h2>
          <ul className="list-disc pl-5 text-xs space-y-1">
            <li>
              <strong>{profile.responsibilities[0].role}, {profile.responsibilities[0].org}</strong> ({profile.responsibilities[0].period}) — {profile.responsibilities[0].summary}
            </li>
            {profile.extracurriculars.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong> — {e.event} ({e.year})
              </li>
            ))}
          </ul>
        </section>
      </section>
    </div>
  );
}
