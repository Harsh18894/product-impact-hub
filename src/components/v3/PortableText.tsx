import type { ReactNode } from "react";

import type { SanityPortableTextBlock } from "@/lib/sanity";

/**
 * Renders a Sanity post body (portable text) on the light reading sheet. Handles the
 * styles the posts use (normal, h2–h4, blockquote, bullet and numbered lists, links,
 * bold, italics, inline code) plus images and code blocks if a post adds them.
 */
const linkMarkTypes = new Set(["link", "externalLink", "internalLink"]);

const textWithLineBreaks = (text = "") =>
  text.split("\n").flatMap((line, index) => [index > 0 ? <br key={`br-${index}`} /> : null, line]);

const renderMark = (content: ReactNode, mark: string, block: SanityPortableTextBlock, childKey: string) => {
  const key = `${childKey}-${mark}`;
  if (mark === "strong") return <strong key={key} className="font-semibold text-v3-ink">{content}</strong>;
  if (mark === "em") return <em key={key}>{content}</em>;
  if (mark === "underline") return <span key={key} className="underline underline-offset-4">{content}</span>;
  if (mark === "strike-through" || mark === "strike") return <s key={key}>{content}</s>;
  if (mark === "code") {
    return (
      <code key={key} className="rounded bg-v3-sheet px-1.5 py-0.5 font-mono text-[0.88em]">
        {content}
      </code>
    );
  }

  const def = block.markDefs?.find((d) => d._key === mark);
  if (def && linkMarkTypes.has(def._type) && def.href) {
    const newTab = def.blank ?? def.href.startsWith("http");
    return (
      <a
        key={key}
        href={def.href}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noreferrer" : undefined}
        className="text-v3-violet underline decoration-v3-violet/40 decoration-1 underline-offset-[3px] transition-colors hover:decoration-v3-violet"
      >
        {content}
      </a>
    );
  }
  return <span key={key}>{content}</span>;
};

const renderChildren = (block: SanityPortableTextBlock) =>
  block.children?.map((child) =>
    (child.marks ?? []).reduce<ReactNode>(
      (content, mark) => renderMark(content, mark, block, child._key),
      <span key={`${child._key}-text`}>{textWithLineBreaks(child.text)}</span>,
    ),
  ) ?? null;

const renderBlock = (block: SanityPortableTextBlock) => {
  const key = block._key;

  if (block._type === "image" && block.url) {
    return (
      <figure key={key} className="my-4">
        <img src={block.url} alt={block.alt ?? ""} loading="lazy" className="h-auto w-full rounded-[16px] bg-v3-sheet" />
        {block.caption && <figcaption className="mt-3 text-[14px] text-v3-label">{block.caption}</figcaption>}
      </figure>
    );
  }

  if (block._type === "code" || block.style === "code") {
    const code = block.code ?? block.children?.map((c) => c.text ?? "").join("") ?? "";
    return (
      <pre key={key} className="overflow-x-auto rounded-[16px] bg-v3-sheet p-5 text-[14px] leading-7">
        <code>{code}</code>
      </pre>
    );
  }

  const children = renderChildren(block);

  switch (block.style) {
    case "h1":
    case "h2":
      return (
        <h2 key={key} className="pt-8 text-[clamp(26px,2.4vw,34px)] font-normal leading-[1.1] tracking-[-0.03em] text-v3-ink">
          {children}
        </h2>
      );
    case "h3":
      return (
        <h3 key={key} className="pt-4 text-[21px] font-medium leading-snug tracking-[-0.015em] text-v3-ink">
          {children}
        </h3>
      );
    case "h4":
    case "h5":
    case "h6":
      return (
        <h4 key={key} className="pt-2 text-[13px] uppercase tracking-[0.08em] text-v3-label">
          {children}
        </h4>
      );
    case "blockquote":
      return (
        <blockquote
          key={key}
          className="my-2 border-l-2 border-v3-violet pl-5 text-[clamp(20px,1.8vw,24px)] leading-snug tracking-[-0.015em] text-v3-ink"
        >
          {children}
        </blockquote>
      );
    default:
      return <p key={key}>{children}</p>;
  }
};

const PortableText = ({ blocks }: { blocks: SanityPortableTextBlock[] }) => {
  const out: ReactNode[] = [];

  for (let i = 0; i < blocks.length; i += 1) {
    const block = blocks[i];
    if (!block.listItem) {
      out.push(renderBlock(block));
      continue;
    }

    // Consecutive list items of one kind and level become one list.
    const kind = block.listItem;
    const level = block.level ?? 1;
    const items: SanityPortableTextBlock[] = [];
    while (blocks[i]?.listItem === kind && (blocks[i]?.level ?? 1) === level) {
      items.push(blocks[i]);
      i += 1;
    }
    i -= 1;

    const numbered = kind === "number";
    const List = numbered ? "ol" : "ul";
    out.push(
      <List key={`${block._key}-list`} role="list" className={`flex flex-col gap-3 ${level > 1 ? "pl-6" : ""}`}>
        {items.map((item, n) => (
          <li key={item._key} className="grid grid-cols-[1.8rem_1fr]">
            <span aria-hidden className={numbered ? "text-[14px] tabular-nums leading-[1.9] text-v3-label" : "text-v3-violet"}>
              {numbered ? String(n + 1).padStart(2, "0") : "→"}
            </span>
            <span>{renderChildren(item)}</span>
          </li>
        ))}
      </List>,
    );
  }

  return <div className="flex flex-col gap-6 text-[18px] leading-[1.7] text-v3-ink/85">{out}</div>;
};

export default PortableText;
