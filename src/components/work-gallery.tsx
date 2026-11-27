"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { WORK_PROJECTS } from "@/data/work";

export function WorkGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const samples = WORK_PROJECTS.flatMap((project) =>
    project.samples.map((sample) => ({ ...sample, projectTitle: project.title }))
  );

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (delta: number) => setIndex((i) => (i + delta + samples.length) % samples.length);

  const current = samples[index];

  return (
    <>
      <div className="space-y-12">
        {WORK_PROJECTS.map((project) => (
          <section key={project.title} aria-labelledby={`work-${project.title.replaceAll(" ", "-").toLowerCase()}`}>
            <header className="mb-5">
              <h3
                id={`work-${project.title.replaceAll(" ", "-").toLowerCase()}`}
                className="font-serif text-2xl font-medium"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
            </header>
            <ul className="grid gap-6 md:grid-cols-2">
              {project.samples.map((item) => {
                const sampleIndex = samples.findIndex((sample) => sample.src === item.src);
                return (
                  <li key={item.src}>
                    <button
                      type="button"
                      onClick={() => open(sampleIndex)}
                      aria-label={`Open ${item.caption} in a larger view`}
                      className="group block w-full overflow-hidden rounded-2xl border border-border bg-card text-left transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={item.src}
                          alt={item.caption}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="px-5 py-4 text-sm font-medium">{item.caption}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Design work viewer"
        onClick={(e) => {
          // Clicking the dimmed backdrop (the dialog element itself) closes the viewer.
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(94vw,1200px)] max-w-none rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-in open:fade-in open:zoom-in-95"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
          <p className="text-sm font-medium">
            {index + 1} / {samples.length} · {current.projectTitle} — {current.caption}
          </p>
          <button
            type="button"
            onClick={close}
            aria-label="Close viewer"
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="relative h-[min(84vh,900px)] bg-muted/40">
          <Image
            key={current.src}
            src={current.src}
            alt={current.caption}
            fill
            sizes="(min-width: 1200px) 1200px, 94vw"
            className="object-contain p-2"
          />
          {samples.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous sample"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/90 shadow hover:bg-background"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next sample"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/90 shadow hover:bg-background"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
