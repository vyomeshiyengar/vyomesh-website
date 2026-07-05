"use client";

import { useMemo, useState } from "react";
import { Project, ProjectCategory } from "@/types";
import WorkFilter from "@/components/work/WorkFilter";
import ProjectCard from "@/components/work/ProjectCard";

interface WorkPageClientProps {
  projects: Project[];
}

export default function WorkPageClient({ projects }: WorkPageClientProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">(
    "All"
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory, projects]
  );

  return (
    <div className="site-shell section-space stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">A collection of</p>
        <h1 className="page-title">My work</h1>
      </div>

      <WorkFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="work-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
