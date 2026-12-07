import fs from "fs";
import path from "path";
import type { ReactNode } from "react";

/* Renders a privacy policy kept as a verbatim Markdown copy under
   src/content/policies. MDX here has no GFM tables, and the policies are
   mostly tables, so this reads the small subset they use: headings, rules,
   paragraphs, flat lists, pipe tables, fenced code, and inline code, links,
   bold, italics and bare https URLs. Anything outside that subset, and any
   unresolved placeholder, throws, so a bad copy fails `next build` instead of
   publishing a policy that says something other than its source. */

const PLACEHOLDER = /\{\{[^}]*\}\}|\bYOUR_[A-Z_]+\b|\bTODO\b|\bTBD\b/;

type Block =
  | { kind: "h"; level: number; text: string }
  | { kind: "hr" }
  | { kind: "p"; lines: string[] }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "code"; text: string };

export function loadPolicy(file: string): string {
  const raw = fs.readFileSync(path.join(process.cwd(), "src/content/policies", file), "utf-8");
  const body = raw.replace(/^<!--[\s\S]*?-->\r?\n/, "");
  const hit = body.match(PLACEHOLDER);
  if (hit) throw new Error(`${file}: unresolved placeholder "${hit[0]}"`);
  return body;
}

const LIST_ITEM = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
const isTableLine = (l: string) => l.trimStart().startsWith("|");
const isTableSep = (l: string) => /^\s*\|(\s*:?-{3,}:?\s*\|)+\s*$/.test(l);
const startsBlock = (l: string) =>
  /^#{1,6}\s/.test(l) || /^---\s*$/.test(l) || l.startsWith("```") || LIST_ITEM.test(l) || isTableLine(l);

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"));
}

function parseBlocks(src: string, file: string): Block[] {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      blocks.push({ kind: "h", level: heading[1].length, text: heading[2].trim() });
      i++;
    } else if (/^---\s*$/.test(line)) {
      blocks.push({ kind: "hr" });
      i++;
    } else if (line.startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      if (i >= lines.length) throw new Error(`${file}: unclosed code fence`);
      i++;
      blocks.push({ kind: "code", text: code.join("\n") });
    } else if (isTableLine(line)) {
      if (!isTableSep(lines[i + 1] ?? "")) throw new Error(`${file}:${i + 1}: table without a separator row`);
      const head = splitRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && isTableLine(lines[i])) {
        const row = splitRow(lines[i]);
        if (row.length !== head.length) {
          throw new Error(`${file}:${i + 1}: table row has ${row.length} cells, header has ${head.length}`);
        }
        rows.push(row);
        i++;
      }
      blocks.push({ kind: "table", head, rows });
    } else if (LIST_ITEM.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length) {
        const item = lines[i].match(LIST_ITEM);
        if (item && item[1].length === 0) {
          items.push(item[3]);
        } else if (items.length && lines[i].trim() && /^\s+/.test(lines[i]) && !item) {
          items[items.length - 1] += " " + lines[i].trim();
        } else if (item) {
          throw new Error(`${file}:${i + 1}: nested lists are not supported`);
        } else {
          break;
        }
        i++;
      }
      blocks.push({ kind: "list", ordered, items });
    } else if (/^\s*(>|<)/.test(line)) {
      throw new Error(`${file}:${i + 1}: blockquotes and raw HTML are not supported`);
    } else {
      const para: string[] = [];
      while (i < lines.length && lines[i].trim() && !startsBlock(lines[i])) para.push(lines[i++].trim());
      blocks.push({ kind: "p", lines: para });
    }
  }
  return blocks;
}

const INLINE =
  /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*((?:[^*]|\*[^*\s][^*]*?\*)+?)\*\*|\*([^*\s][^*]*?)\*|(https:\/\/[^\s<>()]*[^\s<>().,;:!?*])/;

function inline(text: string, key = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = text;
  let n = 0;
  while (rest) {
    const m = rest.match(INLINE);
    if (!m || m.index === undefined) {
      out.push(rest);
      break;
    }
    if (m.index > 0) out.push(rest.slice(0, m.index));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) out.push(<code key={k}>{m[1]}</code>);
    else if (m[2] !== undefined) out.push(<a key={k} href={m[3]}>{inline(m[2], k)}</a>);
    else if (m[4] !== undefined) out.push(<strong key={k}>{inline(m[4], k)}</strong>);
    else if (m[5] !== undefined) out.push(<em key={k}>{inline(m[5], k)}</em>);
    else out.push(<a key={k} href={m[6]}>{m[6]}</a>);
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[`*]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* A paragraph made only of "**Effective date:** …" / "Publisher: …" entries
   (each possibly wrapped onto further lines) shows one entry per line; any
   other paragraph wraps like Markdown. */
const LABEL_LINE = /^(\*\*[^*]{1,40}:\*\*|[A-Z][A-Za-z ]{0,30}:)\s/;

export function PolicyDocument({ source, file }: { source: string; file: string }) {
  const blocks = parseBlocks(source, file);
  return (
    <div className="prose-content" style={{ maxWidth: "none" }}>
      {blocks.map((b, idx) => {
        const k = `b${idx}`;
        switch (b.kind) {
          case "h": {
            const Tag = (`h${Math.min(b.level, 4)}` as "h1" | "h2" | "h3" | "h4");
            return (
              <Tag key={k} id={b.level > 1 ? slug(b.text) : undefined}>
                {inline(b.text, k)}
              </Tag>
            );
          }
          case "hr":
            return <hr key={k} className="my-10 border-[var(--border)]" />;
          case "code":
            return (
              <pre key={k}>
                <code>{b.text}</code>
              </pre>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={k} className={b.ordered ? "list-decimal" : "list-disc"}>
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it, `${k}-${j}`)}</li>
                ))}
              </Tag>
            );
          }
          case "table":
            return (
              <div key={k} className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      {b.head.map((c, j) => (
                        <th key={j} scope="col">{inline(c, `${k}-h${j}`)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, x) => (
                          <td key={x} className="align-top">{inline(c, `${k}-${j}-${x}`)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "p": {
            const entries: string[] = [];
            for (const l of b.lines) {
              if (LABEL_LINE.test(l) || !entries.length) entries.push(l);
              else entries[entries.length - 1] += " " + l;
            }
            const labelled = entries.filter((e) => LABEL_LINE.test(e)).length;
            if (LABEL_LINE.test(b.lines[0]) && labelled === entries.length && labelled > 1) {
              return (
                <p key={k}>
                  {entries.map((l, j) => (
                    <span key={j} className="block">{inline(l, `${k}-${j}`)}</span>
                  ))}
                </p>
              );
            }
            return <p key={k}>{inline(b.lines.join(" "), k)}</p>;
          }
        }
      })}
    </div>
  );
}
