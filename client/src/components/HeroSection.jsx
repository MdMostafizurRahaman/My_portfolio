import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Github, GraduationCap, Linkedin, Mail, Trophy } from "lucide-react";
import { affiliations, personalInfo } from "../data/portfolio-data.js";

const ease = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

function RotatingPhrase({ phrases }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % phrases.length), 2600);
    return () => clearInterval(timer);
  }, [phrases.length, reduceMotion]);

  return (
    <>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true" className="relative inline-grid overflow-hidden align-bottom">
        <AnimatePresence initial={false}>
          <motion.span
            key={phrases[index]}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease }}
            className="whitespace-nowrap [grid-area:1/1]"
          >
            {phrases[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

function Badge({ icon: Icon, title, detail, delay, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease }}
      className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-5 text-[#0d1836] shadow-[0_24px_48px_-16px_rgb(6_14_48/0.6)] ${className}`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block font-display font-extrabold">{title}</span>
        <span className="block text-sm text-[#4a5578]">{detail}</span>
      </span>
    </motion.div>
  );
}

function AffiliationStrip() {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {affiliations.map((name) => (
        <li key={name} className="whitespace-nowrap px-7 font-display text-lg font-bold text-white/90 sm:px-9">
          {name}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative z-10 bg-[#0d1836]">
      <div className="flex overflow-hidden py-6 motion-reduce:flex-wrap [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
          {row(true)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="on-color relative overflow-hidden bg-cobalt text-white">
      {/* Rings centred behind the portrait */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        className="pointer-events-none absolute -bottom-[22rem] left-1/2 h-[70rem] w-[70rem] -translate-x-1/2 lg:-right-[16rem] lg:left-auto lg:translate-x-0"
      >
        {[490, 410, 330].map((r, i) => (
          <circle key={r} cx="500" cy="500" r={r} fill="#1a35b4" fillOpacity={0.28 + i * 0.12} />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-[77.5rem] px-5 pt-28 sm:px-8 lg:min-h-[min(48rem,calc(100svh-4.75rem))] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-6 lg:pt-[4.5rem]">
        <div className="relative z-10 lg:self-center lg:py-12">
          <motion.h1
            {...rise(0.05)}
            className="text-[clamp(2.75rem,7.2vw,6rem)] font-black leading-[0.95] tracking-[-0.035em]"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.div {...rise(0.18)} className="mt-7 text-balance font-display text-xl font-bold leading-snug sm:text-[1.75rem]">
            <p>
              {personalInfo.title}, {personalInfo.affiliationShort}
            </p>
            <p className="text-cobalt-soft">
              Building <RotatingPhrase phrases={personalInfo.building} />
            </p>
          </motion.div>

          <motion.p {...rise(0.3)} className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
            {personalInfo.intro}
          </motion.p>

          <motion.div {...rise(0.42)} className="mt-9 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 sm:h-14 sm:gap-2.5 sm:px-7 font-semibold text-cobalt transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-white/60 px-5 sm:h-14 sm:gap-2.5 sm:px-7 font-semibold transition-colors hover:border-white hover:bg-white/10"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              Contact me
            </a>
            <span className="flex gap-1">
              <a
                href={`https://github.com/${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </span>
          </motion.div>
        </div>

        <div className="relative mx-auto mt-10 h-[25rem] w-full max-w-[27rem] sm:h-[32rem] lg:mt-0 lg:h-auto lg:max-w-none">
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="absolute inset-x-0 bottom-0 mx-auto h-[82%] w-[84%] origin-bottom rounded-t-full bg-coral-bright lg:w-[88%]"
          />
          <motion.img
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            src={personalInfo.profileImage}
            alt={personalInfo.profileImageAlt}
            className="absolute inset-x-0 bottom-0 z-10 mx-auto h-[96%] w-auto max-w-none lg:h-[90%]"
          />
          <Badge
            icon={Trophy}
            title="2nd Runner-Up"
            detail="Responsible AI Summit 2026"
            delay={0.9}
            className="bottom-[34%] left-0 hidden sm:flex lg:-left-10"
          />
          <Badge
            icon={GraduationCap}
            title="BSc, Software Engineering"
            detail="University of Dhaka"
            delay={1.05}
            className="bottom-6 right-0 max-sm:inset-x-0 max-sm:mx-auto max-sm:w-max lg:-right-4"
          />
        </div>
      </div>

      <AffiliationStrip />
    </section>
  );
}
