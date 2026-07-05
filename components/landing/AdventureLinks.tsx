import Image from "next/image";
import Link from "next/link";
import { homepageAdventureCards, homepageArrowIcon } from "@/data/homepage";

export default function AdventureLinks() {
  return (
    <section className="home-shell home-adventure">
      <h2 className="home-section-title">Choose your own adventure</h2>

      <div className="home-adventure-grid">
        {homepageAdventureCards.map((card, index) => (
          <article
            key={card.href}
            className={index === 0 ? "home-adventure-card home-adventure-card--first" : "home-adventure-card"}
          >
            <Link href={card.href} className="home-adventure-link">
              <div className="home-adventure-image-wrap">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  width={171}
                  height={171}
                  className="home-adventure-image home-adventure-image--default"
                />
                <Image
                  src={card.hoverImageSrc}
                  alt=""
                  width={171}
                  height={171}
                  className="home-adventure-image home-adventure-image--hover"
                />
              </div>

              <p className="home-adventure-description">{card.description}</p>

              <div className="home-selection">
                <span className="home-selection-text">{card.cta}</span>
                <span className="home-selection-line" />
                <Image
                  src={homepageArrowIcon}
                  alt=""
                  width={50}
                  height={50}
                  className="home-selection-icon"
                />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
