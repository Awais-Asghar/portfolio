import { NextResponse } from "next/server";
import { z } from "zod";
import { buildSystemPrompt } from "@/data/chat-knowledge";
import { profile } from "@/data/profile";
import { contactSchema, sendContactEmail } from "@/lib/email";
import { chatTools, createStream, drainStream, getGroq, MODEL_CANDIDATES, type Msg } from "@/lib/groq";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_TURNS = 4;
const MAX_CHARS = 2000;

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(MAX_CHARS * 4),
      }),
    )
    .min(1)
    .max(40),
});

export async function POST(req: Request) {
  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json({ error: "Chat is not configured." }, { status: 503 });
  }

  const ip = clientIp(req);
  const limit = rateLimit(`chat:${ip}`, 30, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many messages. Please wait a moment." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let parsed;
  try {
    parsed = bodySchema.safeParse(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const recent = parsed.data.messages.slice(-MAX_TURNS * 2);
  // Replies run long. Older ones only need their gist, or the history eats the model's per-minute quota.
  const history: Msg[] = recent.map((m, i) => ({
    role: m.role,
    content: m.content.slice(0, m.role === "assistant" && i < recent.length - 2 ? 600 : MAX_CHARS),
  }));

  const focus = history
    .filter((m) => m.role === "user")
    .slice(-2)
    .map((m) => (typeof m.content === "string" ? m.content : ""))
    .join(" ");
  const messages: Msg[] = [{ role: "system", content: buildSystemPrompt(siteUrl, focus) }, ...history];
  // With the x-debug header the failure text includes the upstream error (never the key).
  const debug = req.headers.get("x-debug") === "1";
  const groq = getGroq();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const write = (s: string) => controller.enqueue(encoder.encode(s));
      try {
        // Pass 1: stream the answer; watch for a tool call.
        const { stream: first } = await createStream(
          groq,
          {
            messages,
            tools: chatTools,
            tool_choice: "auto",
            temperature: 0.2, // higher and it filled long answers with invented features and plans
            max_completion_tokens: 1200, // room for a 20-line answer plus the hidden reasoning
            reasoning_effort: "low",
            include_reasoning: false,
            stream: true,
          },
          MODEL_CANDIDATES[0],
        );
        let wroteText = false;
        const { toolCalls } = await drainStream(first, (t) => {
          wroteText = true;
          write(t);
        });
        if (toolCalls.length === 0) return controller.close();

        // Execute the tool, then reply deterministically. A second model pass
        // with the tool result took 40s+ to start on Groq (2026-09), so the
        // confirmation is written here instead.
        const outcomes: { ok: boolean; error?: string }[] = [];
        for (const t of toolCalls) {
          if (t.name !== "send_message_to_awais") {
            outcomes.push({ ok: false, error: "Unknown tool" });
            continue;
          }
          let input: unknown = {};
          try {
            input = JSON.parse(t.args || "{}");
          } catch {}
          const valid = contactSchema.safeParse(input);
          if (!valid.success) {
            outcomes.push({ ok: false, error: valid.error.issues[0]?.message ?? "Invalid input" });
            continue;
          }
          const sent = await sendContactEmail(valid.data, "chat");
          outcomes.push(
            sent.ok
              ? { ok: true }
              : { ok: false, error: sent.reason === "unconfigured" ? "email delivery is not configured on this site yet" : "delivery failed" },
          );
        }
        const failed = outcomes.find((o) => !o.ok);
        if (wroteText) write("\n\n");
        write(
          failed
            ? `Sorry, I could not deliver that message (${failed.error}). You can email Awais directly at ${profile.email}.`
            : "Done. Your message is in Awais's inbox and he usually replies within a day. Happy to answer anything else about his work.",
        );
        controller.close();
      } catch (err) {
        console.error("chat error", err);
        const status = (err as { status?: number })?.status;
        write(
          status === 429
            ? "\n\nI'm getting a lot of questions right now and my free quota is briefly used up. Please try again in a minute, or email Awais directly."
            : "\n\nSorry, something went wrong on my side. You can email Awais directly instead.",
        );
        if (debug) write(`\n[debug] ${err instanceof Error ? err.message : String(err)}`);
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
