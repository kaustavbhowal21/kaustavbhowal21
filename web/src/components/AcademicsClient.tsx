"use client";

import React, { useMemo, useState } from "react";
import { GraduationCap, Award, BookMarked } from "lucide-react";
import { academics, type CourseRecord } from "@/data/academics";
import { profile } from "@/data/profile";

export function AcademicsClient() {
  const [semFilter, setSemFilter] = useState<"All" | "Sem I" | "Sem II">("All");
  const [catFilter, setCatFilter] = useState<"All" | CourseRecord["category"]>("All");
  const [selectedCode, setSelectedCode] = useState("CS1216H");

  const filteredCourses = useMemo(() => {
    return academics.courses.filter((c) => {
      if (semFilter !== "All" && c.semester !== semFilter) return false;
      if (catFilter !== "All" && c.category !== catFilter) return false;
      return true;
    });
  }, [semFilter, catFilter]);

  const activeCourse =
    academics.courses.find((c) => c.code === selectedCode) ?? filteredCourses[0] ?? academics.courses[0];

  return (
    <div className="space-y-10">
      {/* Header + Degree Overview */}
      <section className="folio-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Ongoing Undergraduate Degree</span>
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl">
              {academics.institution}
            </h1>
            <p className="text-sm sm:text-base" style={{ color: "var(--folio-muted)" }}>
              {academics.program} in <strong style={{ color: "var(--folio-text)" }}>{academics.discipline}</strong> · Admitted {academics.admissionDate} · {academics.duration}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {academics.semesters.map((s) => (
              <div
                key={s.id}
                className="px-4 py-3 rounded-xl border text-center min-w-28"
                style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
              >
                <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                  {s.id} SPI
                </div>
                <div className="text-xl font-mono-code font-semibold mt-0.5">{s.spi}</div>
              </div>
            ))}
            <div
              className="px-4 py-3 rounded-xl border text-center min-w-28"
              style={{ borderColor: "var(--folio-accent)", backgroundColor: "var(--folio-accent-soft)" }}
            >
              <div className="text-xs font-mono-code" style={{ color: "var(--folio-accent)" }}>
                Current CPI
              </div>
              <div className="text-xl font-mono-code font-semibold mt-0.5" style={{ color: "var(--folio-accent)" }}>
                {academics.currentCpi}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Coursework Matrix */}
      <section className="space-y-4" aria-labelledby="course-matrix-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="course-matrix-heading" className="font-serif-display text-2xl sm:text-3xl">
              Interactive Transcript &amp; Course Reflections
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--folio-muted)" }}>
              Select any course to read takeaways and see how theory maps directly into projects.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "Sem I", "Sem II"] as const).map((sem) => (
              <button
                key={sem}
                type="button"
                onClick={() => setSemFilter(sem)}
                className="px-3 py-1.5 rounded-lg border text-xs font-mono-code cursor-pointer"
                style={{
                  borderColor: semFilter === sem ? "var(--folio-accent)" : "var(--folio-border)",
                  backgroundColor: semFilter === sem ? "var(--folio-accent-soft)" : "var(--folio-surface)",
                  color: semFilter === sem ? "var(--folio-accent)" : "var(--folio-text)",
                }}
              >
                {sem}
              </button>
            ))}
            {(["All", "CS", "Math", "EE / Physics"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
                style={{
                  borderColor: catFilter === cat ? "var(--folio-navy)" : "var(--folio-border)",
                  backgroundColor: catFilter === cat ? "var(--folio-navy-soft)" : "var(--folio-surface)",
                  color: catFilter === cat ? "var(--folio-navy)" : "var(--folio-text)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredCourses.map((course) => {
              const active = course.code === activeCourse.code;
              return (
                <button
                  key={course.code}
                  type="button"
                  onClick={() => setSelectedCode(course.code)}
                  className="text-left p-4 rounded-xl border cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? "var(--folio-accent)" : "var(--folio-border)",
                    backgroundColor: active ? "var(--folio-accent-soft)" : "var(--folio-surface)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono-code font-semibold" style={{ color: "var(--folio-navy)" }}>
                      {course.code} · {course.semester}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-xs font-mono-code font-semibold"
                      style={{
                        backgroundColor: course.grade === "AS" ? "var(--folio-accent)" : "var(--folio-surface-alt)",
                        color: course.grade === "AS" ? "#FFFFFF" : "var(--folio-text)",
                      }}
                    >
                      {course.grade}
                    </span>
                  </div>
                  <div className="text-sm font-semibold mt-1">{course.name}</div>
                  <div className="text-xs font-mono-code mt-1" style={{ color: "var(--folio-muted)" }}>
                    {course.credits} Credits · {course.category}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Course Detail Drawer Card */}
          <aside className="lg:col-span-4 folio-card rounded-2xl p-6 space-y-4 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-xs font-mono-code" style={{ color: "var(--folio-accent)" }}>
              <BookMarked className="w-4 h-4" aria-hidden="true" />
              <span>Selected Course Notes</span>
            </div>
            <div>
              <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                {activeCourse.code} · {activeCourse.semester} · {activeCourse.credits} Credits
              </div>
              <h3 className="font-serif-display text-2xl mt-1">{activeCourse.name}</h3>
            </div>
            <div
              className="inline-block px-3 py-1 rounded-lg text-xs font-mono-code font-semibold"
              style={{ backgroundColor: "var(--folio-navy-soft)", color: "var(--folio-navy)" }}
            >
              Grade Achieved: {activeCourse.grade}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--folio-muted)" }}>
              {activeCourse.reflection}
            </p>
            {activeCourse.connectedProject && (
              <div
                className="p-3.5 rounded-xl border text-xs space-y-1"
                style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
              >
                <div className="font-mono-code uppercase" style={{ color: "var(--folio-emerald)" }}>
                  Applied In
                </div>
                <div className="font-semibold text-sm">{activeCourse.connectedProject}</div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Competitive Honors & Schooling */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 folio-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5" style={{ color: "var(--folio-accent)" }} aria-hidden="true" />
            <h2 className="font-serif-display text-2xl">Competitive &amp; Olympiad Distinctions</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profile.achievements.map((ach) => (
              <div
                key={ach.title}
                className="p-4 rounded-xl border space-y-1.5"
                style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
              >
                <div className="flex items-center justify-between text-xs font-mono-code">
                  <span style={{ color: "var(--folio-accent)" }}>{ach.tier}</span>
                  <span style={{ color: "var(--folio-muted)" }}>{ach.year}</span>
                </div>
                <div className="text-sm font-semibold">{ach.title}</div>
                <p className="text-xs leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                  {ach.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="folio-card rounded-2xl p-6 space-y-4">
            <h2 className="font-serif-display text-xl">Schooling Record</h2>
            <div className="space-y-3">
              {academics.schooling.map((sc) => (
                <div
                  key={sc.level}
                  className="p-3.5 rounded-xl border space-y-1"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span style={{ color: "var(--folio-navy)" }}>{sc.year}</span>
                    <span className="font-semibold" style={{ color: "var(--folio-emerald)" }}>{sc.score}</span>
                  </div>
                  <div className="text-sm font-semibold">{sc.level}</div>
                  <div className="text-xs" style={{ color: "var(--folio-muted)" }}>{sc.board}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="folio-card rounded-2xl p-6 space-y-3">
            <h2 className="font-serif-display text-xl">Campus Life &amp; PORs</h2>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl border" style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}>
                <div className="font-semibold text-sm">{profile.responsibilities[0].role}</div>
                <div style={{ color: "var(--folio-muted)" }}>{profile.responsibilities[0].org} · {profile.responsibilities[0].period}</div>
              </div>
              {profile.extracurriculars.map((ex) =>
                "url" in ex && ex.url ? (
                  <a
                    key={ex.title}
                    href={ex.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 rounded-xl border transition-colors hover:border-[var(--folio-accent)]"
                    style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                  >
                    <div className="font-semibold text-sm">{ex.title} &rarr;</div>
                    <div style={{ color: "var(--folio-muted)" }}>{ex.event} · {ex.year}</div>
                  </a>
                ) : (
                  <div key={ex.title} className="p-3 rounded-xl border" style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}>
                    <div className="font-semibold text-sm">{ex.title}</div>
                    <div style={{ color: "var(--folio-muted)" }}>{ex.event} · {ex.year}</div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
