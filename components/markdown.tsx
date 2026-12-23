import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Small Markdown renderer for blog posts: ## and ### headings, paragraphs,
 * - and 1. lists, > callouts, | tables, **bold**, *italic* and [links](/x).
 */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) {
      out.push(<strong key={k++} className="font-semibold text-ink">{t.slice(2, -2)}</strong>);
    } else if (t.startsWith("[")) {
      const lm = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      const href = lm[2];
      const cls = "text-navy underline underline-offset-4 hover:text-navy-light";
      out.push(
        href.startsWith("/") ? (
          <Link key={k++} href={href} className={cls}>{lm[1]}</Link>
        ) : (
          <a key={k++} href={href} className={cls} target="_blank" rel="noopener noreferrer">{lm[1]}</a>
        )
      );
    } else {
      out.push(<em key={k++}>{t.slice(1, -1)}</em>);
    }
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function Markdown({ source }: { source: string }) {
  const blocks = source.split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, i) => {
        const b = block.trim();
        const lines = b.split("\n");
        if (b.startsWith("### ")) {
          return <h3 key={i} className="mt-10 font-serif text-2xl tracking-tight text-ink">{inline(b.slice(4))}</h3>;
        }
        if (b.startsWith("## ")) {
          const t = b.slice(3);
          return (
            <h2 key={i} id={slugify(t)} className="mt-14 scroll-mt-28 font-serif text-3xl tracking-tight text-ink md:text-[2.1rem]">
              {inline(t)}
            </h2>
          );
        }
        if (lines.every((l) => /^- /.test(l))) {
          return (
            <ul key={i} className="mt-5 space-y-2.5 pl-1">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3 leading-relaxed text-ink-soft">
                  <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  <span>{inline(l.slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\. /.test(l))) {
          return (
            <ol key={i} className="mt-5 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-navy">
              {lines.map((l, j) => (
                <li key={j} className="pl-1 leading-relaxed text-ink-soft">{inline(l.replace(/^\d+\. /, ""))}</li>
              ))}
            </ol>
          );
        }
        if (lines.every((l) => l.startsWith(">"))) {
          return (
            <aside key={i} className="mt-8 rounded-2xl border border-border bg-cream px-6 py-5 leading-relaxed text-ink">
              {lines.map((l, j) => (
                <Fragment key={j}>
                  {j > 0 && <br />}
                  {inline(l.replace(/^>\s?/, ""))}
                </Fragment>
              ))}
            </aside>
          );
        }
        if (lines.every((l) => l.startsWith("|"))) {
          const rows = lines
            .filter((l) => !/^\|[\s|:-]+\|$/.test(l))
            .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
          const [head, ...body] = rows;
          return (
            <div key={i} className="mt-6 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-cream">
                  <tr>{head.map((c, j) => <th key={j} className="px-4 py-3 font-semibold text-ink">{inline(c)}</th>)}</tr>
                </thead>
                <tbody>
                  {body.map((r, j) => (
                    <tr key={j} className="border-t border-border">
                      {r.map((c, n) => <td key={n} className="px-4 py-3 text-ink-soft">{inline(c)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={i} className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">{inline(lines.join(" "))}</p>;
      })}
    </>
  );
}
