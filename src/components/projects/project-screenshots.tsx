import Image from "next/image";
import { PROJECT_SCREENSHOTS } from "@/data/project-screenshots";

// Grid of every software project screenshot, so visitors can see the full set of projects.
export function ProjectScreenshots() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {PROJECT_SCREENSHOTS.map((shot) => (
        <li key={shot.src} className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="relative aspect-[5/3] overflow-hidden">
            <Image
              src={shot.src}
              alt={shot.caption}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="px-4 py-3 text-sm font-medium">{shot.caption}</p>
        </li>
      ))}
    </ul>
  );
}
