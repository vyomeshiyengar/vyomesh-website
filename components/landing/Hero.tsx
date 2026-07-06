import Image from "next/image";
import ActionLink from "@/components/ui/ActionLink";
import { homepageHero } from "@/data/homepage";
import { siteAssets } from "@/data/siteContent";
import styles from "./Hero.module.css";
import Typewriter from "./Typewriter";

export default function Hero() {
  return (
    <section className={styles.section} aria-labelledby="home-hero">
      <div className={`${styles.shell} ${styles.grid}`}>
        <div className={styles.copy}>
          <div className={styles.copyGroup}>
            <p className={styles.eyebrow}>{homepageHero.eyebrow}</p>
            <h1 id="home-hero" className={styles.title}>
              <span>{homepageHero.title}</span>
            </h1>
          </div>

          <p className={styles.description}>{homepageHero.description}</p>
          <p className={styles.typewriterWrap}><Typewriter /></p>

          <div className={styles.actions}>
            <ActionLink
              href="#featured-work"
              className={`${styles.button} ${styles.buttonPrimary}`}
            >
              Check out my featured work
            </ActionLink>
            <ActionLink
              href="/about"
              variant="secondary"
              className={`${styles.button} ${styles.buttonSecondary}`}
            >
              Learn more about me
            </ActionLink>
          </div>
        </div>

        <div className={styles.figure}>
          <div className={styles.portraitRing}>
            <Image
              src={siteAssets.landingPortrait}
              alt="Portrait of Vyomesh Iyengar"
              width={384}
              height={384}
              className={styles.portrait}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
