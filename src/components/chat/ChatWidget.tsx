"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type FormEvent, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowUp, Mic, Square, Trash2, X } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { HoldToConfirm } from "@/components/ui/effects";

type Role = "user" | "assistant";
interface Msg {
  id: string;
  role: Role;
  content: string;
}

/** What recruiters usually ask about a candidate first: who, why him, skills, experience, work, availability. */
const suggestions = [
  "Tell me about Awais",
  "Why should we hire him?",
  "What are his strongest skills?",
  "What work experience does he have?",
  "What are his best projects?",
  "Is he open to new roles, and how do I reach him?",
];

/** Button under an answer that links to a project. The system prompt answers it in full. */
const DETAILS_ASK = "Tell me everything about ";

/** Titles of the projects an answer links to (three at most). */
function linkedProjects(text: string, titles: Record<string, string>) {
  const slugs = [...text.matchAll(/\/projects\/([a-z0-9-]+)/g)].map((m) => m[1]);
  return [...new Set(slugs)].flatMap((s) => titles[s] ?? []).slice(0, 3);
}

const greeting: Msg = {
  id: "greet",
  role: "assistant",
  content: `Hi, I'm ${profile.firstName}'s assistant. Ask me about his projects, research, skills or background. I can also pass a message straight to his inbox.`,
};

/** The chat is kept in the visitor's own browser, so it is still there when they come back. */
const STORE = "awais-chat";

function loadChat(): Msg[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORE) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((m: Msg) => typeof m?.content === "string" && (m.role === "user" || m.role === "assistant"));
  } catch {
    return []; // storage blocked or edited by hand
  }
}

/** The model likes typographic dashes; plain punctuation reads more naturally. Applied to the accumulated text so streaming chunk boundaries do not matter. */
function humanize(s: string) {
  return s
    .replace(/<(https?:\/\/[^\s<>]+)>/g, "$1") // "<url>" would otherwise keep the ">" inside the link
    .replace(/‑/g, "-")
    .replace(/(\d)\s*–\s*(\d)/g, "$1-$2")
    .replace(/\s*[–—―]\s*/g, ", ")
    .replace(/,\s*,/g, ",");
}

/** Message box grows to about nine lines before it starts scrolling. */
const INPUT_MAX_PX = 200;

/** Hides a link or bold marker that has not finished arriving. */
function withoutHalfMarkup(s: string) {
  const t = s.replace(/\[[^\]]*\]?(\([^)]*)?$/, "");
  return (t.match(/\*\*/g)?.length ?? 0) % 2 ? t.replace(/\*\*(?![\s\S]*\*\*)/, "") : t;
}

/**
 * Groq writes a whole answer in under half a second, so it seems to land at once.
 * Paint it word by word instead; all at once for reduced motion or a hidden tab.
 */
async function typeOut(
  text: () => string,
  received: () => boolean,
  signal: AbortSignal,
  instant: boolean,
  paint: (shown: string) => void,
) {
  let at = 0;
  while (!signal.aborted && (!received() || at < text().length)) {
    await new Promise((r) => setTimeout(r, 30));
    const all = text();
    if (signal.aborted || at >= all.length) continue;
    // Bigger steps while far behind, so long answers do not drag.
    const space = all.indexOf(" ", at + Math.ceil((all.length - at) / 50));
    at = instant || document.hidden || space === -1 ? all.length : space;
    paint(withoutHalfMarkup(all.slice(0, at)));
  }
  if (!signal.aborted && text()) paint(text());
}

/**
 * Opens the chat in its own tab, reusing that tab next time; the saved history carries the conversation over.
 * A link rather than window.open: Chrome can refuse window.open even on a real click while letting a link through.
 */
function openChatTab() {
  Object.assign(document.createElement("a"), { href: "/chat", target: "ask-awais" }).click();
}

/** Site links open in the same tab, except from the chat tab, where that would drop the conversation. */
function opensHere(href: string) {
  return typeof window !== "undefined" && href.startsWith(window.location.origin) && window.location.pathname !== "/chat";
}

