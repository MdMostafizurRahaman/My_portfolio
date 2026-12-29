import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Code2, Satellite } from "lucide-react";
import { cn } from "@/lib/utils.js";
import Reveal from "@/components/ui/reveal.jsx";
import Section, { SectionHeading } from "@/components/ui/section.jsx";
import { education, focusAreas, personalInfo, stats } from "../data/portfolio-data.js";

const focusStyles = {

  engineering: { icon: Code2, className: "bg-teal" },
  research: { icon: Satellite, className: "bg-coral" },
};

const format = (value) => Math.round(value).toLocaleString("en-US");

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = format(latest) + suffix;
      },
    });
    return () => controls.stop();
  }, [isInView, reduceMotion, value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value) + suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <Section id="about" bare>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHeading id="about" title="About me" className="mb-7" />
          <Reveal className="space-y-5 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            {personalInfo.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex min-h-64 flex-col justify-between gap-8 rounded-3xl border bg-gradient-to-br from-card to-muted p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-4">
            <div className="grid h-20 w-20 place-items-center rounded-2xl border bg-white">
              <img src="/img/du.png" alt="" width="80" height="60" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Education</h3>
          </div>

          {education.map((item) => (
            <div key={item.id} className="relative">
              <p className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">{item.degree}</p>
              <p className="mt-2 text-lg font-medium">{item.institution}</p>
              <p className="mt-1 text-muted-foreground">{item.duration}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {focusAreas.map((area, index) => {
          if (area.id === "teaching") {
            return (
              <Reveal key={area.id} delay={index * 0.1} className="flex flex-col rounded-3xl border bg-gradient-to-br from-card to-muted p-6 shadow-sm sm:p-8">
                <h3 className="text-3xl font-extrabold">{area.title}</h3>
                <p className="mt-3 max-w-[34ch] leading-relaxed text-muted-foreground">{area.description}</p>
                <div className="mt-auto pt-7">
                  <div className="inline-flex max-w-full flex-wrap items-center gap-3 rounded-xl border bg-white px-3 py-2">
                    <img src="/img/diu.svg" alt="Daffodil International University" className="w-32 max-w-full" />
                    <img src="/img/du.png" alt="University of Dhaka" width="56" height="42" className="border-l border-slate-200" />
                  </div>
                </div>
              </Reveal>
            );
          }
          const { icon: Icon, className } = focusStyles[area.id];
          return (
            <Reveal
              key={area.id}
              delay={index * 0.1}
              className={cn("relative overflow-hidden rounded-3xl p-8 pb-9 text-white", className)}
            >
              <Icon aria-hidden="true" strokeWidth={1} className="absolute -bottom-6 -right-5 h-36 w-36 text-white opacity-30" />
              <h3 className="relative text-3xl font-extrabold">{area.title}</h3>
              <p className="relative mt-3 max-w-[34ch] pb-28 leading-relaxed">{area.description}</p>
            </Reveal>
          );
        })}
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-[24ch] leading-snug text-muted-foreground">{stat.label}</dt>
            <dd className="font-display text-4xl font-black tracking-tight text-primary sm:text-6xl">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
