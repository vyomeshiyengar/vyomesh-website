import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { projectVisuals } from "@/data/projectVisuals";
import { Project } from "@/types";

interface RelatedWorkProps {
  slugs: string[];
}

export default function RelatedWork({ slugs }: RelatedWorkProps) {
  const relatedProjects = slugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));

  if (!relatedProjects.length) return null;

  return (
    <section className="site-shell--content section-space section-rule">
      <h2 className="related-work-heading">
        Check out more of my experiences!
      </h2>

      <div className="related-grid">
        {relatedProjects.map((project) => {
          const visual = projectVisuals[project.slug];
          const isExternal = project.ctaKind === "external";
          const href = isExternal
            ? project.externalUrl || visual?.externalUrl || "#"
            : `/work/${project.slug}`;

          const imgSrc =
            visual?.relatedImage || visual?.featuredImage || visual?.workImage || null;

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
            <article key={project.slug} className="related-card">
              <div className="related-card__image-wrap">
                {imgSrc ? (
                  <Image
                    src={imgSrc}
                    alt={project.company}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : null}
              </div>

              <div className="related-card__body">
                <h3 className="related-card__title">{project.tagline}</h3>
                <div className="related-card__cta" aria-hidden="true">
                  <span className="related-card__cta-label">
                    {project.ctaLabel}
                  </span>
                  <span className="related-card__cta-line" />
                  <span className="related-card__cta-btn">
                    {isExternal ? "↗" : "→"}
                  </span>
                </div>
              </div>

              {overlay}
            </article>
          );
        })}
      </div>
    </section>
  );
}
