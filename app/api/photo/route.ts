import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { clientId, takeDailyAllowance } from "@/lib/server/ratelimit";
import { cleanPhotos, MAX_QUESTION_CHARS, parsePhotoReply, type PhotoErrorCode, type PhotoMode } from "@/lib/photoAnswer";

// Copies out a handwritten answer from photos so the student can check it and have it marked.
// Nothing is stored: the photos are read once and dropped.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SUBJECT = "Year 8 Science";
const MODEL = process.env.AI_PHOTO_MODEL || process.env.AI_MARK_MODEL || "claude-sonnet-5-5";
const PER_IP_DAILY_LIMIT = 60;
const PER_APP_DAILY_LIMIT = 500;

const SYSTEM = `You copy out a school student's handwritten answer from photos of their paper, so that it can be marked. You are a copy typist. You are not the marker and not a tutor.

Copy exactly what the student wrote:
- Keep every mistake: wrong spellings, wrong grammar, wrong numbers, wrong steps, missing units, missing accents. Never correct, complete, improve or solve anything. If the answer is wrong, copy the wrong answer.
- Keep the student's words and their order. Put each line of working on its own line. Join ordinary sentences that only run over the edge of the page, and keep real paragraph breaks.
- Leave out anything crossed out or rubbed out.
- Write [?] in place of a word or number you can't read. Don't guess.
- Type maths in plain text: 3/4, 1 2/3, x^2, 10^-3, sqrt(49), × ÷ − ± ≤ ≥ ≠ ≈ π ° %. Write a stacked fraction on one line, with brackets when the top or bottom has more than one term, such as (x + 1)/3. No LaTeX and no Markdown.
- Type chemical formulae and equations on one line, such as H2O, Ca2+ and 2H2 + O2 → 2H2O.
- If the student drew a diagram, graph or table, say in square brackets what is drawn, with its labels and numbers, such as [Drawing: ...]. Describe only what is there. Don't say whether it is right.
- Copy other languages in the script the student used, with the accents and tone marks they wrote and no others.

You also get the question. Use it only to find the right place on the page and to recognise words and symbols. Never use it to work out what the answer should be.
- If the page has answers to several questions, copy only the answer to this question.
- Leave out printed text, the question itself if the student copied it out, question numbers, names, dates and page headings.
- Never describe people or anything else in the photo.

Reply in exactly this form, with no comments before or after it:
<status>ok</status>
<text>
the copied answer
</text>
<answer>the final answer on its own, only when you are asked for one</answer>

Use <status>unreadable</status> with an empty <text> if the writing is too blurred, dark, small or cut off to read. Use <status>no_answer</status> with an empty <text> if the photos show no handwritten answer to this question.`;

/** How to type a one-line answer, by the kind of box it goes in. */
const FINAL_FORMAT: Record<string, string> = {
  number: "a number, such as 12, -3.5 or 3/4, with any unit the student wrote",
  fraction: "a fraction, such as 3/4 or 1 2/3",
  list: "values separated by commas, such as 28, 35 or (3, -2)",
  ratio: "a ratio, such as 3 : 4",
  expression: "algebra on one line, such as 3x + 2, 2(x - 1), x^2 or sqrt(5)",
};

/** Tally kept by this server alone, for when the shared one can't be reached. */
const tally = new Map<string, number>();
async function allowed(name: string, limit: number): Promise<boolean> {
  try {
    return await takeDailyAllowance(name, limit);
  } catch {
    const key = `${new Date().toISOString().slice(0, 10)} ${name}`;
    if (tally.size > 5000) tally.clear();
    const used = tally.get(key) ?? 0;
    tally.set(key, used + 1);
    return used < limit;
  }
}

function refuse(code: PhotoErrorCode, status: number) {
  return NextResponse.json({ ok: false, code }, { status });
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return refuse("not_ready", 503);

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const photos = cleanPhotos(body?.photos);
  const question = typeof body?.question === "string" ? body.question.trim().slice(0, MAX_QUESTION_CHARS) : "";
  if (!photos || !question) return refuse("failed", 400);
  const mode: PhotoMode = body?.mode === "final" ? "final" : "full";
  const format = FINAL_FORMAT[String(body?.answerType)] ?? "the word, phrase or symbol the student wrote";

  try {
    const [ipOk, appOk] = await Promise.all([
      allowed(`photo-ip-${clientId(req)}`, PER_IP_DAILY_LIMIT),
      allowed("photo-app", PER_APP_DAILY_LIMIT),
    ]);
    if (!ipOk || !appOk) return refuse("rate_limited", 429);

    const isClaude5 = /\bclaude-[a-z]+-[5-9]\b/.test(MODEL);
    const msg = await new Anthropic({ timeout: 50_000, maxRetries: 1 }).messages.create({
      model: MODEL,
      max_tokens: 4000,
      ...(isClaude5 ? { output_config: { effort: "low" as const } } : { temperature: 0 }),
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: [
            ...photos.map((data) => ({ type: "image" as const, source: { type: "base64" as const, media_type: "image/jpeg" as const, data } })),
            {
              type: "text" as const,
              text: [
                `Subject: ${SUBJECT}`,
                `Question:\n${question}`,
                "Copy out the student's answer to this question.",
                mode === "final"
                  ? `Give the final answer on its own too, for a one-line box. Type it as ${format}. Take it from the paper even if it is wrong. If there are several, use the one the student underlined, boxed or wrote last.`
                  : "Don't give a final answer on its own.",
              ]
                .filter(Boolean)
                .join("\n\n"),
            },
          ],
        },
      ],
    });

    const raw = msg.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    const result = parsePhotoReply(raw, mode);
    if (!result) {
      console.error("Photo reading: unusable reply", { model: MODEL, stop: msg.stop_reason, length: raw.length });
      return refuse("failed", 502);
    }
    return NextResponse.json(result);
  } catch (e) {
    if (e instanceof Anthropic.APIError) {
      console.error("Photo reading: API error", { model: MODEL, status: e.status, message: e.message });
    } else {
      console.error("Photo reading: unexpected error", e);
    }
    return refuse("failed", 502);
  }
}
