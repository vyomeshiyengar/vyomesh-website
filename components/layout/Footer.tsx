import Image from "next/image";
import { siteAssets } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="footer-frame section-space">
      <div className="site-shell--narrow stack-md text-center">
        <div className="mx-auto">
          <Image
            src={siteAssets.footerPortrait}
            alt="Portrait of Vyomesh Iyengar"
            width={72}
            height={72}
            className="footer-avatar"
          />
        </div>

        <p className="section-title section-title--footer">
          Wanna chat? Reach out!
        </p>

        <p className="footer-copy text-base leading-8">
          I love a good cup of chai, and I love to learn.
        </p>

        <div className="flex items-center justify-center gap-5">
          <a
            href="https://www.linkedin.com/in/vyomeshiyengar/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vyomesh Iyengar on LinkedIn"
          >
            <Image
              src={siteAssets.linkedInIcon}
              alt=""
              width={34}
              height={34}
            />
          </a>
          <a
            href="mailto:v2iyenga@uwaterloo.ca?subject=Hey%2C%20let%27s%20chat!"
            aria-label="Email Vyomesh Iyengar"
          >
            <Image src={siteAssets.mailIcon} alt="" width={34} height={34} />
          </a>
        </div>

        <p className="eyebrow footer-kicker">Iyengar 2025</p>
      </div>
    </footer>
  );
}
