import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

const label = "font-mono text-xs uppercase tracking-[0.14em] text-muted";

export function About() {
  return (
    <Section id="about" index="02" eyebrow="About" title="I build AI, and I know the hardware it runs on.">
      <Reveal>
        <p className="max-w-4xl font-serif text-[1.35rem] leading-relaxed text-ink md:text-[1.6rem]">{profile.about.lead}</p>
        <dl className="mt-12 grid gap-10 border-t border-rule lg:grid-cols-3">
          {profile.about.parts.map((p) => (
            <div key={p.label} className="group relative pt-8">
              <span
                aria-hidden
                className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <dt className={`${label} transition-colors group-hover:text-accent`}>{p.label}</dt>
              <dd className="mt-3 leading-relaxed text-ink-2">{p.text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 border-t border-rule pt-8">
          <p className={label}>Interests</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.interests.map((i) => (
              <Badge key={i} tone="outline" interactive>
                {i}
              </Badge>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
