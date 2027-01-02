import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { DocLinks } from "@/components/ui/DocLinks";

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Research labs, a chip design centre, and a classroom."
    >
      <ol className="divide-y divide-rule border-y border-rule">
        {profile.experience.map((e, i) => (
          <Reveal key={e.role + e.org} as="li" delay={0.04 * i} className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-x-10 xl:grid-cols-[200px_minmax(0,1fr)_220px] xl:gap-x-12">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              <p className="whitespace-nowrap">{e.period}</p>
              <p className="mt-1 normal-case tracking-normal">{e.location}</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-medium leading-tight">{e.role}</h3>
              <p className="mt-1 text-ink-2">
                {e.org}
                {e.supervisor && <span className="text-muted"> · with {e.supervisor}</span>}
              </p>
              <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.6em] h-px w-4 shrink-0 bg-rule-strong" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <Badge key={t} interactive>
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
            <DocLinks docs={e.docs} className="mt-0 md:col-start-2 xl:col-start-3 xl:row-start-1 xl:mt-1 xl:flex-col xl:items-start" />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
