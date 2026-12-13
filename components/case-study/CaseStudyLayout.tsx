import type { CSSProperties } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CaseStudyHeader from "./CaseStudyHeader";
import ContentSection from "./ContentSection";
import PhotoGallery from "./PhotoGallery";
import RelatedWork from "./RelatedWork";
import { CaseStudy, ContentBlock } from "@/types";
import { projectVisuals } from "@/data/projectVisuals";

interface CaseStudyLayoutProps {
  caseStudy: CaseStudy;
}

function renderWithItalics(text: string): React.ReactNode {
  const parts = text.split(/\*([^*]+)\*/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function collectHeadings(blocks: ContentBlock[]): string[] {
  return blocks.filter((b) => b.heading && !b.hideToc).map((b) => b.heading!);
}

export default function CaseStudyLayout({ caseStudy }: CaseStudyLayoutProps) {
  const visual = projectVisuals[caseStudy.slug];
  const headings = collectHeadings(caseStudy.sections);
  const galleryPhotos = [
    ...(caseStudy.gallery || []),
    ...(visual?.caseStudyGallery || []),
  ];

  const externalLink =
    caseStudy.externalLink ||
    (caseStudy.slug === "accuweather" && visual?.externalUrl
      ? {
          label: "Check out the live app on Google Play",
          url: visual.externalUrl,
        }
      : undefined);

  return (
    <>
      <Navbar />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 cs-page"
        style={{
          ...(caseStudy.calloutBg ? { "--callout-bg": caseStudy.calloutBg } : {}),
          ...(caseStudy.accentColor ? { "--cs-accent": caseStudy.accentColor } : {}),
        } as CSSProperties}
      >
        <CaseStudyHeader
          pageTitle={caseStudy.pageTitle}
          subtitle={caseStudy.subtitle}
          accentColor={caseStudy.accentColor}
          headerDark={caseStudy.headerDark}
          skills={caseStudy.skills}
          results={caseStudy.results}
          timeline={caseStudy.timeline}
          team={caseStudy.team}
          heroImageSrc={visual?.caseStudyHero || visual?.featuredImage}
          heroImageAlt={caseStudy.subtitle}
          externalLink={externalLink}
        />

        <section className="site-shell section-space section-rule">
          <div className="case-layout">
            <nav className="case-toc" aria-label="Sections on this page">
              <a href="#top">Go to top</a>
              {headings.map((heading) => (
                <a key={heading} href={`#${slugify(heading)}`}>
                  {heading}
                </a>
              ))}
            </nav>

            <div id="top" className="stack-lg">
              {caseStudy.isNDA ? (
                <div
                  className="case-panel"
                  style={{ backgroundColor: "var(--callout-bg, var(--color-cream))" }}
                >
                  This work is still under NDA, but feel free to{" "}
                  <a href="mailto:vyomeshiyengar@gmail.com" className="inline-link">
                    reach out
                  </a>{" "}
                  if you&apos;d like to learn more!
                </div>
              ) : null}
              {caseStudy.sections.map((block, index) => (
                <ContentSection key={index} block={block} />
              ))}

              {caseStudy.specialThanks ? (
                <div
                  className="case-panel"
                  style={{ backgroundColor: "var(--callout-bg, var(--color-cream))" }}
                >
                  <span className="eyebrow eyebrow--strong">SPECIAL THANK YOU</span>
                  <p className="body-text mt-3">{renderWithItalics(caseStudy.specialThanks)}</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {galleryPhotos.length ? (
          <div className="site-shell--content section-space">
            {caseStudy.galleryTitle ? (
              <div className="stack-sm" style={{ marginBottom: "2rem" }}>
                <h2 className="section-title">{caseStudy.galleryTitle}</h2>
                {caseStudy.galleryDescription ? (
                  <p className="body-text">{caseStudy.galleryDescription}</p>
                ) : null}
              </div>
            ) : null}
            <PhotoGallery photos={galleryPhotos} />
          </div>
        ) : null}

        <RelatedWork slugs={caseStudy.relatedWork} />
      </main>
      <Footer />
    </>
  );
}
