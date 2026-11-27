export type WorkSample = {
  src: string;
  caption: string;
};

export type WorkProject = {
  title: string;
  description: string;
  samples: readonly WorkSample[];
};

export const WORK_PROJECTS: readonly WorkProject[] = [
  {
    title: "Book cover and publication design",
    description: "Book cover and promotional artwork for a publication.",
    samples: [{ src: "/images/work/p1.jpg", caption: "Book cover design" }],
  },
  {
    title: "Poster making",
    description: "Poster designs for events, campaigns and community projects.",
    samples: [
      { src: "/images/work/p2.jpg", caption: "Event poster" },
      { src: "/images/work/p3.jpg", caption: "Feature poster" },
      { src: "/images/work/p5.jpg", caption: "Publication poster" },
      { src: "/images/work/soar-mentorship-cohort-01.png", caption: "SOAR Mentorship Program — Cohort 01" },
    ],
  },
];

export const WORK: readonly WorkSample[] = WORK_PROJECTS.flatMap((project) => project.samples);
