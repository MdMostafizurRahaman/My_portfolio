import { cn } from "@/lib/utils.js";
import Reveal from "./reveal.jsx";

const tones = {
  plain: "",
  tint: "bg-tint",
  band: "on-color bg-band text-white",
};

export function SectionHeading({ id, title, intro, onColor = false, className }) {
  return (
    <Reveal className={className}>
      <h2 id={`${id}-title`} className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-4 max-w-xl text-lg leading-relaxed", onColor ? "text-cobalt-soft" : "text-muted-foreground")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

// Full-width band with a shared content width. `bare` leaves the heading to the caller.
export default function Section({ id, title, intro, tone = "plain", bare = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tones[tone]}>
      <div className="mx-auto max-w-[77.5rem] px-5 py-20 sm:px-8 lg:py-28">
        {!bare && (
          <SectionHeading id={id} title={title} intro={intro} onColor={tone === "band"} className="mb-10 lg:mb-14" />
        )}
        {children}
      </div>
    </section>
  );
}
