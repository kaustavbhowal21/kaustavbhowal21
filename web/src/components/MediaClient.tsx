"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Camera, MapPin, ChevronLeft, ChevronRight, X, Film } from "lucide-react";
import { photoAlbums, vlogs } from "@/data/media";

export function MediaClient() {
  const [selectedVlogIdx, setSelectedVlogIdx] = useState(0);
  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);

  const [lightboxState, setLightboxState] = useState<{ albumIdx: number; frameIdx: number } | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  const activeVlog = vlogs[selectedVlogIdx];
  const activeChapter = activeVlog.chapters[selectedChapterIdx] ?? activeVlog.chapters[0];

  const openLightbox = (albumIdx: number, frameIdx: number) => {
    setLightboxState({ albumIdx, frameIdx });
    lightboxRef.current?.showModal();
  };

  const stepLightbox = (dir: -1 | 1) => {
    if (!lightboxState) return;
    const frames = photoAlbums[lightboxState.albumIdx].frames;
    const nextIdx = (lightboxState.frameIdx + dir + frames.length) % frames.length;
    setLightboxState({ ...lightboxState, frameIdx: nextIdx });
  };

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;

    const onKey = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Fallback light-dismiss for browsers without dialog closedby
  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOutside = false;
    const onDown = (e: PointerEvent) => {
      downOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (downOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const currentAlbum = lightboxState ? photoAlbums[lightboxState.albumIdx] : null;
  const currentFrame = currentAlbum && lightboxState ? currentAlbum.frames[lightboxState.frameIdx] : null;

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-2">
        <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
          Media Deck · Vlogs &amp; Photo Essays
        </div>
        <h1 className="font-serif-display text-3xl sm:text-4xl">
          Stories in Motion, Campus Frames &amp; Contest Diaries
        </h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--folio-muted)" }}>
          Vlogs from Chennai, IIT Bombay, ICPC regionals, and IIT Guwahati campus—paired with photo albums ready for direct Cloudflare R2 or Mux embeds.
        </p>
      </header>

      {/* Vlog Cinema Theater */}
      <section className="cinema-surface rounded-2xl p-5 sm:p-7 space-y-5 shadow-lg" aria-labelledby="vlog-theater-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono-code" style={{ color: "#FF6B4A" }}>
            <Film className="w-4 h-4" aria-hidden="true" />
            <span>{activeVlog.number} · {activeVlog.location}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {vlogs.map((v, idx) => {
              const active = idx === selectedVlogIdx;
              return (
                <button
                  key={v.slug}
                  type="button"
                  onClick={() => {
                    setSelectedVlogIdx(idx);
                    setSelectedChapterIdx(0);
                  }}
                  className="px-3 py-1 rounded-lg text-xs font-mono-code border cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? "#FF6B4A" : "#2b2b33",
                    backgroundColor: active ? "rgba(255, 107, 74, 0.16)" : "#18181b",
                    color: active ? "#FF6B4A" : "#a19e95",
                  }}
                >
                  {v.number}
                </button>
              );
            })}
          </div>
        </div>

        <h2 id="vlog-theater-heading" className="font-serif-display text-2xl sm:text-3xl text-[#efece6]">
          {activeVlog.title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Player Stage */}
          <div
            className="lg:col-span-8 rounded-xl border p-6 flex flex-col justify-between min-h-64"
            style={{ background: activeVlog.posterGradient, borderColor: "#2b2b33" }}
          >
            <div className="flex items-center justify-between text-xs font-mono-code text-white/80">
              <span>Chapter: {activeChapter.time}</span>
              <span>Duration: {activeVlog.duration}</span>
            </div>

            <div className="py-8 text-center space-y-3">
              {activeVlog.videoUrl ? (
                <video controls className="w-full rounded-lg" src={activeVlog.videoUrl} />
              ) : (
                <>
                  <div
                    className="w-14 h-14 mx-auto rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: "#FF6B4A", color: "#FFFFFF" }}
                  >
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </div>
                  <div className="text-lg font-semibold text-white">{activeChapter.title}</div>
                  <p className="text-xs sm:text-sm text-white/85 max-w-lg mx-auto leading-relaxed">
                    {activeChapter.note}
                  </p>
                  <div className="text-xs font-mono-code text-white/70 pt-1">
                    Ready for Cloudflare R2 MP4/HLS or Mux Playback ID in src/data/media.ts
                  </div>
                </>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="w-full h-1.5 rounded-full overflow-hidden bg-white/20">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${((selectedChapterIdx + 1) / activeVlog.chapters.length) * 100}%`,
                    backgroundColor: "#FF6B4A",
                  }}
                />
              </div>
              <div className="flex justify-between text-xs font-mono-code text-white/75">
                <span>{activeVlog.date}</span>
                <span>{activeVlog.tags.join(" · ")}</span>
              </div>
            </div>
          </div>

          {/* Clickable Chapters & Summary */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs leading-relaxed text-[#a19e95]">{activeVlog.summary}</p>
            <div className="text-xs font-mono-code uppercase text-[#a19e95] pt-1">Chapters</div>
            <div className="space-y-2">
              {activeVlog.chapters.map((ch, idx) => {
                const active = idx === selectedChapterIdx;
                return (
                  <button
                    key={ch.time}
                    type="button"
                    onClick={() => setSelectedChapterIdx(idx)}
                    className="w-full text-left p-3 rounded-xl border text-xs cursor-pointer transition-colors"
                    style={{
                      borderColor: active ? "#FF6B4A" : "#2b2b33",
                      backgroundColor: active ? "rgba(255, 107, 74, 0.14)" : "#18181b",
                      color: "#efece6",
                    }}
                  >
                    <div className="font-mono-code" style={{ color: "#FF6B4A" }}>
                      {ch.time}
                    </div>
                    <div className="font-semibold mt-0.5">{ch.title}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Essays & Galleries */}
      <section className="space-y-6" aria-labelledby="photos-heading">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="photos-heading" className="font-serif-display text-2xl sm:text-3xl">
              Photo Essays &amp; Campus Albums
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--folio-muted)" }}>
              Click any frame to open the keyboard-navigable Lightbox (`←` / `→` / `Esc`).
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {photoAlbums.map((album, albumIdx) => (
            <article key={album.slug} className="folio-card rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                    <span className="inline-flex items-center gap-1" style={{ color: "var(--folio-accent)" }}>
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {album.location}
                    </span>
                    <span>{album.date}</span>
                    <span className="inline-flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                      {album.camera}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-2xl">{album.title}</h3>
                </div>
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-mono-code"
                  style={{ backgroundColor: "var(--folio-navy-soft)", color: "var(--folio-navy)" }}
                >
                  {album.category}
                </span>
              </div>

              <p className="text-sm leading-relaxed max-w-3xl" style={{ color: "var(--folio-muted)" }}>
                {album.story}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {album.frames.map((frame, frameIdx) => (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => openLightbox(albumIdx, frameIdx)}
                    className={`group text-left rounded-xl border overflow-hidden cursor-pointer transition-transform hover:-translate-y-0.5 ${
                      frame.aspect === "wide" ? "sm:col-span-2" : ""
                    }`}
                    style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                  >
                    <div
                      className="h-44 sm:h-52 p-4 flex flex-col justify-between text-white"
                      style={{ background: frame.palette }}
                    >
                      <span className="self-start px-2.5 py-0.5 rounded bg-black/35 text-xs font-mono-code">
                        {frame.note}
                      </span>
                      <span className="text-xs font-mono-code opacity-85 group-hover:opacity-100">
                        Click to enlarge &rarr;
                      </span>
                    </div>
                    <div className="p-3.5 text-xs leading-relaxed" style={{ color: "var(--folio-text)" }}>
                      {frame.caption}
                    </div>
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Accessible Native Lightbox Dialog */}
      <dialog
        ref={lightboxRef}
        aria-labelledby="lightbox-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="rounded-2xl border p-0 shadow-2xl w-[calc(100%-2rem)] max-w-3xl m-auto"
        style={{
          backgroundColor: "var(--folio-surface)",
          color: "var(--folio-text)",
          borderColor: "var(--folio-border)",
        }}
      >
        {currentAlbum && currentFrame && (
          <div>
            <div
              className="px-5 py-3.5 border-b flex items-center justify-between gap-3"
              style={{ borderColor: "var(--folio-border)" }}
            >
              <div>
                <h2 id="lightbox-title" className="text-sm font-semibold">
                  {currentAlbum.title}
                </h2>
                <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                  {currentFrame.note} · {currentAlbum.location}
                </div>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close photo lightbox"
                  className="p-1.5 rounded-lg border cursor-pointer"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="p-5 space-y-4">
              <div
                className="h-72 sm:h-96 rounded-xl flex items-end p-6 text-white"
                style={{ background: currentFrame.palette }}
              >
                <div className="bg-black/45 backdrop-blur-sm px-4 py-2.5 rounded-lg text-sm">
                  {currentFrame.caption}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <span className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                  Frame {(lightboxState?.frameIdx ?? 0) + 1} / {currentAlbum.frames.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
