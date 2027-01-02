"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ProgressFill } from "@/components/ui/effects";
import { TypingBubble } from "@/components/ui/TypingBubble";

type Status = "idle" | "sending" | "sent" | "error" | "unavailable";
/** form: writing; flying: folded into a paper plane on its way; done: the "sent" card. */
type Phase = "form" | "flying" | "done";

const EMPTY = { name: "", email: "", message: "", company: "" };
/** How long the "sent" card stays before a fresh form comes back. */
const DONE_MS = 4500;
const FLIGHT_S = 1.5;

interface Flight {
  w: number;
  h: number;
  dx: number;
  dy: number;
}

export function ContactSection() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [form, setForm] = useState(EMPTY);
  const [phase, setPhase] = useState<Phase>("form");
  const [returned, setReturned] = useState(false);
  const [sender, setSender] = useState("");
  const [flight, setFlight] = useState<Flight | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 503) return setStatus("unavailable");
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please email me directly.");
        return setStatus("error");
      }
      setStatus("sent");
      setSender(form.name.trim().split(/\s+/)[0] ?? "");
      // Measure the card now, so the plane flies from its centre and never past the screen edge.
      const r = boxRef.current?.getBoundingClientRect();
      if (r) {
        const cx = r.left + r.width / 2;
        setFlight({
          w: r.width,
          h: r.height,
          dx: Math.max(140, Math.min(560, window.innerWidth - cx - 64)),
          dy: -Math.min(360, r.top + r.height / 2 + 60),
        });
      }
      // Let the button's progress fill finish before the form folds up.
      setTimeout(() => {
        setForm(EMPTY);
        setPhase(reduce ? "done" : "flying");
      }, reduce ? 0 : 380);
    } catch {
      setError("Network error. Please email me directly.");
      setStatus("error");
    }
  }

  function writeAnother() {
    const hadFocus = doneRef.current?.contains(document.activeElement) ?? false;
    setPhase("form");
    setReturned(true);
    setStatus("idle");
    if (hadFocus) requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    if (phase !== "done") return;
    const t = setTimeout(writeAnother, DONE_MS);
    return () => clearTimeout(t);
  }, [phase]);

  const mailto = `${profile.links.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(form.message)}`;

  return (
    <Section id="contact" index="07" eyebrow="Contact" title="Let's build something.">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-ink-2">
            Roles, research collaborations, or a question about one of the projects. Messages land straight in my inbox.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            <li>
              <span className="eyebrow block">Email</span>
              <a href={profile.links.email} className="link-underline break-all">
                {profile.email}
              </a>
            </li>
            <li>
              <span className="eyebrow block">LinkedIn</span>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="link-underline">
                in/awais--asghar
              </a>
            </li>
            <li>
              <span className="eyebrow block">GitHub</span>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="link-underline">
                Awais-Asghar
              </a>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-chat"))}
            className="group mt-8 inline-flex items-center gap-2 text-sm text-ink-2 transition hover:text-ink"
          >
            <TypingBubble />
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
              Prefer to chat? Ask the assistant, it can message me too.
            </span>
          </button>
        </div>

        <div ref={boxRef} className="relative" style={phase !== "form" && flight ? { minHeight: flight.h } : undefined}>
          <AnimatePresence mode="wait">
            {phase === "form" && (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                className="rounded-md border border-rule bg-paper-2 p-6 md:p-8"
                initial={returned ? { opacity: 0, y: 16 } : false}
                animate={{ opacity: 1, y: 0, scaleX: 1, scaleY: 1, rotate: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                exit={
                  reduce
                    ? { opacity: 0, transition: { duration: 0 } }
                    : {
                        // The whole form folds down to the size of the paper plane that takes its place.
                        scaleX: 0.1,
                        scaleY: 0.06,
                        rotate: -8,
                        opacity: 0,
                        borderRadius: 40,
                        transition: { duration: 0.45, ease: [0.55, 0, 0.75, 0.2] },
                      }
                }
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" id="name">
                    <input
                      ref={nameRef}
                      id="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Email" id="email">
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <Field label="Message" id="message" className="mt-5">
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={inputCls + " resize-y"}
                  />
                </Field>
                {/* Honeypot: real users never see or fill this. */}
                <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
                  <label>
                    Company
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </label>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button
                    type="submit"
                    disabled={status === "sending" || status === "sent"}
                    className="relative isolate overflow-hidden disabled:opacity-100"
                  >
                    <ProgressFill status={status} />
                    {status === "sending" ? (
                      <>
                        <Loader2 size={15} className="animate-spin" /> Sending
                      </>
                    ) : status === "sent" ? (
                      <>
                        <PaperPlaneIcon /> Sent
                      </>
                    ) : (
                      <>
                        <PaperPlaneIcon /> Send message
                      </>
                    )}
                  </Button>
                  {status === "error" && <p className="text-sm text-accent">{error}</p>}
                  {status === "unavailable" && (
                    <p className="text-sm text-muted">
                      The form is not configured yet.{" "}
                      <a href={mailto} className="link-underline inline-flex items-center gap-1 text-ink">
                        Email me instead <ArrowUpRight size={12} />
                      </a>
                    </p>
                  )}
                </div>
              </motion.form>
            )}

            {phase === "flying" && flight && (
              <PlaneFlight key="plane" flight={flight} onLanded={() => setPhase("done")} />
            )}

            {phase === "done" && (
              <motion.div
                key="done"
                ref={(el: HTMLDivElement | null) => {
                  // Mounts only after the plane has gone (AnimatePresence waits), so focus it here.
                  doneRef.current = el;
                  el?.focus({ preventScroll: true });
                }}
                role="status"
                tabIndex={-1}
                className="flex flex-col items-center justify-center rounded-md border border-rule bg-paper-2 p-8 text-center outline-none"
                style={{ minHeight: flight?.h }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={reduce ? { duration: 0 } : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <SentMark reduce={!!reduce} />
                <h3 className="mt-5 font-serif text-3xl font-medium">Message sent.</h3>
                <p className="mt-2 max-w-sm text-muted">
                  Thanks{sender ? `, ${sender}` : ""}. It is in my inbox, and I usually reply within a day.
                </p>
                <div className="mt-7 h-0.5 w-40 overflow-hidden rounded-full bg-rule" aria-hidden>
                  <motion.span
                    className="block h-full origin-left bg-accent"
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: DONE_MS / 1000, ease: "linear" }}
                  />
                </div>
                <button type="button" onClick={writeAnother} className="link-underline mt-4 text-sm text-ink-2 hover:text-ink">
                  Write another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

/** Point on a cubic Bezier curve and its heading, for the plane to follow its own trail. */
function bezier(t: number, p: number[][]) {
  const u = 1 - t;
  const pt = [0, 1].map(
    (i) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i],
  );
  const d = [0, 1].map(
    (i) => 3 * u * u * (p[1][i] - p[0][i]) + 6 * u * t * (p[2][i] - p[1][i]) + 3 * t * t * (p[3][i] - p[2][i]),
  );
  return { x: pt[0], y: pt[1], angle: (Math.atan2(d[1], d[0]) * 180) / Math.PI };
}

/** The folded form as a paper plane: it swoops along a curve to the top right, drawing a trail. */
function PlaneFlight({ flight, onLanded }: { flight: Flight; onLanded: () => void }) {
  const { w, h, dx, dy } = flight;
  // Offsets from the card's centre: a short dip first, then a climb out of view.
  const curve = [
    [0, 0],
    [dx * 0.25, 46],
    [dx * 0.55, dy * 0.35],
    [dx, dy],
  ];
  const times = [0, 0.15, 0.35, 0.55, 0.75, 1];
  const pts = times.map((t) => bezier(t, curve));
  const cx = w / 2;
  const cy = h / 2;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      aria-hidden
    >
      <svg className="absolute left-0 top-0 overflow-visible" width={w} height={h}>
        <motion.path
          d={`M ${cx} ${cy} C ${cx + curve[1][0]} ${cy + curve[1][1]}, ${cx + curve[2][0]} ${cy + curve[2][1]}, ${cx + dx} ${cy + dy}`}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={1.5}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.55, 0.55, 0] }}
          transition={{ duration: FLIGHT_S, ease: "easeInOut", times: [0, 0.2, 0.7, 1] }}
        />
      </svg>
      <motion.div
        className="absolute"
        style={{ left: cx - 28, top: cy - 28 }}
        initial={{ opacity: 0, scale: 0.4, x: 0, y: 0, rotate: pts[0].angle }}
        animate={{
          opacity: [0, 1, 1, 1, 1, 0],
          scale: [0.4, 1, 1, 0.95, 0.85, 0.7],
          x: pts.map((p) => p.x),
          y: pts.map((p) => p.y),
          rotate: pts.map((p) => p.angle),
        }}
        transition={{ duration: FLIGHT_S, ease: "easeInOut", times }}
        onAnimationComplete={onLanded}
      >
        <svg width={56} height={56} viewBox="0 0 64 64">
          <path d="M4 10 L60 32 L4 54 L17 32 Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M17 32 L60 32 L26 44 Z" fill="var(--paper-3)" stroke="var(--ink)" strokeWidth={2.5} strokeLinejoin="round" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/** A circled tick that draws itself. */
function SentMark({ reduce }: { reduce: boolean }) {
  const draw = (delay: number) => (reduce ? { duration: 0 } : { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const });
  return (
    <svg width={56} height={56} viewBox="0 0 56 56" aria-hidden>
      <motion.circle
        cx={28}
        cy={28}
        r={25}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={draw(0.1)}
      />
      <motion.path
        d="M17 29 L25 37 L40 20"
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={draw(0.45)}
      />
    </svg>
  );
}

/** Small paper plane for the send button. */
function PaperPlaneIcon() {
  return (
    <svg aria-hidden width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="send-plane shrink-0">
      <path d="M3 4 L21 12 L3 20 L7 12 Z" />
      <path d="M7 12 L21 12" />
    </svg>
  );
}

const inputCls =
  "mt-1.5 w-full rounded-md border border-rule bg-paper px-3 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted focus:border-ink";

function Field({
  label,
  id,
  children,
  className = "",
}: {
  label: string;
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`group/field ${className}`}>
      <label htmlFor={id} className="eyebrow transition-colors group-focus-within/field:text-accent">
        {label}
      </label>
      {children}
    </div>
  );
}
