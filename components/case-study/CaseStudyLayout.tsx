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

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function collectHeadings(blocks: ContentBlock[]): string[] {
  return blocks.flatMap((block) => {
    const headings = block.heading ? [block.heading] : [];
    const nested = block.subBlocks ? collectHeadings(block.subBlocks) : [];
    return [...headings, ...nested];
  });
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
      <main className="flex-1">
        <CaseStudyHeader
          pageTitle={caseStudy.pageTitle}
          subtitle={caseStudy.subtitle}
          skills={caseStudy.skills}
          results={caseStudy.results}
          timeline={caseStudy.timeline}
          team={caseStudy.team}
          isNDA={caseStudy.isNDA}
          heroImageSrc={visual?.caseStudyHero || visual?.featuredImage || visual?.workImage}
          heroImageAlt={caseStudy.subtitle}
          externalLink={externalLink}
        />

        <section className="site-shell section-space section-rule">
          <div className="case-layout">
            <aside className="case-toc">
              <a href="#top">Go to top</a>
              {headings.map((heading) => (
                <a key={heading} href={`#${slugify(heading)}`}>
                  {heading}
                </a>
              ))}
            </aside>

            <div id="top" className="stack-lg">
              {caseStudy.sections.map((block, index) => (
                <ContentSection key={index} block={block} />
              ))}

              {caseStudy.specialThanks ? (
                <div className="muted-callout">
                  <span className="eyebrow eyebrow--muted">Special thank you</span>
                  <p className="body-text mt-3">{caseStudy.specialThanks}</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {galleryPhotos.length ? (
          <div className="site-shell--content section-space section-rule">
            <PhotoGallery photos={galleryPhotos} />
          </div>
        ) : null}

        <RelatedWork slugs={caseStudy.relatedWork} />
      </main>
      <Footer />
    </>
  );
}
