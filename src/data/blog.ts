// Insights and thoughts, copied from your live site (data/blog.json).
// Paragraphs and lists are split from the original text; the wording is unchanged.
export type BlogBlock = { type: "p"; text: string } | { type: "list"; items: readonly string[] };

export type BlogPost = {
  title: string;
  subtitle: string;
  date: string; // ISO date
  blocks: readonly BlogBlock[];
};

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    title: "My Development Journey",
    subtitle: "From curiosity to building solutions that serve real people",
    date: "2026-06-10",
    blocks: [
      {
        type: "p",
        text: "Every meaningful build starts with a question: what could work better? That question pushed me to explore technology, learn by doing and turn ideas into practical digital experiences.",
      },
      {
        type: "p",
        text: "My journey is still unfolding through Computer Science studies, independent projects and BayionTech. I am less interested in simply adding features and more interested in building software that feels clear, useful and dependable.",
      },
    ],
  },
  {
    title: "Building With Intention",
    subtitle: "The principles behind useful software",
    date: "2026-06-08",
    blocks: [
      {
        type: "p",
        text: "Good software is more than code that runs. It starts with understanding people, identifying the real problem and choosing the simplest approach that can create lasting value.",
      },
      {
        type: "p",
        text: "My approach combines curiosity, structure and continuous iteration: learn the context, test the assumptions, build the essentials and improve from real feedback.",
      },
    ],
  },
];
