"use client";

import { ProjectCategory } from "@/types";

const categories: (ProjectCategory | "All")[] = [
  "All",
  "Internships",
  "Competitions",
  "Non-profit",
  "School",
  "Personal Projects",
];

interface WorkFilterProps {
  activeCategory: ProjectCategory | "All";
  onCategoryChange: (cat: ProjectCategory | "All") => void;
}

export default function WorkFilter({
  activeCategory,
  onCategoryChange,
}: WorkFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={activeCategory === category}
          onClick={() => onCategoryChange(category)}
          className={`button-base filter-tab ${
            activeCategory === category ? "button-primary" : "button-secondary"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
