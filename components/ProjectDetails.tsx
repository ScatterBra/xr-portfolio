import { isValidElement, type ReactNode } from "react";

type GalleryImage = {
  // Path under /public
  src: string;
  caption?: string;
};

// A nested array shares one row, side by side
type GalleryRow = GalleryImage | GalleryImage[];

// Paragraph content: plain text, or JSX when it needs a link or emphasis
type Text = string | ReactNode;

type Section = { text: Text; images: GalleryRow[] };

// A small uppercase label that opens a new part of the page
type Heading = { heading: string };

// Plain text, a heading, or a paragraph followed directly by its own images
type Paragraph = Text | Section | Heading;

function isSection(paragraph: Paragraph): paragraph is Section {
  return typeof paragraph === "object" && paragraph !== null && !isValidElement(paragraph) && "images" in paragraph;
}

function isHeading(paragraph: Paragraph): paragraph is Heading {
  return typeof paragraph === "object" && paragraph !== null && !isValidElement(paragraph) && "heading" in paragraph;
}

type ProjectDetailsProps = {
  // Shown above everything else, e.g. team, links and tags
  header?: ReactNode;
  paragraphs: Paragraph[];
  // Shown top to bottom after all the text
  images?: GalleryRow[];
};

type Block =
  | { kind: "heading"; text: string }
  | { kind: "text"; texts: Text[] }
  // A paragraph kept tight with its own images
  | { kind: "section"; text: Text; rows: GalleryRow[] }
  | { kind: "images"; rows: GalleryRow[] };

const PLACEHOLDER_COUNT = 3;

// Consecutive plain paragraphs share one text block; a paragraph with images forms its own section
function toBlocks(paragraphs: Paragraph[], images: GalleryRow[]): Block[] {
  const blocks: Block[] = [];
  const addText = (text: Text) => {
    const last = blocks[blocks.length - 1];
    if (last?.kind === "text") last.texts.push(text);
    else blocks.push({ kind: "text", texts: [text] });
  };
  for (const paragraph of paragraphs) {
    if (isHeading(paragraph)) {
      blocks.push({ kind: "heading", text: paragraph.heading });
    } else if (isSection(paragraph)) {
      blocks.push({ kind: "section", text: paragraph.text, rows: paragraph.images });
    } else {
      addText(paragraph);
    }
  }
  if (images.length > 0) blocks.push({ kind: "images", rows: images });
  return blocks;
}

function ImageRow({ row, eager }: { row: GalleryImage[]; eager: boolean }) {
  return (
    <div className="grid items-start gap-6 md:gap-8" style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}>
      {row.map(({ src, caption }) => (
        <figure key={src}>
          <img
            src={src}
            alt={caption ?? "Project detail"}
            // Images further down only load as the reader scrolls toward them
            loading={eager ? "eager" : "lazy"}
            className="w-full h-auto shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-xl lg:rounded-2xl"
          />
          {caption && (
            <figcaption className="mt-4 max-w-2xl text-xs md:text-sm text-black/60 leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>
              {caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

const textClass = "max-w-2xl text-base md:text-lg text-black/80 leading-relaxed";
const textStyle = { fontFamily: "var(--font-serif)" };

export default function ProjectDetails({ header, paragraphs, images = [] }: ProjectDetailsProps) {
  const blocks = toBlocks(paragraphs, images);
  const hasImages = blocks.some((block) => block.kind !== "text");
  let rowCount = 0;
  const renderRows = (rows: GalleryRow[]) =>
    rows.map((entry) => {
      const row = Array.isArray(entry) ? entry : [entry];
      return <ImageRow key={row[0].src} row={row} eager={rowCount++ === 0} />;
    });

  return (
    // The overlay's back button stays put; only this area scrolls
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-8 lg:px-12 pb-24 space-y-12 md:space-y-16">

        {header}

        {blocks.map((block, blockIndex) => {
          if (block.kind === "heading") {
            return (
              <div key={blockIndex} className="flex items-center gap-4 mb-6 md:mb-8">
                <h3 className="text-sm md:text-base uppercase tracking-[0.2em] text-black/50" style={{ fontFamily: "var(--font-jetbrains)" }}>
                  {block.text}
                </h3>
                <div className="h-[1px] flex-1 bg-black/15" />
              </div>
            );
          }
          if (block.kind === "text") {
            return (
              <div key={blockIndex} className={`${textClass} space-y-6`} style={textStyle}>
                {block.texts.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>
            );
          }
          if (block.kind === "section") {
            return (
              <div key={blockIndex} className="space-y-6 md:space-y-8">
                <p className={textClass} style={textStyle}>{block.text}</p>
                {renderRows(block.rows)}
              </div>
            );
          }
          return (
            <div key={blockIndex} className="space-y-12 md:space-y-16">
              {renderRows(block.rows)}
            </div>
          );
        })}

        {!hasImages &&
          Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
            <div
              key={index}
              className="w-full aspect-[4/3] rounded-xl lg:rounded-2xl border border-dashed border-black/20 bg-black/5 flex items-center justify-center text-black/40 text-sm uppercase tracking-widest"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Image coming soon
            </div>
          ))}

      </div>
    </div>
  );
}
