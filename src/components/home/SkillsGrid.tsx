"use client";

import { useState, type PointerEvent } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const AREAS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & LLMs" },
  { id: "software", label: "Software & MLOps" },
  { id: "hardware", label: "Hardware" },
] as const;
type Area = (typeof AREAS)[number]["id"];
type Group = (typeof profile.skills)[number];

const groups = profile.skills;
const tools = (list: readonly Group[]) => list.reduce((n, g) => n + g.items.length, 0);

/**
 * The toolkit as an editorial grid: numbered cells on hairline rules, a soft accent spotlight that
 * follows the cursor inside each cell, and area filters that dim the other cells instead of removing
 * them, so the grid never jumps.
 */
export function SkillsGrid() {
  const [area, setArea] = useState<Area>("all");
  const reduce = useReducedMotion();

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <LayoutGroup id="toolkit-filter">
          <div className="flex flex-wrap gap-2" aria-label="Show tools for an area">
            {AREAS.map((a) => {
              const active = area === a.id;
              const n = a.id === "all" ? tools(groups) : tools(groups.filter((g) => g.area === a.id));
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setArea(a.id)}
                  className={cn(
                    "relative isolate inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-sm transition-colors",
                    active ? "border-ink text-paper" : "border-rule text-ink-2 hover:border-rule-strong hover:text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="toolkit-pill"
                      aria-hidden
                      className="absolute inset-[-1px] -z-10 rounded-full bg-ink"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {a.label}
                  <span className={cn("font-mono text-[0.68rem]", active ? "text-paper/70" : "text-muted")}>{n}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <p className="font-mono text-xs text-muted">
          {tools(groups)} tools across {groups.length} areas
        </p>
      </div>

      <div className="mt-6 grid gap-px overflow-hidden rounded-md border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <SkillCell key={g.group} group={g} index={i} dimmed={area !== "all" && g.area !== area} />
        ))}
      </div>
    </div>
  );
}

function SkillCell({ group, index, dimmed }: { group: Group; index: number; dimmed: boolean }) {
  function track(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <Reveal delay={0.04 * (index % 3)} className="bg-paper">
      <div
        onPointerMove={track}
        className={cn(
          "group/cell relative h-full p-6 transition-opacity duration-300",
          dimmed ? "opacity-30" : "opacity-100",
        )}
      >
        <span aria-hidden className="skill-spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/cell:opacity-100" />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover/cell:scale-x-100"
        />
        <div className="relative flex items-baseline justify-between gap-3">
          <p className="eyebrow">
            <span className="mr-2 text-accent">{String(index + 1).padStart(2, "0")}</span>
            {group.group}
          </p>
          <span className="font-mono text-[0.68rem] text-muted">{group.items.length}</span>
        </div>
        <ul className="relative mt-4 flex flex-wrap gap-2 text-sm text-ink-2">
          {group.items.map((s) => (
            <li
              key={s}
              className="cursor-default rounded-full border border-rule-strong/70 bg-paper-2 px-3 py-1 leading-snug transition-[background-color,color,border-color,transform] duration-200 hover:border-ink hover:bg-ink hover:text-paper motion-safe:hover:-translate-y-0.5"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