/** The browser's speech-to-text, which TypeScript's DOM types do not cover yet. */
interface Recognition {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

/** Undefined where the browser has no speech recognition (Firefox), so the mic button is left out. */
function recognitionClass() {
  const w = window as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

const noSubscribe = () => () => {};

/** The chat's own mark, with its inverted twin for the dark theme. */
function BotLogo({ size = 40 }: { size?: number }) {
  return (
    <>
      <Image src="/images/chat-logo.png" alt="" width={size} height={size} className="shrink-0 rounded-full dark:hidden" />
      <Image src="/images/chat-logo-dark.png" alt="" width={size} height={size} className="hidden shrink-0 rounded-full dark:block" />
    </>
  );
}

/** Where the profile page sends people. */
const profileLinks = [
  ["View resume", "/resume"],
  ["All projects", "/projects"],
  ["Contact Awais", "/#contact"],
];

/** The assistant's contact page, opened from the header the way a chat app does it. */
function Profile({ status, wide }: { status: string; wide: boolean }) {
  return (
    <div className="absolute inset-0 overflow-y-auto bg-paper-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className={cn("space-y-3 pb-6", wide && "mx-auto max-w-3xl")}>
        <div className="flex flex-col items-center border-b border-rule bg-paper px-4 py-8">
          <BotLogo size={128} />
          <p className="mt-4 font-serif text-2xl">AI Assistant</p>
          <p className="text-sm text-muted">{status}</p>
        </div>
        <div className="border-y border-rule bg-paper px-4 py-4">
          <p className="text-xs text-muted">About</p>
          <p className="mt-1 text-sm leading-relaxed">
            I am {profile.firstName}&apos;s chatbot. Ask me about his projects, experience, skills and education, or let me pass him a
            message. I can make mistakes.
          </p>
        </div>
        <ul className="divide-y divide-rule border-y border-rule bg-paper text-sm">
          {profileLinks.map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" className="block px-4 py-3 hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="px-4 text-center text-xs text-muted">Your chat history is saved in this browser. Clear chat removes it.</p>
      </div>
    </div>
  );
}

let idCounter = 0;
const nextId = () => `m${Date.now()}_${idCounter++}`;

export function ChatWidget({ projectTitles }: { projectTitles: Record<string, string> }) {
  const router = useRouter();
  const standalone = usePathname() === "/chat";
  const [open, setOpen] = useState(false);
  const shown = standalone || open;
  const [messages, setMessages] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [inputScrolls, setInputScrolls] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const reduce = useReducedMotion();
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false); // false on the server and while hydrating
  const [restored, setRestored] = useState(false);
  const canSpeak = inBrowser && Boolean(recognitionClass());
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState("");
  const micRef = useRef<Recognition | null>(null);
  const [info, setInfo] = useState(false); // the profile page is showing
  const status = unavailable ? "offline" : busy ? "typing…" : "online";

  // Once, straight after hydration: the server render cannot see the visitor's storage.
  if (inBrowser && !restored) {
    setRestored(true);
    const saved = loadChat();
    if (saved.length) setMessages([greeting, ...saved]);
  }

  useEffect(() => {
    if (messages.length === 1) return; // nothing said yet; "Clear chat" removes the saved copy itself
    try {
      localStorage.setItem(STORE, JSON.stringify(messages.slice(1).filter((m) => m.content).slice(-100)));
    } catch {} // storage full or blocked: the chat still works, it is just not kept
  }, [messages]);

  // Closing the panel, by any route, turns the microphone off.
  useEffect(() => {
    if (!shown) micRef.current?.abort();
  }, [shown]);

  // Speech goes into the message box, not straight out, so a misheard word can be fixed first.
  function toggleMic() {
    if (micRef.current) return micRef.current.stop();
    const Mic = recognitionClass();
    if (!Mic) return;
    const mic = new Mic();
    const typed = input.trim();
    mic.lang = navigator.language;
    mic.interimResults = true;
    mic.onresult = (e) => {
      const said = Array.from(e.results, (r) => r[0].transcript).join("");
      setInput(typed ? `${typed} ${said}` : said);
    };
    mic.onerror = (e) => {
      if (e.error === "aborted") return;
      setMicError(
        e.error === "not-allowed"
          ? "Allow the microphone to use voice."
          : e.error === "no-speech"
            ? "I did not hear anything. Tap the mic and try again."
            : "Voice did not work here. Please type instead.",
      );
    };
    mic.onend = () => {
      micRef.current = null;
      setListening(false);
      inputRef.current?.focus();
    };
    setMicError("");
    micRef.current = mic;
    setListening(true);
    mic.start();
  }

  // Grow the message box with its content (up to INPUT_MAX_PX), shrink it back after sending.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    const next = Math.min(el.scrollHeight, INPUT_MAX_PX);
    el.style.height = `${next}px`;
    setInputScrolls(el.scrollHeight > INPUT_MAX_PX);
  }, [input, shown]);

