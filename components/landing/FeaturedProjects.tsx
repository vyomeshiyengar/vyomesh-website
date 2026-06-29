import Image from "next/image";
import { featuredProjects } from "@/data/projects";
import { projectVisuals } from "@/data/projectVisuals";
import ActionLink from "@/components/ui/ActionLink";

export default function FeaturedProjects() {
  return (
    <section
      id="featured-work"
      className="site-shell section-space stack-lg"
      aria-labelledby="featured-work-title"
    >
      <div className="stack-sm">
        <p className="eyebrow">Featured work</p>
        <h2 id="featured-work-title" className="section-title">
          A few things I&apos;ve been building
        </h2>
      </div>

      <div className="stack-lg">
        {featuredProjects.map((project) => {
          const visual = projectVisuals[project.slug];
          const href =
            project.ctaKind === "external"
              ? project.externalUrl || "#"
              : `/work/${project.slug}`;

          return (
            <article key={project.slug} className="feature-row surface-card">
              <div className="image-frame image-frame--bleed image-frame--feature">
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
                  <h3 className="section-title section-title--feature">
                    {project.tagline}
                  </h3>
                  {project.featuredDescription ? (
                    <p className="body-text">{project.featuredDescription}</p>
                  ) : null}
                </div>

                {project.featuredSkills ? (
                  <div className="flex flex-wrap gap-2">
                    {project.featuredSkills.map((skill) => (
                      <span key={skill} className="tag-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div>
                  <ActionLink
                    href={href}
                    external={project.ctaKind === "external"}
                  >
                    {project.ctaLabel}
                  </ActionLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
