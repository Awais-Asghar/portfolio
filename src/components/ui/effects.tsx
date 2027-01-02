"use client";

/**
 * Small interaction effects shared across the site. All of them follow the motion rules in CLAUDE.md:
 * decoration (magnetic pull, tilt) only runs for a mouse or trackpad and never under reduced motion,
 * while effects that carry information (hold progress, send progress) stay but drop their springs.
 */

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(onChange: () => void) {
  const mq = window.matchMedia(FINE_POINTER);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** True when decorative pointer motion is welcome: a precise pointer and no reduced-motion preference. */
export function usePointerMotion() {
  const reduce = useReducedMotion();
  const fine = useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia(FINE_POINTER).matches,
    () => false,
  );
  return fine && !reduce;
}

const SPRING = { stiffness: 260, damping: 18, mass: 0.4 };

/** Magnetic button: the child leans a few pixels toward the cursor and springs back when it leaves. */
export function Magnetic({
  children,
  strength = 0.22,
  max = 7,
  className = "inline-flex",
}: {
  children: ReactNode;
  strength?: number;
  max?: number;
  className?: string;
}) {
  const enabled = usePointerMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  function move(e: React.PointerEvent<HTMLSpanElement>) {
    if (!enabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    const clamp = (v: number) => Math.max(-max, Math.min(max, v));
    x.set(clamp((e.clientX - (r.left + r.width / 2)) * strength));
    y.set(clamp((e.clientY - (r.top + r.height / 2)) * strength));
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span className={className} style={{ x, y }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.span>
  );
}

/**
 * Velocity tilt: the frame tips in the direction the cursor is moving, in proportion to its speed,
 * and settles flat as soon as the cursor slows. It reacts to motion, not position, so a resting
 * cursor never leaves the card crooked.
 */
export function VelocityTilt({ children, className, maxDeg = 5 }: { children: ReactNode; className?: string; maxDeg?: number }) {
  const enabled = usePointerMotion();
  const rotateX = useSpring(0, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 20 });
  const last = useRef<{ x: number; y: number; t: number } | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(settle.current), []);

  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (!enabled) return;
    const now = performance.now();
    const prev = last.current;
    last.current = { x: e.clientX, y: e.clientY, t: now };
    if (!prev || now - prev.t > 100) return;
    const dt = Math.max(now - prev.t, 1);
    const clamp = (v: number) => Math.max(-maxDeg, Math.min(maxDeg, v));
    // px per ms to degrees: a brisk 1.5 px/ms sweep reaches the limit.
    rotateY.set(clamp(((e.clientX - prev.x) / dt) * (maxDeg / 1.5)));
    rotateX.set(clamp((-(e.clientY - prev.y) / dt) * (maxDeg / 1.5)));
    clearTimeout(settle.current);
    settle.current = setTimeout(reset, 90);
  }
  function reset() {
    rotateX.set(0);
    rotateY.set(0);
    last.current = null;
  }

  return (
    <div className={cn("[perspective:900px]", className)} onPointerMove={move} onPointerLeave={reset}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>{children}</motion.div>
    </div>
  );
}

/**
 * Hold to confirm: for an action that cannot be undone. Press and hold (mouse, touch, Enter or Space);
 * the fill shows how long is left and drains back if let go early. Assistive technology that activates
 * the button without a press (a virtual click) confirms straight away.
 */
export function HoldToConfirm({
  onConfirm,
  children,
  holdingLabel = "Keep holding",
  duration = 800,
  className,
}: {
  onConfirm: () => void;
  children: ReactNode;
  holdingLabel?: string;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const width = useTransform(progress, (v) => `${v * 100}%`);
  const [holding, setHolding] = useState(false);
  const run = useRef<ReturnType<typeof animate> | null>(null);
  const pressed = useRef(false);

  function start() {
    if (pressed.current) return;
    pressed.current = true;
    setHolding(true);
    run.current?.stop();
    run.current = animate(progress, 1, {
      duration: (duration / 1000) * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        pressed.current = false;
        setHolding(false);
        progress.set(0);
        onConfirm();
      },
    });
  }
  function cancel() {
    if (!pressed.current) return;
    pressed.current = false;
    setHolding(false);
    run.current?.stop();
    run.current = animate(progress, 0, reduce ? { duration: 0 } : { duration: 0.25, ease: "easeOut" });
  }
  function keyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (!e.repeat) start();
  }
  function keyUp(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    cancel();
  }

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        if (e.button === 0) start();
      }}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onKeyDown={keyDown}
      onKeyUp={keyUp}
      onBlur={cancel}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => {
        // detail 0 with no press in progress: a screen reader or switch activated it.
        if (e.detail === 0 && !pressed.current) onConfirm();
      }}
      className={cn("relative isolate select-none overflow-hidden [touch-action:manipulation]", className)}
    >
      <motion.span aria-hidden className="absolute inset-y-0 left-0 -z-10 bg-accent-soft" style={{ width }} />
      {holding ? holdingLabel : children}
      <span className="sr-only">, press and hold to confirm</span>
    </button>
  );
}

/**
 * Button to progress: while a request runs the button fills like a progress bar (it eases toward
 * 90% because the real length is unknown), completes on success and swaps its label for the result.
 */
export function ProgressFill({ status }: { status: "idle" | "sending" | "sent" | "error" | "unavailable" }) {
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const width = useTransform(progress, (v) => `${v * 100}%`);

  useEffect(() => {
    if (status === "sending") {
      progress.set(0);
      const a = animate(progress, 0.9, reduce ? { duration: 0 } : { duration: 3, ease: [0.1, 0.6, 0.3, 1] });
      return () => a.stop();
    }
    if (status === "sent") {
      const a = animate(progress, 1, { duration: reduce ? 0 : 0.25, ease: "easeOut" });
      return () => a.stop();
    }
    const a = animate(progress, 0, { duration: reduce ? 0 : 0.2 });
    return () => a.stop();
  }, [status, progress, reduce]);

  return <motion.span aria-hidden className="absolute inset-y-0 left-0 -z-10 bg-accent" style={{ width }} />;
}

/**
 * Toggle squash: the icon squashes and stretches like a pressed rubber key each time the user flips it.
 * Keyed by the number of presses, so it never plays on page load (the theme icon also changes once
 * after hydration, which must not animate).
 */
export function Squash({ presses, children }: { presses: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      key={presses}
      className="inline-flex"
      initial={presses === 0 || reduce ? false : { scaleX: 1.3, scaleY: 0.7, rotate: -25 }}
      animate={{ scaleX: 1, scaleY: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 520, damping: 14, mass: 0.6 }}
    >
      {children}
    </motion.span>
  );
}
