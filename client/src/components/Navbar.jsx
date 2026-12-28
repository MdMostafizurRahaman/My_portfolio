import { useEffect, useState } from "react";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils.js";
import { personalInfo, sections } from "../data/portfolio-data.js";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 140;
      });
      setActiveSection((atBottom ? sections.at(-1) : passed.at(-1))?.id ?? null);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  // Over the hero the bar is transparent with white text; after that it is a solid surface.
  const overHero = !isScrolled && !isOpen;
  const iconButton = cn(
    "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors",
    overHero ? "text-white hover:bg-white/15" : "hover:bg-secondary"
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        overHero ? "on-color text-white" : "bg-background shadow-[0_1px_0_hsl(var(--border)),0_12px_32px_-20px_rgb(13_24_54/0.45)]"
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-[77.5rem] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="whitespace-nowrap font-display text-lg font-extrabold tracking-tight">
          {personalInfo.shortName}
        </a>

        <div className="flex items-center gap-1.5">
          <ul className="mr-2 hidden items-center gap-0.5 lg:flex">
            {sections.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "block rounded-full px-3.5 py-2 text-[0.9375rem] font-medium transition-colors",
                      overHero && "text-white/85 hover:bg-white/15 hover:text-white",
                      !overHero && (isActive ? "bg-secondary text-primary" : "text-muted-foreground hover:text-foreground")
                    )}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button type="button" onClick={toggleTheme} className={iconButton} aria-label={isDark ? "Use light theme" : "Use dark theme"}>
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "hidden h-11 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-semibold transition-colors sm:inline-flex",
              overHero ? "bg-white text-cobalt hover:bg-cobalt-soft" : "bg-cobalt text-white hover:bg-cobalt-deep"
            )}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View CV
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={cn(iconButton, "lg:hidden")}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <ul id="mobile-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t px-5 pb-6 pt-2 sm:px-8 lg:hidden">
          {sections.map(({ id, label }) => (
            <li key={id} className="border-b last:border-0">
              <a href={`#${id}`} onClick={() => setIsOpen(false)} className="block py-3.5 font-display text-xl font-bold">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
