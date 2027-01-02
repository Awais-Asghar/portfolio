import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Spotlight } from "@/components/ui/effects";

/** Publications. Honors and awards live under the degree they were earned in (Education). */
export function Recognition() {
  return (
    <Section id="recognition" index="06" eyebrow="Publications" title="Papers in progress.">
      <ol className="grid gap-5 lg:grid-cols-2">
        {profile.publications.map((p, i) => (
          <Reveal
            key={p.title}
            as="li"
            delay={0.05 * i}
            className="group/pub overflow-hidden rounded-md border border-rule transition-[border-color,translate] duration-300 hover:border-rule-strong motion-safe:hover:-translate-y-1"
          >
            <Spotlight className="h-full p-6">
              <Badge tone="accent">
                <span aria-hidden className="relative mr-1 flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:group-hover/pub:animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {p.status}
              </Badge>
              <h3 className="mt-4 text-balance font-serif text-xl font-medium leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.note}</p>
            </Spotlight>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
