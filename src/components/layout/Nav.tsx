"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Magnetic } from "@/components/ui/effects";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [origin, setOrigin] = useState("100% 0%");
  const [hovered, setHovered] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  function toggleMenu() {
    // The menu spans the header width and opens from wherever its button sits.
    const r = menuButton.current?.getBoundingClientRect();
    if (r) setOrigin(`${((r.left + r.width / 2) / window.innerWidth) * 100}% 0%`);
    setOpen((v) => !v);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled ? "border-rule bg-paper/85 backdrop-blur-md" : "border-transparent bg-paper",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-[1.35rem] leading-none tracking-tight">
          Awais Asghar<span className="text-accent">.</span>
        </Link>

        <LayoutGroup id="nav-hover">
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary" onMouseLeave={() => setHovered(null)}>
          {links.map((l) => {
            const active = l.href === "/projects" && pathname.startsWith("/projects");
            return (
              <Link
                key={l.href}
                href={l.href}
                onMouseEnter={() => setHovered(l.href)}
                onFocus={() => setHovered(l.href)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "relative isolate rounded-full px-3 py-1.5 text-sm text-ink-2 transition-colors hover:text-ink focus-visible:text-ink",
                  active && "text-ink underline decoration-accent decoration-2 underline-offset-8",
                )}
              >
                {hovered === l.href && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full border border-ink/50 bg-ink/[0.1]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 36 }}
                  />
                )}
                {l.label}
              </Link>
            );
          })}
          <span className="ml-3 inline-flex">
            <Magnetic strength={0.3} max={4}>
              <ThemeToggle />
            </Magnetic>
          </span>
        </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/50 text-ink transition-colors hover:border-ink"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-nav"
          aria-label="Mobile"
          className="container-x absolute inset-x-0 top-full border-y border-rule bg-paper pb-5 pt-3 shadow-card md:hidden"
          style={{ transformOrigin: origin }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -4 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 34 }}
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block border-b border-rule py-3 font-serif text-2xl"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
      </AnimatePresence>
    </header>
  );
}
