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
      <main id="main" tabIndex={-1} className="about-page flex-1">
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
                name is Vyomesh (<em>vyo-may-sh</em>) Iyengar, and I&apos;m
                currently doing my Master&apos;s in Public Policy and Management with
                a focus on AI and Technology, living in Pittsburgh.
              </p>

              <div className="muted-callout">
                I&apos;d love to chat about opportunities which allow me to
                learn about applications of new technologies, dig deep on
                complex problems, or build solutions for traditionally overlooked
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
                ,{" "}
                <a
                  href="https://letterboxd.com/vyomeshiyengar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  movies
                </a>
                , shows, photos, theater, a good old conversation, or
                any combination of the above. My flair for the dramatic has
                undoubtedly been as a result of my years of watching Bollywood
                and Kollywood movies. I recently started long-distance running,
                and ran my first full marathon in May 2024!
              </p>

              <div className="button-row">
                <ActionLink
                  href="#product-philosophy"
                  className="home-button home-button--primary"
                >
                  My product philosophy
                </ActionLink>
                <ActionLink
                  href="#side-quests"
                  variant="secondary"
                  className="home-button home-button--secondary"
                >
                  Some side quests!
                </ActionLink>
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
          className="site-shell section-space stack-lg toc-target"
        >
          <div className="stack-sm">
            <p className="eyebrow">My product philosophy</p>
            <h2 className="section-title">How I think about building</h2>
          </div>

          <div className="triptych-grid about-philosophy-grid">
            <article className="stack-sm">
              <p className="eyebrow eyebrow--strong">Humans are the centerpiece</p>
              <p className="body-text">
                I want the products I create to feel like you&apos;re sitting
                at your favourite restaurant on a weekday night; familiar,
                soulful, and reliable. I spend a lot of time talking to
                people: stakeholders, users, my team, and everyone in between.
              </p>
              <p className="body-text">
                The reason for this is to understand the &apos;why&apos;, what is the
                core problem and how do I create a product that is the perfect
                solution.
              </p>
            </article>

            <article className="stack-sm">
              <p className="eyebrow eyebrow--strong">Understand the numbers</p>
              <p className="body-text">
                In school, I did not understand math. What did all these
                abstract concepts have to do with me, and why did I need to
                know how to calculate the triple integral of a function?
              </p>
              <p className="body-text">
                Building products, I&apos;ve realized how important it is to
                contextualize the numbers that we&apos;re measuring. Combining
                metrics with an understanding of the people we are building
                for, allows us to understand how well we are providing value.
              </p>
            </article>

            <article className="stack-sm">
              <p className="eyebrow eyebrow--strong">Be a tourist</p>
              <p className="body-text">
                The way I work is similar to the way I travel: each day I
                have a North Star vision of The One Thing&trade; that I have
                to see, but beyond that I let the world guide me.
              </p>
              <p className="body-text">
                It&apos;s important to me that I have a vision of the product I&apos;m
                creating. The intricacies of what it does and how it works is
                a collaborative process, and is truly what excites me &mdash;
                exploring a side road, finding a hidden waterfall, and
                bringing it all together to form a cohesive experience.
              </p>
            </article>
          </div>
        </section>

        <section
          id="side-quests"
          className="site-shell section-space stack-lg toc-target"
        >
          <div className="stack-sm">
            <p className="eyebrow">Some of my side quests</p>
            <h2 className="section-title">Things I&apos;ve been up to lately</h2>
          </div>

          <div className="split-grid">
            {aboutSideQuests.map((quest) => (
              <article key={quest.title}>
                <div className="image-frame image-frame--landscape">
                  <Image
                    src={quest.imageSrc}
                    alt={quest.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <p className="caption-text" style={{ marginTop: "0.75rem" }}>
                  {quest.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="site-shell section-space stack-lg">
          <div className="stack-sm">
            <p className="eyebrow">Pictures of cool things</p>
            <h2 className="section-title">A few photos I love</h2>
          </div>

          <div className="masonry-grid">
            {aboutGallery.map((photo, index) => (
              <figure key={`${photo.src}-${index}`} className="masonry-item">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={900}
                  height={1200}
                  className="h-auto w-full"
                  style={{ borderRadius: "var(--radius-image)", display: "block" }}
                />
                {photo.caption ? (
                  <figcaption className="masonry-item__caption">
                    {photo.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>

          <p className="caption-text">
            Wow if you&apos;ve made it this far down, you must wanna chat -{" "}
            <a
              href="https://www.linkedin.com/in/vyomeshiyengar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              hit me up
            </a>
            !
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
