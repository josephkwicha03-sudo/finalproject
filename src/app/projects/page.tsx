import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/section-header";
import { WorkGallery } from "@/components/work-gallery";
import { ProjectsHero } from "@/components/projects-hero";
import { ProjectsShowcase } from "@/components/projects/projects-showcase";
import { ProjectScreenshots } from "@/components/projects/project-screenshots";

export const metadata: Metadata = {
  title: "Projects",
  description: "Design work and software projects by Joseph Baya Kwicha.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />

      <ProjectsShowcase />

      <Section className="border-t border-white/10">
        <SectionHeader
          eyebrow="Software projects"
          title="Project screenshots"
          description="A look at the software and web projects I have built."
        />
        <ProjectScreenshots />
      </Section>

      <Section className="border-t border-white/10">
        <SectionHeader
          eyebrow="Design work"
          title="Graphic design"
          description="Posters, infographics and visual identity work for clients and campus events."
        />
        <WorkGallery />
      </Section>
    </>
  );
}
