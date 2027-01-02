import { DocLinks } from "@/components/ui/DocLinks";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { SkillsGrid } from "./SkillsGrid";

/** Rows slide a little right and show an accent marker on hover. */
const row = "group relative py-2.5";
const rowMark =
  "absolute left-0 top-1/2 h-0 w-0.5 -translate-y-1/2 rounded-full bg-accent transition-[height] duration-300 ease-out group-hover:h-5";

export function Skills() {
  return (
    <Section id="skills" index="05" eyebrow="Toolkit" title="What I reach for.">
      <SkillsGrid />
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <p className="eyebrow">Certifications & coursework</p>
          <ul className="mt-3 divide-y divide-rule text-sm">
            {profile.coursework.map((c) => (
              <li key={c.title} className={row}>
                <span aria-hidden className={rowMark} />
                <span className="flex justify-between gap-6 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-3">
                  <span className="text-ink-2 transition-colors group-hover:text-ink">{c.title}</span>
                  <span className="shrink-0 font-mono text-xs text-muted transition-colors group-hover:text-accent">{c.provider}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Leadership</p>
          <ul className="mt-3 divide-y divide-rule text-sm">
            {profile.leadership.map((l) => (
              <li key={l.title} className={row}>
                <span aria-hidden className={rowMark} />
                <div className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-3">
                  <p className="text-ink">{l.title}</p>
                  <p className="font-mono text-xs text-muted transition-colors group-hover:text-accent">{l.org}</p>
                  <p className="mt-1 text-muted">{l.detail}</p>
                  <DocLinks docs={l.docs} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
