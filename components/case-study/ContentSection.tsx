import { ContentBlock } from "@/types";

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

export default function ContentSection({
  block,
  depth = 0,
}: ContentSectionProps) {
  const HeadingTag = depth === 0 ? "h2" : "h3";
  const headingClass =
    depth === 0 ? "section-title toc-target" : "eyebrow eyebrow--strong";

  return (
    <section className={depth === 0 ? "stack-md" : "stack-sm"}>
      {block.heading ? (
        <HeadingTag id={slugify(block.heading)} className={headingClass}>
          {block.heading}
        </HeadingTag>
      ) : null}

      {block.paragraphs?.map((paragraph, index) => (
        <p key={index} className="body-text">
          {paragraph}
        </p>
      ))}

      {block.listItems?.length ? (
        <ul className="list-clean">
          {block.listItems.map((item, index) => (
            <li key={index} className="body-text flex gap-3">
              <span aria-hidden="true">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {block.subBlocks?.map((subBlock, index) => (
        <ContentSection key={index} block={subBlock} depth={depth + 1} />
      ))}
    </section>
  );
}
