import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { DocLinks } from "@/components/ui/DocLinks";

export function Education() {
  return (
    <Section id="education" index="04" eyebrow="Education" title="Where the foundations were laid.">
      <ol className="divide-y divide-rule border-y border-rule">
        {profile.education.map((e) => (
          <Reveal key={e.degree} as="li" className="group/entry grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-x-10 xl:grid-cols-[200px_minmax(0,1fr)_220px] xl:gap-x-12">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              <p className="relative whitespace-nowrap transition-colors duration-300 group-hover/entry:text-accent">
                <span
                  aria-hidden
                  className="absolute -left-3.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 scale-50 rounded-full bg-accent opacity-0 transition-[opacity,scale] duration-300 group-hover/entry:scale-100 group-hover/entry:opacity-100"
                />
                {e.period}
              </p>
              <p className="mt-1 normal-case tracking-normal">{e.location}</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-medium leading-tight">
                <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out group-hover/entry:bg-[length:100%_1px]">{e.degree}</span>
              </h3>
              <p className="mt-1 text-ink-2">{e.school}</p>
              <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
                {e.details.map((d, j) => (
                  <li key={d} className="flex gap-3 transition-colors hover:text-ink">
                    <span
                      aria-hidden
                      style={{ transitionDelay: `${j * 60}ms` }}
                      className="mt-[0.6em] h-px w-4 shrink-0 origin-left bg-rule-strong transition-[scale,background-color] duration-300 group-hover/entry:scale-x-150 group-hover/entry:bg-accent"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <DocLinks docs={e.docs} className="mt-0 md:col-start-2 xl:col-start-3 xl:row-start-1 xl:mt-1 xl:flex-col xl:items-start" />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
