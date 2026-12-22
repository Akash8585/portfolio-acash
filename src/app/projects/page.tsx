import PageTitle from "@/components/motion/PageTitle";
import ProjectsBrowser from "@/components/projects/ProjectsBrowser";
import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import { markForProject } from "@/lib/techIcons";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects Akash has shipped, from AI products to small tools.",
};

export default function ProjectPage() {
  const projects = projectSchema.parse(data).projects.map((p) => ({
    ...p,
    mark: markForProject(p.language, p.tags),
  }));

  return (
    <div className="flex flex-col gap-10 pb-8 pt-10 sm:pt-16">
      <header>
        <PageTitle label="PROJECTS" title="Projects" />
        <p className="measure mt-4 text-muted-foreground sm:text-lg">
          {projects.length} projects, from a commercial AI SaaS platform to
          independent tools, coursework, and hackathon builds.
        </p>
      </header>
      <ProjectsBrowser projects={projects} />
    </div>
  );
}
