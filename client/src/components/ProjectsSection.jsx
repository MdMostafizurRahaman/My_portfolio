import { ArrowUpRight, Github, Trophy } from "lucide-react";
import { cn } from "@/lib/utils.js";
import Reveal from "@/components/ui/reveal.jsx";
import Section from "@/components/ui/section.jsx";
import { personalInfo, projects } from "../data/portfolio-data.js";

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

const tones = { cobalt: "bg-cobalt", teal: "bg-teal", coral: "bg-coral" };

function FeaturedProject({ project, index }) {
  return (
    <article
      // Panels stack over each other while scrolling when the screen is tall enough to show one whole.
      style={{ "--stack-top": `${6 + index * 1.25}rem` }}
      className={cn(
        "on-color grid overflow-hidden rounded-3xl text-white shadow-[0_-16px_40px_-24px_rgb(6_14_48/0.55)] lg:min-h-[33rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
        "[@media(min-width:1024px)_and_(min-height:680px)]:sticky [@media(min-width:1024px)_and_(min-height:680px)]:top-[var(--stack-top)]",
        tones[project.tone]
      )}
    >
      <div className="flex flex-col p-7 sm:p-10 lg:py-12">
        <h3 className="text-3xl font-extrabold tracking-tight sm:text-[2.75rem] sm:leading-none">{project.title}</h3>
        {project.award && (
          <p className="mt-5 inline-flex items-start gap-2.5 self-start rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold leading-snug text-coral">
            <Trophy className="mt-px h-4 w-4 shrink-0" aria-hidden="true" />
            {project.award}
          </p>
        )}
        <p className="mt-5 text-lg leading-relaxed">{project.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-full border border-white/45 px-3 py-1 text-sm font-medium">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-[#0d1836] transition-transform hover:-translate-y-0.5"
            >
              Open live site<span className="sr-only"> of {project.title}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold transition-colors",
              project.liveLink ? "border-2 border-white/60 hover:border-white hover:bg-white/10" : "bg-white text-[#0d1836] hover:bg-cobalt-soft"
            )}
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            Source code<span className="sr-only"> of {project.title}</span>
          </a>
        </div>
      </div>

      <div className="relative min-h-[15rem] sm:min-h-[28rem]">
        <img
          src={project.image}
          alt={project.imageAlt}
          className={cn(
            "absolute bg-white shadow-[0_24px_60px_-12px_rgb(6_14_48/0.6)]",
            // Diagrams stay whole; screenshots run off the corner of the panel.
            project.imageType === "diagram"
              ? "bottom-7 left-7 h-[calc(100%-1.75rem)] w-[calc(100%-3.5rem)] rounded-2xl object-contain p-3 sm:bottom-10 sm:left-10 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-5rem)] sm:p-5 lg:bottom-auto lg:left-0 lg:top-12 lg:h-[calc(100%-6rem)] lg:w-[calc(100%-3rem)]"
              : "left-7 top-0 h-full w-[calc(100%-1.75rem)] rounded-tl-2xl object-cover object-top sm:left-10 sm:w-[calc(100%-2.5rem)] lg:left-0 lg:top-12 lg:h-[calc(100%-3rem)] lg:w-full"
          )}
        />
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Research tooling, policy intelligence and healthcare, plus earlier full-stack and systems work."
    >
      <div className="space-y-6">
        {featured.map((project, index) => (
          <FeaturedProject key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="mb-7 mt-20 flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Earlier projects</h3>
        <a
          href={`https://github.com/${personalInfo.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-2 font-semibold text-primary underline-offset-4 hover:underline"
        >
          All repositories on GitHub
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {others.map((project, index) => (
          <Reveal as="article" key={project.id} delay={index * 0.08} className="h-full">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-3xl bg-tint p-7 transition-colors hover:bg-cobalt hover:text-white"
            >
              <div className="flex items-start justify-between gap-4">
                <h4 className="font-display text-2xl font-extrabold leading-tight">{project.title}</h4>
                <ArrowUpRight
                  className="h-6 w-6 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-3 block leading-relaxed">{project.description}</span>
              <span className="mt-auto block pt-6 text-sm font-semibold text-primary group-hover:text-white">
                {project.technologies.join(", ")}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
