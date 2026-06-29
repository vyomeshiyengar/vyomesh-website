import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ActionLink from "@/components/ui/ActionLink";
import { aboutGallery, aboutSideQuests, siteAssets } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About — Vyomesh Iyengar",
  description:
    "Learn more about Vyomesh Iyengar — Management Engineering graduate, marathon runner, and product thinker.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="site-shell section-space stack-lg">
          <div className="stack-sm">
            <p className="eyebrow">A little bit</p>
            <h1 className="page-title">About me</h1>
            <p className="quote-line max-w-4xl">
              Legend has it that I was born with a camera in one hand and my
              Taco Bell order in the other.
            </p>
          </div>

          <div className="about-intro-grid">
            <div className="stack-md">
              <p className="body-text">
                Hey there! Thanks for stopping by my corner of the internet. My
                name is Vyomesh (<em>vyo-may-sh</em>) Iyengar, and I&apos;m a
                currently doing my Masters in Public Policy and Management with
                a focus on AI and Technology, living in Pittsburgh.
              </p>

              <div className="muted-callout">
                I&apos;d love to chat about opportunities that let me learn
                about applications of new technologies, dig deep on complex
                problems, or build solutions for traditionally overlooked
                populations to improve their quality of life.
              </div>

              <p className="body-text">
                I love stories in every form:{" "}
                <a
                  href="https://www.goodreads.com/user/show/155466319-vyomesh-iyengar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  books
                </a>
                , movies, shows, photos, theater, a good old conversation, or
                any combination of the above. My flair for the dramatic was
                probably shaped by years of Bollywood and Kollywood films. I
                recently started long-distance running and ran my first full
                marathon in May 2024.
              </p>

              <div className="button-row">
                <ActionLink href="#product-philosophy" variant="secondary">
                  My product philosophy
                </ActionLink>
                <ActionLink href="#side-quests">Some side quests</ActionLink>
              </div>
            </div>

            <div className="image-frame image-frame--portrait">
              <Image
                src={siteAssets.aboutPortrait}
                alt="Portrait of Vyomesh Iyengar"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
            </div>
          </div>
        </section>

        <section
          id="product-philosophy"
          className="site-shell section-space stack-lg section-rule toc-target"
        >
          <div className="stack-sm">
            <p className="eyebrow">My product philosophy</p>
            <h2 className="section-title">How I think about building</h2>
          </div>

          <div className="triptych-grid">
            <article className="surface-card">
              <div className="surface-card__body stack-sm">
                <p className="eyebrow">Humans are the centerpiece</p>
                <p className="body-text">
                  I want the products I create to feel like you&apos;re sitting
                  at your favorite restaurant on a weekday night: familiar,
                  soulful, and reliable. I spend a lot of time talking to
                  people to understand the why before deciding on the what.
                </p>
              </div>
            </article>

            <article className="surface-card">
              <div className="surface-card__body stack-sm">
                <p className="eyebrow">Understand the numbers</p>
                <p className="body-text">
                  Building products taught me that metrics only matter when
                  they&apos;re grounded in the context of the people we&apos;re
                  building for. I care about the numbers, but I care even more
                  about what they mean.
                </p>
              </div>
            </article>

            <article className="surface-card">
              <div className="surface-card__body stack-sm">
                <p className="eyebrow">Be a tourist</p>
                <p className="body-text">
                  I like having a North Star while still leaving room for side
                  roads, hidden waterfalls, and collaborative detours. A clear
                  vision paired with curiosity is usually where the best work
                  happens.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          id="side-quests"
          className="site-shell section-space stack-lg section-rule toc-target"
        >
          <div className="stack-sm">
            <p className="eyebrow">Some of my side quests</p>
            <h2 className="section-title">Things I&apos;ve been up to lately</h2>
          </div>

          <div className="split-grid">
            {aboutSideQuests.map((quest) => (
              <article key={quest.title} className="surface-card">
                <div className="image-frame image-frame--landscape image-frame--bleed">
                  <Image
                    src={quest.imageSrc}
                    alt={quest.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="surface-card__body stack-sm">
                  <h3 className="section-title section-title--card">{quest.title}</h3>
                  <p className="body-text--small">{quest.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="site-shell section-space stack-lg section-rule">
          <div className="stack-sm">
            <p className="eyebrow">Pictures of cool things</p>
            <h2 className="section-title">A few photos I love</h2>
          </div>

          <div className="masonry-grid">
            {aboutGallery.map((photo, index) => (
              <figure key={`${photo.src}-${index}`} className="surface-card">
                <div className="image-frame">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={900}
                    height={1200}
                    className="h-auto w-full"
                  />
                </div>
              </figure>
            ))}
          </div>

          <p className="caption-text">
            If you&apos;ve made it this far down, you probably want to chat.
            Feel free to{" "}
            <a
              href="https://www.linkedin.com/in/vyomeshiyengar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              hit me up
            </a>
            .
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
