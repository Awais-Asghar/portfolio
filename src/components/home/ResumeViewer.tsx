"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ResumeId = (typeof profile.resumes)[number]["id"];

/** Switches the embedded PDF preview between the available resumes. */
export function ResumeViewer() {
  const [active, setActive] = useState<ResumeId>(profile.resumes[0].id);
  const current = profile.resumes.find((r) => r.id === active) ?? profile.resumes[0];
  const [loadedId, setLoadedId] = useState<ResumeId | null>(null);
  const reduce = useReducedMotion();
  const loaded = loadedId === current.id;

  // Some browsers never fire load for an embedded PDF; do not leave the skeleton up forever.
  useEffect(() => {
    const t = setTimeout(() => setLoadedId(current.id), 4000);
    return () => clearTimeout(t);
  }, [current.id]);

  return (
    <div className="mt-10">
      <LayoutGroup id="resume-switch">
      <ul className="grid gap-4 md:grid-cols-3" role="tablist" aria-label="Choose a resume to preview">
        {profile.resumes.map((r) => {
          const selected = r.id === active;
          return (
            <li key={r.id}>
              <button
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(r.id)}
                className={cn(
                  "relative isolate flex h-full w-full flex-col items-start rounded-md border p-5 text-left transition-[border-color,transform] duration-200",
                  selected ? "border-ink" : "border-rule hover:border-rule-strong motion-safe:hover:-translate-y-0.5",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="resume-card"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-[5px] bg-paper-2"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="flex w-full flex-col-reverse items-start gap-2">
                  <span className="font-serif text-xl">{r.label}</span>
                  <span
                    className={cn(
                      "font-mono text-[0.62rem] uppercase tracking-[0.14em]",
                      selected ? "text-accent" : "text-muted",
                    )}
                  >
                    {selected ? "Previewing" : "Preview"}
                  </span>
                </span>
                <span className="mt-1 text-sm text-muted">{r.note}</span>
              </button>
            </li>
          );
        })}
      </ul>
      </LayoutGroup>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow">
          <span className="mr-3 text-accent">Preview</span>
          {current.label}
        </p>
        <Button href={current.file} size="sm" download>
          <Download size={14} /> Download this version
        </Button>
      </div>
      <div className="relative mt-3 overflow-hidden rounded-md border border-rule bg-paper-2">
        <iframe
          key={current.id}
          src={`${current.file}#view=FitH&toolbar=0`}
          title={`${profile.name} - ${current.label}`}
          onLoad={() => setLoadedId(current.id)}
          className={cn("h-[80vh] w-full transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
        />
        <ResumeSkeleton hidden={loaded} />
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        If the preview does not load in your browser, use the download buttons above.
      </p>
    </div>
  );
}

/** A page-shaped placeholder in the resume's own layout: name, contact line, then sections of lines. */
function ResumeSkeleton({ hidden }: { hidden: boolean }) {
  const line = "h-2.5 rounded-full bg-rule";
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 flex justify-center overflow-hidden p-6 transition-opacity duration-500",
        hidden ? "opacity-0" : "opacity-100",
      )}
    >
      <div className="w-full max-w-3xl animate-pulse rounded-sm bg-paper p-8 shadow-card motion-reduce:animate-none">
        <div className="mx-auto h-6 w-52 rounded-full bg-rule-strong" />
        <div className={cn(line, "mx-auto mt-3 w-80 max-w-full")} />
        {[0, 1, 2, 3].map((s) => (
          <div key={s} className="mt-8">
            <div className="h-3 w-32 rounded-full bg-rule-strong" />
            <div className="mt-2 h-px bg-rule" />
            <div className={cn(line, "mt-4 w-full")} />
            <div className={cn(line, "mt-2.5 w-11/12")} />
            <div className={cn(line, "mt-2.5 w-4/5")} />
          </div>
        ))}
      </div>
    </div>
  );
}
