import React from "react";

// A tiny, safe markdown renderer. Supports:
//   **bold**, *italic*, `code`
//   paragraphs separated by blank lines, single line breaks kept (poems, scripts)
//   "- " bullet lists and "1. " numbered lists, also straight after a lead-in line
// It never uses dangerouslySetInnerHTML, so authored content can't inject HTML.

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Tokenise on **bold**, *italic*, `code`
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = text.split(regex);
  parts.forEach((part, i) => {
    if (!part) return;
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      nodes.push(<strong key={key} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>);
    } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      nodes.push(
        <code key={key} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-pink-700">
          {part.slice(1, -1)}
        </code>,
      );
    } else if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      nodes.push(<em key={key} className="italic">{part.slice(1, -1)}</em>);
    } else {
      nodes.push(<React.Fragment key={key}>{part}</React.Fragment>);
    }
  });
  return nodes;
}

/** Inline only: **bold**, *italic* and `code` inside a line of text the caller lays out. */
export function InlineMd({ text }: { text: string }) {
  return <>{renderInline(text, "i")}</>;
}

type Run = { kind: "ul" | "ol" | "p"; lines: string[]; start: number };

const BULLET = /^\s*[-•]\s+/;
const NUMBERED = /^\s*(\d+)[.)]\s+/;

/** Split one block into runs, so "Lead-in:\n- a\n- b" becomes a paragraph and then a list. */
function toRuns(block: string): Run[] {
  const runs: Run[] = [];
  for (const line of block.split("\n")) {
    const num = line.match(NUMBERED);
    const kind: Run["kind"] = BULLET.test(line) ? "ul" : num ? "ol" : "p";
    const text = kind === "ul" ? line.replace(BULLET, "") : kind === "ol" ? line.replace(NUMBERED, "") : line;
    const last = runs[runs.length - 1];
    if (last && last.kind === kind) last.lines.push(text);
    else runs.push({ kind, lines: [text], start: num ? Number(num[1]) : 1 });
  }
  return runs;
}

export function MarkdownLite({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <div className={`space-y-3 leading-relaxed text-slate-700 ${className}`}>
      {blocks.map((block, bi) => (
        <React.Fragment key={bi}>
          {toRuns(block).map((run, ri) => {
            const key = `${bi}-${ri}`;
            if (run.kind === "ul") {
              return (
                <ul key={key} className="ml-1 space-y-1.5">
                  {run.lines.map((l, li) => (
                    <li key={li} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      <span className="min-w-0">{renderInline(l, `${key}-${li}`)}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (run.kind === "ol") {
              return (
                <ol key={key} className="ml-1 space-y-1.5">
                  {run.lines.map((l, li) => (
                    <li key={li} className="flex gap-2">
                      <span className="shrink-0 font-semibold text-indigo-500">{run.start + li}.</span>
                      <span className="min-w-0">{renderInline(l, `${key}-${li}`)}</span>
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <p key={key}>
                {run.lines.map((l, li) => (
                  <React.Fragment key={li}>
                    {li > 0 && <br />}
                    {renderInline(l, `${key}-${li}`)}
                  </React.Fragment>
                ))}
              </p>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}
