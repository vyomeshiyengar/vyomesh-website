import Image from "next/image";
import ActionLink from "@/components/ui/ActionLink";
import { homeAdventureCards } from "@/data/siteContent";

export default function AdventureLinks() {
  return (
    <section className="site-shell section-space stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">Choose your own adventure</p>
        <h2 className="section-title">Where do you want to go next?</h2>
      </div>

      <div className="split-grid">
        {homeAdventureCards.map((card) => (
          <article key={card.href} className="surface-card feature-row">
            <div className="image-frame image-frame--bleed image-frame--callout">
              <Image
                src={card.imageSrc}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="surface-card__body stack-md">
              <p className="body-text">{card.title}</p>
              <div>
                <ActionLink href={card.href}>{card.cta}</ActionLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
