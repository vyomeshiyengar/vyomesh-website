import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { projectVisuals } from "@/data/projectVisuals";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const visual = projectVisuals[project.slug];
  const isExternal = project.ctaKind === "external";
  const href = isExternal
    ? project.externalUrl || visual?.externalUrl || "#"
    : `/work/${project.slug}`;

  const overlay = isExternal ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="work-card__link-overlay"
      aria-label={`${project.ctaLabel}: ${project.tagline}`}
    />
  ) : (
    <Link href={href} className="work-card__link-overlay" aria-label={`${project.ctaLabel}: ${project.tagline}`} />
  );

  return (
    <article className="work-card">
      {visual?.workImageNatural ? (
        <div className="work-card__image-band">
          {visual.workImage ? (
            <Image
              src={visual.workImage}
              alt={project.company}
              width={1600}
              height={435}
              className="work-card__image work-card__image--natural"
              style={{ width: "100%", height: "auto" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : null}
        </div>
      ) : (
        <div className="work-card__image-band">
          {visual?.workImage ? (
            <Image
              src={visual.workImage}
              alt={project.company}
              width={430}
              height={200}
              className={`work-card__image ${visual.workImageCentered ? "work-card__image--centered" : ""}`}
              style={{ width: "auto", height: "auto" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : null}
        </div>
      )}

      <div className="work-card__body stack-md">
        <div className="stack-sm">
          <h2 className="section-title section-title--card">{project.tagline}</h2>
          <p className="eyebrow eyebrow--muted">
            {project.role} · {project.period}
          </p>
        </div>

        <div className="related-card__cta" aria-hidden="true">
          <span className="related-card__cta-label">{project.ctaLabel}</span>
          <span className="related-card__cta-line" />
          <span className="related-card__cta-btn">→</span>
        </div>
      </div>

      {overlay}
    </article>
  );
}
