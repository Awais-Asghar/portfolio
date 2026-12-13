import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Proof links (certificates, letters, live app) shown under the entry they belong to. */
interface DocLinksProps {
  docs: readonly { label: string; url: string }[];
  className?: string;
}

export function DocLinks({ docs, className }: DocLinksProps) {
  return (
    <ul className={cn("mt-4 flex flex-wrap content-start gap-x-5 gap-y-2 text-sm", className)}>
      {docs.map((d) => (
        <li key={d.url}>
          <a href={d.url} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-1 text-ink">
            {d.label}
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
