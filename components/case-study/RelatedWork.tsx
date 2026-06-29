import Image from "next/image";
import { projects } from "@/data/projects";
import { projectVisuals } from "@/data/projectVisuals";
import ActionLink from "@/components/ui/ActionLink";
import { Project } from "@/types";

interface RelatedWorkProps {
  slugs: string[];
}

export default function RelatedWork({ slugs }: RelatedWorkProps) {
  const relatedProjects = slugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));

  if (!relatedProjects.length) {
    return null;
  }

  return (
    <section className="site-shell--content section-space stack-lg section-rule">
      <div className="stack-sm">
        <p className="eyebrow">More work</p>
        <h2 className="section-title">Check out more of my experiences</h2>
      </div>

      <div className="split-grid">
        {relatedProjects.map((project) => {
          const visual = projectVisuals[project.slug];
          const href =
            project.ctaKind === "external"
              ? project.externalUrl || visual?.externalUrl || "#"
              : `/work/${project.slug}`;

          return (
            <article key={project.slug} className="surface-card">
              <div className="image-frame image-frame--landscape image-frame--bleed">
                {visual?.featuredImage || visual?.workImage ? (
                  <Image
                    src={visual.featuredImage || visual.workImage}
                    alt={project.company}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : null}
              </div>
              <div className="surface-card__body stack-md">
                <div className="stack-sm">
                  <p className="eyebrow">
                    {project.role} · {project.period}
                  </p>
                  <h3 className="section-title section-title--card">
                    {project.tagline}
                  </h3>
                </div>

                <ActionLink
                  href={href}
                  external={project.ctaKind === "external"}
                >
                  {project.ctaLabel}
                </ActionLink>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