  const openChat = useCallback(() => {
    if (!standalone) openChatTab();
  }, [standalone]);

  useEffect(() => {
    window.addEventListener("open-chat", openChat);
    return () => window.removeEventListener("open-chat", openChat);
  }, [openChat]);

  useEffect(() => {
    if (!shown) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (info) setInfo(false);
      else setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [shown, info]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, shown, busy, reduce]);

  function close() {
    setInfo(false);
    if (!standalone) return setOpen(false);
    // A typed-in or bookmarked /chat cannot be closed by script, so go home instead.
    if (window.opener) window.close();
    else router.push("/");
  }

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || busy) return;
      micRef.current?.abort(); // or a late transcript would refill the box
      setMicError("");
      const userMsg: Msg = { id: nextId(), role: "user", content };
      // Only the last turns go to the server: it reads eight and rejects more than forty.
      const history = [...messages.filter((m) => m.id !== "greet"), userMsg].slice(-8);
      const assistantId = nextId();
      setMessages((m) => [...m, userMsg, { id: assistantId, role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
          signal: ctrl.signal,
        });
        if (res.status === 503) {
          setUnavailable(true);
          setMessages((m) =>
            m.map((x) =>
              x.id === assistantId
                ? { ...x, content: `The chat is not switched on yet. You can email Awais at ${profile.email}.` }
                : x,
            ),
          );
          return;
        }
        if (!res.ok || !res.body) {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          setMessages((m) =>
            m.map((x) => (x.id === assistantId ? { ...x, content: data.error ?? "Something went wrong. Try again." } : x)),
          );
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        let received = false;
        const typing = typeOut(
          () => acc,
          () => received,
          ctrl.signal,
          Boolean(reduce),
          (shownText) => setMessages((m) => m.map((x) => (x.id === assistantId ? { ...x, content: shownText } : x))),
        );
        try {
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            acc += decoder.decode(value, { stream: true });
          }
        } finally {
          received = true;
          await typing;
        }
        if (!acc.trim()) {
          setMessages((m) =>
            m.map((x) => (x.id === assistantId ? { ...x, content: "I did not get a reply. Please try again." } : x)),
          );
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          setMessages((m) =>
            m.map((x) => (x.id === assistantId ? { ...x, content: "Network error. Please try again." } : x)),
          );
        }
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, messages, reduce],
  );

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  }

  function reset() {
    micRef.current?.abort();
    setMicError("");
    abortRef.current?.abort();
    try {
      localStorage.removeItem(STORE);
    } catch {}
    setMessages([greeting]);
    setInput("");
    setBusy(false);
  }

  // Starter questions on an empty chat, then "full details" buttons for the projects just mentioned.
  const last = messages[messages.length - 1];
  const gaveDetails = messages[messages.length - 2]?.content.startsWith(DETAILS_ASK);
  const chips =
    messages.length === 1
      ? suggestions
      : !busy && last.role === "assistant" && !gaveDetails
        ? linkedProjects(last.content, projectTitles).map((title) => DETAILS_ASK + title)
        : [];

  return (
    <>
      <AnimatePresence>
        {!shown && (
          <motion.button
            key="launcher"
            type="button"
            onClick={openChat}
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={reduce ? { duration: 0 } : { duration: 0.25 }}
            aria-label="Open chat assistant"
            className="group fixed bottom-5 right-5 z-50 inline-flex h-12 items-center rounded-full bg-ink p-1 text-sm font-medium text-paper shadow-card transition-colors hover:bg-accent hover:text-accent-ink md:bottom-7 md:right-7"
          >
            <BotLogo />
            <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-hover:pl-2 group-hover:pr-4 group-focus-visible:max-w-40 group-focus-visible:pl-2 group-focus-visible:pr-4 motion-reduce:transition-none">
              Ask about Awais
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {shown && (
          <motion.section
            key="panel"
            role="dialog"
            aria-label="Chat with Awais's assistant"
            initial={standalone ? false : { opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={reduce ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed inset-0 z-50 flex flex-col bg-paper",
              !standalone &&
                "md:inset-auto md:bottom-7 md:right-7 md:h-[min(640px,calc(100vh-56px))] md:w-[400px] md:rounded-xl md:border md:border-rule md:shadow-card",
            )}
          >
            {/* Same centred column as the messages; the rule under it still spans the window. */}
            <header className="border-b border-rule">
              <div className={cn("flex items-center justify-between px-3 py-2.5", standalone && "mx-auto w-full max-w-3xl px-4")}>
                {info ? (
                  <button
                    type="button"
                    onClick={() => setInfo(false)}
                    className="flex h-10 items-center gap-3 rounded-full px-3 text-sm font-medium hover:bg-paper-2"
                  >
                    <ArrowLeft size={18} aria-hidden />
                    Contact info
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setInfo(true)}
                    title="View profile"
                    className="flex items-center gap-3 rounded-full pr-4 text-left hover:bg-paper-2"
                  >
                    <BotLogo />
                    <span>
                      <span className="block text-sm font-medium leading-none">AI Assistant</span>
                      <span className="mt-1 block text-xs text-muted">{status}</span>
                    </span>
                  </button>
                )}
                <div className="flex items-center gap-1">
                  <HoldToConfirm
                    onConfirm={reset}
                    holdingLabel="Keep holding"
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-rule px-3 text-xs font-medium text-ink hover:bg-paper-2"
                  >
                    <Trash2 size={13} aria-hidden />
                    Hold to clear
                  </HoldToConfirm>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close chat"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            </header>

            <div className="relative flex min-h-0 flex-1 flex-col bg-paper-2">
              <div inert={info} className="flex min-h-0 flex-1 flex-col">
            {/* No visible scrollbar. The width limit sits inside, so the wheel also scrolls over the side margins. */}
            <div ref={listRef} className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className={cn("space-y-3 px-4 py-4", standalone && "mx-auto w-full max-w-3xl")}>
                {messages.map((m) => (
                  <Bubble key={m.id} msg={m} streaming={busy && m.role === "assistant" && m === messages[messages.length - 1]} />
                ))}
                {chips.length > 0 && (
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {chips.map((s) => (
                      <li key={s}>
                        <button
                          type="button"
                          onClick={() => void send(s)}
                          className="rounded-full border border-rule bg-paper px-3 py-1.5 text-left text-xs text-ink-2 transition-[background-color,color,border-color,translate] duration-200 hover:border-ink hover:bg-ink hover:text-paper motion-safe:hover:-translate-y-0.5"
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <form onSubmit={onSubmit} className={cn("p-3", standalone && "mx-auto w-full max-w-3xl")}>
              <div className="flex items-end gap-2 rounded-3xl border border-rule bg-paper p-1.5 focus-within:border-ink">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  placeholder={listening ? "Listening, speak now…" : "Ask anything about Awais…"}
                  aria-label="Message"
                  className={cn(
                    "min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-sm leading-relaxed outline-none [scrollbar-width:thin] placeholder:text-muted",
                    inputScrolls ? "overflow-y-auto" : "overflow-y-hidden",
                  )}
                />
                {canSpeak && (
                  <button
                    type="button"
                    onClick={toggleMic}
                    aria-label={listening ? "Stop listening" : "Speak your message"}
                    aria-pressed={listening}
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition",
                      listening ? "bg-accent text-accent-ink motion-safe:animate-pulse" : "text-muted hover:bg-paper-3 hover:text-ink",
                    )}
                  >
                    {listening ? <Square size={13} fill="currentColor" /> : <Mic size={17} />}
                  </button>
                )}
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label="Send"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition hover:bg-accent hover:text-accent-ink disabled:opacity-40"
                >
                  <ArrowUp size={16} />
                </button>
              </div>
              <p role="status" className="mt-2 text-center font-mono text-[0.6rem] text-muted">
                {micError || "AI assistant. It can make mistakes."}
              </p>
            </form>
              </div>
              {info && <Profile status={status} wide={standalone} />}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

function Bubble({ msg, streaming }: { msg: Msg; streaming: boolean }) {
  const mine = msg.role === "user";
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[88%] whitespace-pre-wrap rounded-lg px-3.5 py-2.5 text-[0.9rem] leading-relaxed shadow-sm",
          mine ? "rounded-tr-none bg-ink text-paper" : "rounded-tl-none border border-rule bg-paper text-ink",
        )}
      >
        {msg.content ? mine ? <Linkified text={msg.content} /> : <Answer text={humanize(msg.content)} /> : null}
        {streaming && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-blink bg-current" />}
      </div>
    </div>
  );
}

/** Lines starting "- " or "* " become real bullets with a hanging indent; other lines stay as typed. */
function Answer({ text }: { text: string }) {
  return text.split("\n").map((line, i, lines) => {
    const item = line.match(/^\s*[-*•]\s+(.*)$/);
    if (item) {
      return (
        <span key={i} className="ml-4 list-item list-disc">
          <Linkified text={item[1]} />
        </span>
      );
    }
    return (
      <Fragment key={i}>
        <Linkified text={line} />
        {i < lines.length - 1 && "\n"}
      </Fragment>
    );
  });
}

/** Short link text in place of a long address. */
function linkLabel(url: string) {
  try {
    const { hostname, pathname } = new URL(url);
    if (pathname.startsWith("/projects/")) return "Read more";
    if (pathname === "/projects") return "All projects";
    if (pathname === "/resume") return "View resume";
    if (hostname === "github.com") return "GitHub";
    if (hostname.endsWith("linkedin.com")) return "LinkedIn";
    if (hostname.includes("youtu")) return "Watch video";
    return hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Renders [text](url) links, bare URLs and **bold**; enough markdown for short answers. */
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\((?:https?:\/\/)?[^\s)]+\)|https?:\/\/[^\s)]+|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const md = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/)?[^\s)]+)\)$/);
        if (md) {
          const href = md[2].startsWith("http") ? md[2] : `https://${md[2]}`;
          const internal = opensHere(href);
          return (
            <a
              key={i}
              href={href}
              target={internal ? undefined : "_blank"}
              rel={internal ? undefined : "noreferrer"}
              className="underline decoration-1 underline-offset-2 hover:text-accent"
            >
              {/^https?:|\.vercel\.app/.test(md[1]) ? linkLabel(href) : md[1]}
            </a>
          );
        }
        if (/^https?:\/\//.test(part)) {
          const clean = part.replace(/[.,;:!?]+$/, "");
          const trail = part.slice(clean.length);
          const internal = opensHere(clean);
          return (
            <span key={i}>
              <a
                href={clean}
                target={internal ? undefined : "_blank"}
                rel={internal ? undefined : "noreferrer"}
                className="underline decoration-1 underline-offset-2 hover:text-accent"
              >
                {linkLabel(clean)}
              </a>
              {trail}
            </span>
          );
        }
        if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
