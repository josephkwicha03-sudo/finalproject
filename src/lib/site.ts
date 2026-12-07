// Site-wide settings. Set NEXT_PUBLIC_SITE_URL to your live address when deploying.
export const SITE = {
  name: "Joseph Baya Kwicha",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://joseph-kwicha.vercel.app",
  description:
    "Portfolio of Joseph Baya Kwicha: software developer and founder of BayionTech, building practical digital products and experiences.",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
] as const;
