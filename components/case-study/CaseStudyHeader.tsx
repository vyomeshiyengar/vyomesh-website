import Image from "next/image";
import { TeamMember } from "@/types";
import NDABadge from "./NDABadge";
import ActionLink from "@/components/ui/ActionLink";

interface CaseStudyHeaderProps {
  pageTitle: string;
  subtitle: string;
  skills: string[];
  results: string[];
  timeline: string;
  team: TeamMember[];
  isNDA: boolean;
  heroImageSrc?: string;
  heroImageAlt: string;
  externalLink?: {
    label: string;
    url: string;
  };
}

export default function CaseStudyHeader({
  pageTitle,
  subtitle,
  skills,
  results,
  timeline,
  team,
  isNDA,
  heroImageSrc,
  heroImageAlt,
  externalLink,
}: CaseStudyHeaderProps) {
  return (
    <header className="site-shell section-space stack-lg">
      <div className="case-cover-grid surface-card surface-card--soft">
        <div className="surface-card__body stack-md">
          <p className="eyebrow">{pageTitle}</p>
          <h1 className="page-title page-title--case">{subtitle}</h1>

          {isNDA ? <NDABadge /> : null}

          {externalLink ? (
            <div>
              <ActionLink href={externalLink.url} external>
                {externalLink.label}
              </ActionLink>
            </div>
          ) : null}
        </div>

        <div className="min-h-[20rem] p-6 md:p-8">
          {heroImageSrc ? (
            <div className="image-frame image-frame--hero">
              <Image
                src={heroImageSrc}
                alt={heroImageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="split-grid">
        <article className="surface-card">
          <div className="surface-card__body stack-sm">
            <p className="eyebrow">Skills</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="tag-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </article>

        <article className="surface-card">
          <div className="surface-card__body stack-sm">
            <p className="eyebrow">Results</p>
            <ul className="list-clean">
              {results.map((result, index) => (
                <li key={index} className="body-text">
                  {result}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      <div className="split-grid">
        <article className="surface-card">
          <div className="surface-card__body stack-sm">
            <p className="eyebrow">Timeline</p>
            <p className="body-text">{timeline}</p>
          </div>
        </article>

        <article className="surface-card">
          <div className="surface-card__body stack-sm">
            <p className="eyebrow">Team</p>
            {team.length ? (
              <ul className="list-clean">
                {team.map((member) => (
                  <li key={member.name} className="body-text">
                    {member.linkedIn ? (
                      <a
                        href={member.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        {member.name}
                      </a>
                    ) : (
                      member.name
                    )}{" "}
                    · {member.role}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="body-text">
                Cross-functional collaboration across design, product, and
                engineering.
              </p>
            )}
          </div>
        </article>
      </div>
    </header>
  );
}
