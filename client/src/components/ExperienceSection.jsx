import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Code2, Database, Globe2, GraduationCap, MessageSquareText, PenLine, Satellite } from "lucide-react";
import { cn } from "@/lib/utils.js";
import Reveal from "@/components/ui/reveal.jsx";
import Section, { SectionHeading } from "@/components/ui/section.jsx";
import { experience } from "../data/portfolio-data.js";

const icons = {
  lecture: GraduationCap,
  satellite: Satellite,
  code: Code2,
  message: MessageSquareText,
  globe: Globe2,
  database: Database,
  pen: PenLine,
};

export default function ExperienceSection() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section id="experience" tone="band" bare>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="mb-12 lg:mb-0">
          <SectionHeading
            id="experience"
            title="Experience"
            intro="Lecturing, research and software work since 2022."
            onColor
            className="lg:sticky lg:top-32"
          />
        </div>

        <div ref={listRef} className="relative">
          <div aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 bg-white/15">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-coral-bright" />
          </div>

          <ol className="space-y-6">
            {experience.map((item) => {
              const Icon = icons[item.icon];
              return (
                <Reveal as="li" key={item.id} className="relative pl-[4.5rem] sm:pl-20">
                  <span
                    className={cn(
                      "absolute left-0 top-6 flex h-12 w-12 items-center justify-center rounded-full ring-8 ring-band",
                      item.current ? "bg-coral text-white" : "bg-[#2a3966] text-white"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <article className="rounded-3xl bg-white/[0.07] p-6 transition-colors hover:bg-white/[0.11] sm:p-7">
                    <div className="mb-3 flex flex-wrap-reverse items-center justify-between gap-3">
                      <p className={cn("text-sm font-semibold", item.current ? "text-[#ff9d88]" : "text-cobalt-soft")}>
                        {item.duration}
                      </p>
                      {item.logo && (
                        <img
                          src={item.logo}
                          alt=""
                          loading="lazy"
                          className="h-12 w-auto min-w-12 max-w-[9rem] rounded-xl bg-white p-1.5 object-contain"
                        />
                      )}
                    </div>
                    <h3 className="mt-1.5 text-xl font-extrabold leading-snug sm:text-2xl">{item.role}</h3>
                    <p className="mt-1 font-medium text-cobalt-soft">{item.company}</p>
                    <p className="mt-3 max-w-[65ch] leading-relaxed text-white/85">{item.description}</p>
                    {item.skills.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.skills.map((skill) => (
                          <li key={skill} className="rounded-full bg-white/10 px-3 py-1 text-sm">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
