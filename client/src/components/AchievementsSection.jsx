import { Medal, Trophy } from "lucide-react";
import { cn } from "@/lib/utils.js";
import Reveal from "@/components/ui/reveal.jsx";
import Section from "@/components/ui/section.jsx";
import { achievements } from "../data/portfolio-data.js";

const ofKind = (kind) => achievements.filter((item) => item.kind === kind);
const [topAward] = ofKind("top");

// "2nd Runner-Up, Industrial Responsible AI Summit" -> result and event
const split = (title) => {
  const comma = title.indexOf(", ");
  return [title.slice(0, comma), title.slice(comma + 2)];
};

function AwardCard({ item, delay, className, children }) {
  const [result, event] = split(item.title);
  return (
    <Reveal as="article" delay={delay} className={cn("relative overflow-hidden rounded-3xl p-7 sm:p-8", className)}>
      {children}
      <div className="relative">
        <p className="font-semibold">{item.year}</p>
        <h3 className="mt-2 text-2xl font-extrabold leading-tight">{result}</h3>
        <p className="mt-1.5 text-lg font-medium leading-snug">{event}</p>
        <p className="mt-0.5 opacity-85">{item.organization}</p>
        {item.description && <p className="mt-4 max-w-[58ch] leading-relaxed">{item.description}</p>}
      </div>
    </Reveal>
  );
}

export default function AchievementsSection() {
  const [topResult, topEvent] = split(topAward.title);

  return (
    <Section id="awards" title="Awards & activities">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal
          as="article"
          className="on-color relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl bg-coral p-7 pt-52 text-white sm:p-10 sm:pt-52 lg:row-span-2"
        >
          <Trophy
            aria-hidden="true"
            strokeWidth={1}
            className="absolute -right-8 -top-10 h-60 w-60 text-white opacity-30"
          />
          <div className="relative">
            <p className="text-lg font-semibold">{topAward.year}</p>
            <h3 className="mt-2 text-5xl font-black leading-none tracking-tight sm:text-6xl">{topResult}</h3>
            <p className="mt-4 text-xl font-bold leading-snug">
              {topEvent}, {topAward.organization}
            </p>
            <p className="mt-4 max-w-[55ch] leading-relaxed">{topAward.description}</p>
          </div>
        </Reveal>

        {ofKind("major").map((item, index) => (
          <AwardCard key={item.id} item={item} delay={0.08 * (index + 1)} className="bg-tint" />
        ))}

        {ofKind("champion").map((item, index) => (
          <AwardCard key={item.id} item={item} delay={0.08 * index} className="bg-[#0d1836] pr-28 text-white dark:bg-[#1b2a5e] sm:pr-36">
            <Medal
              aria-hidden="true"
              strokeWidth={1.25}
              className="absolute -right-4 top-1/2 h-32 w-32 -translate-y-1/2 text-coral-bright sm:right-4"
            />
          </AwardCard>
        ))}

        {ofKind("activity").map((item, index) => (
          <AwardCard key={item.id} item={item} delay={0.08 * index} className="border-2" />
        ))}
      </div>
    </Section>
  );
}
