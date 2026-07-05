import Image from "next/image";
import { TeamMember } from "@/types";

interface CaseStudyHeaderProps {
  pageTitle: string;
  subtitle: string;
  accentColor?: string;
  headerDark?: boolean;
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
  accentColor = "#f9f9f9",
  headerDark = false,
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
    <div
      className={`case-hero${headerDark ? " case-hero--dark" : ""}`}
      style={{ backgroundColor: accentColor }}
    >
      <div className="site-shell">
        <div className={`case-hero-top${heroImageSrc ? "" : " case-hero-top--full"}`}>
          <div className="case-hero-text">
            <p className="case-hero-eyebrow">{pageTitle}</p>
            <h1 className="case-hero-title">{subtitle}</h1>
            {externalLink ? (
              <a
                href={externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="case-hero-external-link"
              >
                <span className="case-hero-external-label">{externalLink.label}</span>
                <span className="case-hero-external-line" aria-hidden="true" />
                <span className="case-hero-external-btn" aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
          {heroImageSrc ? (
            <div className="case-hero-image">
              <Image
                src={heroImageSrc}
                alt={heroImageAlt}
                fill
                className="object-contain object-bottom"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </div>
          ) : null}
        </div>

        <div className="case-hero-meta">
          <div>
            <p className="case-hero-label">Skills</p>
            <ul className="list-clean case-hero-list">
              {skills.map((skill) => (
                <li key={skill} className="case-hero-meta-text">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="case-hero-label">Results</p>
            <ul className="list-clean case-hero-list">
              {results.map((result, i) => (
                <li key={i} className="case-hero-meta-text">
                  {result}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="case-hero-label">Timeline</p>
            <p className="case-hero-meta-text">{timeline}</p>
          </div>
          <div>
            <p className="case-hero-label">Team</p>
            {team.length ? (
              <p className="case-hero-meta-text">
                {team.map((member, i) => (
                  <span key={member.name}>
                    {i > 0 && ", "}
                    {member.linkedIn ? (
                      <a
                        href={member.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-hero-link"
                      >
                        {member.name}
                      </a>
                    ) : (
                      member.name
                    )}{member.role ? ` · ${member.role}` : ""}
                  </span>
                ))}
              </p>
            ) : (
              <p className="case-hero-meta-text">Me!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
