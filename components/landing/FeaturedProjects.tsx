import Image from "next/image";
import Link from "next/link";
import { homepageArrowIcon, homepageFeaturedProjects } from "@/data/homepage";

export default function FeaturedProjects() {
  return (
    <section id="featured-work" className="home-shell home-featured">
      <h2 className="home-section-title">Featured work</h2>

      <div className="home-featured-list">
        {homepageFeaturedProjects.map((project, index) => (
          <article
            key={project.slug}
            className={`home-project-row ${index === homepageFeaturedProjects.length - 1 ? "home-project-row--last" : ""}`}
          >
            <div className="home-project-media">
              <Link href={project.href} className="home-project-image-link" tabIndex={-1} aria-hidden="true">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  width={472}
                  height={387}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`home-project-image ${
                    project.slug === "accuweather"
                      ? "home-project-image home-project-image--accuweather"
                      : project.slug === "tpc"
                        ? "home-project-image home-project-image--tpc"
                        : "home-project-image"
                  }`}
                />
              </Link>
            </div>

            <div className="home-project-copy">
              <Link href={project.href} className="home-project-copy-link">
                <div className="home-project-copy-stack">
                  <h3 className="home-project-title">{project.title}</h3>
                  <p className="home-project-role">{project.role}</p>
                  <div className="home-project-details">
                    <p className="home-project-description">{project.description}</p>
                    <div className="home-project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="home-project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="home-selection">
                    <span className="home-selection-text">{project.cta}</span>
                    <span className="home-selection-line" />
                    <Image
                      src={homepageArrowIcon}
                      alt=""
                      width={50}
                      height={50}
                      className="home-selection-icon"
                    />
                  </div>
                </div>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
