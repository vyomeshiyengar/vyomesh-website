import Image from "next/image";
import { ContentBlock } from "@/types";
import { webflowAsset } from "@/data/webflow";

interface ContentSectionProps {
  block: ContentBlock;
  depth?: number;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isAllCaps(str: string) {
  return str === str.toUpperCase() && /[A-Z]/.test(str);
}

function parseInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

export default function ContentSection({
  block,
  depth = 0,
}: ContentSectionProps) {
  const headingTag: "h2" | "h3" = depth === 0 ? "h2" : "h3";
  let headingClass: string;

  if (depth === 0) {
    headingClass = "section-title toc-target";
  } else if (block.heading && isAllCaps(block.heading)) {
    headingClass = "eyebrow eyebrow--strong toc-target";
  } else {
    headingClass = "subsection-title toc-target";
  }

  const HeadingTag = headingTag;
  const hasFloatImage = (block.imageFloat || block.imageFloatReverse) && block.images?.length;
  const stackClass = depth === 0 ? "stack-md" : "stack-sm";

  const paragraphsEl = block.paragraphs?.map((paragraph, index) => (
    <p key={index} className="body-text">
      {parseInlineBold(paragraph)}
    </p>
  ));

  const listEl = block.listItems?.length ? (
    block.listOrdered ? (
      <ol className="list-ordered">
        {block.listItems.map((item, index) => {
          const paras = item.split("||");
          return (
            <li key={index} className="body-text list-ordered__item">
              {paras.map((p, i) => (
                <p key={i}>{parseInlineBold(p.trim())}</p>
              ))}
            </li>
          );
        })}
      </ol>
    ) : (
      <ul className="list-clean">
        {block.listItems.map((item, index) => (
          <li key={index} className="body-text flex gap-3">
            <span aria-hidden="true">•</span>
            <span>{parseInlineBold(item)}</span>
          </li>
        ))}
      </ul>
    )
  ) : null;

  const imagesEl = block.images?.length ? (
    <div
      className={`inline-images${
        hasFloatImage
          ? block.images.length > 1
            ? " inline-images--side inline-images--side-grid"
            : " inline-images--side"
          : block.images.length > 1
          ? " inline-images--multi"
          : block.imageCentered
          ? " inline-images--centered"
          : ""
      }`}
      style={block.imagesMaxWidth ? { maxWidth: block.imagesMaxWidth, margin: "0 auto" } : undefined}
    >
      {block.images.map((img, i) => {
        const src = webflowAsset(img.src);
        return (
          <figure key={i} className="inline-image-figure">
            <Image
              src={src}
              alt={img.alt}
              width={img.width ?? 0}
              height={img.height ?? 0}
              className="inline-image-natural"
              sizes="(max-width: 640px) 100vw, 800px"
              style={{ width: "100%", height: "auto", maxWidth: img.width ?? "none" }}
            />
            {img.caption ? (
              <figcaption className="caption-text mt-2">{img.caption}</figcaption>
            ) : null}
          </figure>
        );
      })}
    </div>
  ) : null;

  if (block.callout) {
    return (
      <div className={`content-callout ${stackClass}`}>
        {block.heading ? (
          <p className="eyebrow eyebrow--strong">{block.heading}</p>
        ) : null}
        {hasFloatImage ? (
          <div className="section-with-side-image">
            <div className={stackClass}>
              {paragraphsEl}
              {listEl}
            </div>
            {imagesEl}
          </div>
        ) : (
          <>
            {paragraphsEl}
            {listEl}
            {imagesEl}
          </>
        )}
        {block.subBlocks?.map((subBlock, index) => (
          <ContentSection key={index} block={subBlock} depth={depth + 1} />
        ))}
      </div>
    );
  }

  if (block.findingNumber != null) {
    return (
      <section className={stackClass}>
        <div className="finding-header">
          <span className="finding-number" aria-hidden="true">{block.findingNumber}</span>
          <div className={stackClass}>
            {block.heading ? (
              <HeadingTag id={depth === 0 ? slugify(block.heading) : undefined} className={headingClass}>
                {block.heading}
              </HeadingTag>
            ) : null}
            {paragraphsEl}
            {block.subBlocks?.length ? (
              block.columns ? (
                <div className="subblocks-columns">
                  {block.subBlocks.map((subBlock, index) => (
                    <ContentSection key={index} block={subBlock} depth={depth + 1} />
                  ))}
                </div>
              ) : (
                block.subBlocks.map((subBlock, index) => (
                  <ContentSection key={index} block={subBlock} depth={depth + 1} />
                ))
              )
            ) : null}
          </div>
        </div>
        {imagesEl}
      {block.quote ? (
          <div className="finding-quote">
            {block.quoteIcon ? (
              <div className="finding-icon">
                <Image src={block.quoteIcon} alt="" fill className="object-cover" />
              </div>
            ) : (
              <div className="finding-icon finding-icon--placeholder" aria-hidden="true" />
            )}
            <p className="body-text finding-quote-text"><strong>{block.quote}</strong></p>
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <section className={stackClass}>
      {block.heading ? (
        <HeadingTag id={depth === 0 ? slugify(block.heading) : undefined} className={headingClass}>
          {block.heading}
        </HeadingTag>
      ) : null}

      {hasFloatImage ? (
        <div
          className={`section-with-side-image${block.imageCentered ? " section-with-side-image--centered" : ""}${block.imageFloatReverse ? " section-with-side-image--reverse" : ""}${block.sideImageWidth ? " section-with-side-image--sized" : ""}`}
          style={block.sideImageWidth ? ({ "--side-width": block.sideImageWidth } as React.CSSProperties) : undefined}
        >
          <div className={stackClass}>
            {paragraphsEl}
            {listEl}
          </div>
          {imagesEl}
        </div>
      ) : (
        <>
          {paragraphsEl}
          {listEl}
        </>
      )}

      {block.subBlocks?.length ? (
        block.columns ? (
          <div className="subblocks-columns">
            {block.subBlocks.map((subBlock, index) => (
              <ContentSection key={index} block={subBlock} depth={depth + 1} />
            ))}
          </div>
        ) : (
          block.subBlocks.map((subBlock, index) => (
            <ContentSection key={index} block={subBlock} depth={depth + 1} />
          ))
        )
      ) : null}

      {!hasFloatImage ? imagesEl : null}
      {block.blockCaption ? (
        <p className="caption-text">{block.blockCaption}</p>
      ) : null}
    </section>
  );
}
