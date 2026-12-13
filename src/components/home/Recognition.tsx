import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

/** Publications. Honors and awards live under the degree they were earned in (Education). */
export function Recognition() {
  return (
    <Section id="recognition" index="06" eyebrow="Publications" title="Papers in progress.">
      <ol className="grid gap-5 lg:grid-cols-2">
        {profile.publications.map((p, i) => (
          <Reveal key={p.title} as="li" delay={0.05 * i} className="flex flex-col items-start rounded-md border border-rule p-6">
            <Badge tone="accent">{p.status}</Badge>
            <h3 className="mt-4 text-balance font-serif text-xl font-medium leading-snug">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.note}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
