import type { ReactNode } from 'react';

// A small Markdown renderer for replies: paragraphs, lists, headings, code,
// bold, italic and links. It builds React elements (never HTML strings), so
// message text can't inject markup.

const INLINE_PATTERN =
  /(`[^`\n]+`)|(\*\*[^*\n]+\*\*|__[^_\n]+__)|(\[[^\]\n]+\]\((?:https?:\/\/|mailto:)[^\s)]+\))|(https?:\/\/[^\s<>"')]+[^\s<>"').,;:!?])|(\*[^*\s][^*\n]*\*|\b_[^_\s][^_\n]*_\b)/g;

const LINK_CLASS = 'underline underline-offset-2 break-words hover:opacity-80';

function link(href: string, children: ReactNode, key: number) {
  return (
    <a
      key={key}
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={LINK_CLASS}
    >
      {children}
    </a>
  );
}

function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(INLINE_PATTERN)) {
    const [token, code, bold, mdLink, url, italic] = match;
    const index = match.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    last = index + token.length;

    if (code) {
      out.push(
        <code
          key={key++}
          className="px-1 py-0.5 rounded bg-black/[0.06] font-mono text-[0.85em]"
        >
          {code.slice(1, -1)}
        </code>
      );
    } else if (bold) {
      out.push(
        <strong key={key++} className="font-semibold">
          {renderInline(bold.slice(2, -2))}
        </strong>
      );
    } else if (mdLink) {
      const split = mdLink.indexOf('](');
      out.push(link(mdLink.slice(split + 2, -1), mdLink.slice(1, split), key++));
    } else if (url) {
      out.push(link(url, url, key++));
    } else if (italic) {
      out.push(<em key={key++}>{renderInline(italic.slice(1, -1))}</em>);
    }
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block =
  | { kind: 'p'; lines: string[] }
  | { kind: 'h'; text: string }
  | { kind: 'ul' | 'ol'; items: string[]; start: number }
  | { kind: 'code'; text: string };

const UL_ITEM = /^\s*[-*•]\s+(.*)$/;
const OL_ITEM = /^\s*(\d+)[.)]\s+(.*)$/;
const HEADING = /^\s*#{1,6}\s+(.*)$/;

function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        body.push(lines[i++]);
      }
      i++; // closing fence
      blocks.push({ kind: 'code', text: body.join('\n') });
      continue;
    }
    if (!line.trim()) {
      i++;
      continue;
    }
    const heading = line.match(HEADING);
    if (heading) {
      blocks.push({ kind: 'h', text: heading[1] });
      i++;
      continue;
    }
    if (UL_ITEM.test(line) || OL_ITEM.test(line)) {
      const ordered = !UL_ITEM.test(line);
      const pattern = ordered ? OL_ITEM : UL_ITEM;
      const start = ordered ? Number(line.match(OL_ITEM)?.[1] ?? 1) : 1;
      const items: string[] = [];
      while (i < lines.length && pattern.test(lines[i])) {
        const m = lines[i].match(pattern)!;
        items.push(ordered ? m[2] : m[1]);
        i++;
        // Indented continuation lines belong to the item
        while (
          i < lines.length &&
          /^\s{2,}\S/.test(lines[i]) &&
          !UL_ITEM.test(lines[i]) &&
          !OL_ITEM.test(lines[i])
        ) {
          items[items.length - 1] += ' ' + lines[i].trim();
          i++;
        }
      }
      blocks.push({ kind: ordered ? 'ol' : 'ul', items, start });
      continue;
    }
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !HEADING.test(lines[i]) &&
      !UL_ITEM.test(lines[i]) &&
      !OL_ITEM.test(lines[i])
    ) {
      para.push(lines[i++]);
    }
    blocks.push({ kind: 'p', lines: para });
  }
  return blocks;
}

/** One line of text with inline formatting and links, no blocks */
export function InlineText({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}

export function Markdown({ text }: { text: string }) {
  const blocks = parseBlocks(text);
  return (
    <div className="space-y-2">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'h':
            return (
              <p key={i} className="font-semibold">
                {renderInline(block.text)}
              </p>
            );
          case 'code':
            return (
              <pre
                key={i}
                className="p-2 rounded-lg bg-black/[0.06] font-mono text-xs overflow-x-auto whitespace-pre"
              >
                {block.text}
              </pre>
            );
          case 'ul':
            return (
              <ul key={i} className="list-disc pl-5 space-y-1">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol
                key={i}
                start={block.start}
                className="list-decimal pl-5 space-y-1"
              >
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ol>
            );
          default:
            return (
              <p key={i} className="whitespace-pre-wrap">
                {block.lines.map((l, j) => (
                  <span key={j}>
                    {j > 0 && '\n'}
                    {renderInline(l)}
                  </span>
                ))}
              </p>
            );
        }
      })}
    </div>
  );
}
