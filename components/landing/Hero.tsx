import Image from "next/image";
import TypewriterText from "./TypewriterText";
import ActionLink from "@/components/ui/ActionLink";
import { siteAssets } from "@/data/siteContent";

export default function Hero() {
  return (
    <section className="site-shell section-space" aria-labelledby="home-hero">
      <div className="hero-grid">
        <div className="mx-auto w-full max-w-[17rem]">
          <Image
            src={siteAssets.heroIllustration}
            alt="Illustrated portrait of Vyomesh Iyengar"
            width={320}
            height={390}
            priority
          />
        </div>

        <div className="stack-lg">
          <div className="stack-sm">
            <p className="eyebrow">
              Hey there, it&apos;s nice to meet you! My name is
            </p>
            <h1 id="home-hero" className="page-title">
              Vyomesh Iyengar
            </h1>
            <div className="min-h-9">
              <TypewriterText />
            </div>
          </div>

          <p className="lead-text max-w-3xl">
            My goal is to improve the quality of living for people around the
            world by creating accessible solutions that are user-centric, and
            data-driven.
          </p>

          <div className="button-row">
            <ActionLink href="#featured-work">
              Check out my featured work
            </ActionLink>
            <ActionLink href="/about" variant="secondary">
              Learn more about me
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
