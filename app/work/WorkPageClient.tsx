"use client";

import { useMemo, useState } from "react";
import { Project, ProjectCategory } from "@/types";
import WorkFilter from "@/components/work/WorkFilter";
import ProjectCard from "@/components/work/ProjectCard";

interface WorkPageClientProps {
  projects: Project[];
}

// Newest first
const chronologicalOrder = [
  "youth-nature-program",
  "embodied-ai",
  "policy-simulator",
  "capstone",
  "deep-tech",
  "zynga",
  "dr-pill",
  "roblox",
  "kpmg",
  "jump-math",
  "builddirect",
  "uber-accessibility",
  "accuweather",
  "community-fridge",
  "olt",
  "cookies",
  "tpc",
  "mental-health",
  "leafup",
  "howl",
  "smartstop",
];

const projectOrder = new Map(
  chronologicalOrder.map((slug, index) => [slug, index]),
);

export default function WorkPageClient({ projects }: WorkPageClientProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">(
    "All"
  );

  const filteredProjects = useMemo(
    () => {
      const visibleProjects =
        activeCategory === "All"
          ? projects
          : projects.filter((project) => project.category === activeCategory);

      return [...visibleProjects].sort(
        (a, b) =>
          (projectOrder.get(a.slug) ?? Number.MAX_SAFE_INTEGER) -
          (projectOrder.get(b.slug) ?? Number.MAX_SAFE_INTEGER),
      );
    },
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
