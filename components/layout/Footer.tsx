import Image from "next/image";
import { siteAssets } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="home-footer">
      <div className="home-footer-inner">
        <div className="home-footer-portrait-wrap">
          <Image
            src={siteAssets.footerPortrait}
            alt="Portrait of Vyomesh Iyengar"
            width={63}
            height={63}
            className="home-footer-portrait"
          />
        </div>

        <p className="home-footer-copy">
          Wanna chat? Reach out! I love a good cup of chai, and I love to
          learn.
        </p>

        <div className="home-footer-icons">
          <a
            href="https://www.linkedin.com/in/vyomeshiyengar/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vyomesh Iyengar on LinkedIn"
          >
            <Image
              src={siteAssets.linkedInIcon}
              alt=""
              width={32}
              height={32}
            />
          </a>
          <a
            href="mailto:vyomeshiyengar@gmail.com?subject=Hey%2C%20let%27s%20chat!"
            aria-label="Email Vyomesh Iyengar"
          >
            <Image src={siteAssets.mailIcon} alt="" width={32} height={32} />
          </a>
        </div>

        <p className="home-footer-kicker">Iyengar 2026</p>
      </div>
    </footer>
  );
}
