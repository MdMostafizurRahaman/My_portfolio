import { Bot, Check, ChevronRight, Server, UserCheck } from "lucide-react";
import Reveal from "@/components/ui/reveal.jsx";
import Section from "@/components/ui/section.jsx";
import { training } from "../data/portfolio-data.js";

const flowIcons = [Bot, Server, UserCheck];

export default function TrainingSection() {
  const { project } = training;
  return (
    <Section id="training" title="Research training & workshops" tone="tint">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        <Reveal>
          <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">{training.title}</h3>
          <p className="mt-3 text-lg">{training.organization}</p>
          <p className="mt-1 text-muted-foreground">{training.partners}</p>

          <h4 className="mt-9 font-display text-lg font-extrabold">Topics covered</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {training.topics.map((topic) => (
              <li key={topic} className="rounded-full bg-background px-4 py-2 font-medium">
                {topic}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="rounded-3xl bg-background p-7 sm:p-10">
          <h4 className="font-display text-2xl font-extrabold">{project.name}</h4>
          <p className="mt-3 leading-relaxed">{project.description}</p>
          <p className="mt-3 text-sm font-semibold text-muted-foreground">{project.technologies.join(", ")}</p>

          <ol className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center">
            {project.flow.map((step, index) => {
              const Icon = flowIcons[index];
              const isHuman = index === project.flow.length - 1;
              return (
                <li key={step} className="flex flex-col items-center gap-2 sm:flex-1 sm:flex-row">
                  {index > 0 && (
                    <ChevronRight className="h-5 w-5 shrink-0 rotate-90 text-muted-foreground sm:rotate-0" aria-hidden="true" />
                  )}
                  <span
                    className={`flex w-full flex-row items-center gap-3 rounded-2xl px-5 py-4 font-display font-bold leading-tight sm:flex-col sm:px-3 sm:py-6 sm:text-center ${
                      isHuman ? "bg-coral text-white" : "bg-tint"
                    }`}
                  >
                    <Icon className="h-7 w-7" aria-hidden="true" />
                    {step}
                  </span>
                </li>
              );
            })}
          </ol>

          <h5 className="mt-8 font-display text-lg font-extrabold">Scenarios tested</h5>
          <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {training.scenarios.map((scenario) => (
              <li key={scenario} className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
                {scenario}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
