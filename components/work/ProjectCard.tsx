import Image from "next/image";
import { Project } from "@/types";
import { projectVisuals } from "@/data/projectVisuals";
import ActionLink from "@/components/ui/ActionLink";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const visual = projectVisuals[project.slug];
  const href =
    project.ctaKind === "external"
      ? project.externalUrl || visual?.externalUrl || "#"
      : `/work/${project.slug}`;

  return (
    <article className="surface-card">
      <div className="image-frame image-frame--landscape image-frame--bleed">
        {visual?.workImage ? (
          <Image
            src={visual.workImage}
            alt={project.company}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : null}
      </div>

      <div className="surface-card__body stack-md">
        <div className="stack-sm">
          <p className="eyebrow">
            {project.role} · {project.period}
          </p>
          <h3 className="section-title section-title--card">{project.tagline}</h3>
          <p className="body-text--small">{project.company}</p>
        </div>

        <div>
          <ActionLink
            href={href}
            external={project.ctaKind === "external"}
            className="w-full justify-center"
          >
            {project.ctaLabel}
          </ActionLink>
        </div>
      </div>
    </article>
  );
}
