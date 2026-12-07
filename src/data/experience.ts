// Professional experience, newest first.
export type TimelineItem = {
  title: string;
  organization: string;
  details: readonly string[];
};

export const TIMELINE: readonly TimelineItem[] = [
  {
    title: "Founder",
    organization: "BayionTech",
    details: [
      "Providing digital solutions including graphic design, software development and online services.",
      "Managing brand identity and client projects.",
    ],
  },
  {
    title: "Event media and content",
    organization: "Community events and organizations",
    details: [
      "Designing posters and infographics for events and community projects.",
      "Creating short promotional videos and digital content.",
    ],
  },
  {
    title: "Book review and digital commerce projects",
    organization: "Online platform",
    details: [
      "Managing online book reviews and discussions.",
      "Setting up an online platform for selling digital books.",
    ],
  },
];
