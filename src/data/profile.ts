// Personal details shown across the site, taken from your resume and your live site.
// Fields marked PLACEHOLDER still need your own wording. Empty links are hidden automatically.
export const PROFILE = {
  name: "Joseph Baya Kwicha",
  photo: "/images/profile.jpg",
  degree: "Bachelor of Science in Computer Science, Laikipia University",
  tagline: "Software Developer • Founder of BayionTech",
  headline: ["Turning ideas into", "software that works"],
  summary:
    "I build practical digital solutions with clean logic and thoughtful presentation. From early concepts to working products, I turn challenges into useful, memorable experiences.",
  stats: [
    { value: "2023", label: "Studying Computer Science since" },
    { value: "Always", label: "Learning, testing and building" },
    { value: "BayionTech", label: "Building ideas into products" },
  ],
  availability: {
    title: "Building something useful?",
    text: "Open to software projects, collaborations and opportunities to solve real problems.",
  },
  about: {
    eyebrow: "About me",
    heading: "Curious mind. Practical builder.",
    paragraphs: [
      "My focus is software: understanding a problem, shaping a clear solution and building it with care.",
      "Alongside my Computer Science studies, I explore ideas through BayionTech and real-world projects. I also apply visual design where it adds clarity, while staying primarily focused on software and product development.",
    ],
    trust: "Computer Science student, Laikipia University",
    highlights: [
      {
        title: "BayionTech",
        text: "Founder of a digital services business offering graphic design, software development and online services.",
      },
      {
        title: "Church media",
        text: "Designing posters and infographics for church events, and creating short invitation and sermon-based content.",
      },
      {
        title: "Digital commerce",
        text: "Managing online book reviews and discussions, and setting up an online platform for selling digital books.",
      },
    ],
  },
  goals: [
    "Build scalable, practical software solutions that solve real problems.",
    "Grow into a versatile software professional through continuous learning and meaningful projects.",
  ],
  email: "josephkwicha03@gmail.com",
  phone: "0794892227",
  location: "Laikipia County, Kenya",
  links: {
    github: "", // PLACEHOLDER: add if you have a GitHub profile
    linkedin: "https://www.linkedin.com/in/joseph-kwicha-a3b856319",
    facebook: "https://www.facebook.com/share/1FZKhKEWu7/",
    instagram: "https://www.instagram.com/josephkwicha",
    tiktok: "https://vm.tiktok.com/ZS9j5RvRuhTwB-reVlN/",
    whatsapp: "https://wa.me/254794892227",
  },
} as const;
