import { ArrowUpRight, ChartLine, FolderGit2, GitCommitHorizontal } from "lucide-react";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiC,
  SiCodechef,
  SiCodeforces,
  SiCodingninjas,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGeeksforgeeks,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHackerrank,
  SiJavascript,
  SiLeetcode,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPandas,
  SiPython,
  SiReact,
  SiRender,
  SiSqlite,
  SiVercel,
  SiWireshark,
} from "react-icons/si";
import Reveal from "@/components/ui/reveal.jsx";
import Section from "@/components/ui/section.jsx";
import { competitiveProgramming, skills } from "../data/portfolio-data.js";

// Brand colours are lightened where the original is too dark for the navy band.
const skillIcons = {
  Python: [SiPython, "#ffd43b"],
  "C++": [SiCplusplus, "#6fa8ff"],
  C: [SiC, "#a8b9cc"],
  JavaScript: [SiJavascript, "#f7df1e"],
  Java: [FaJava, "#ff8f6b"],
  Git: [SiGit, "#ff6a4d"],
  GitHub: [SiGithub, "#ffffff"],
  Docker: [SiDocker, "#4aa8ff"],
  PyDriller: [GitCommitHorizontal, "#ffd43b"],
  GitPython: [FolderGit2, "#ff8f6b"],
  FastAPI: [SiFastapi, "#2dd4bf"],
  "Next.js": [SiNextdotjs, "#ffffff"],
  React: [SiReact, "#61dafb"],
  "Node.js": [SiNodedotjs, "#7ccf5f"],
  "Express.js": [SiExpress, "#ffffff"],
  "Gemini API": [SiGooglegemini, "#9db4ff"],
  "AWS Bedrock": [FaAws, "#ffac33"],
  AWS: [FaAws, "#ffac33"],
  Pandas: [SiPandas, "#c3b1ff"],
  Matplotlib: [ChartLine, "#6fd3ff"],
  MongoDB: [SiMongodb, "#5fd068"],
  SQLite: [SiSqlite, "#7cc7f2"],
  Render: [SiRender, "#ffffff"],
  Vercel: [SiVercel, "#ffffff"],
  Linux: [SiLinux, "#ffd43b"],
  Wireshark: [SiWireshark, "#7aa7ff"],
};

const profileIcons = {
  Codeforces: SiCodeforces,
  LeetCode: SiLeetcode,
  CodeChef: SiCodechef,
  HackerRank: SiHackerrank,
  GeeksforGeeks: SiGeeksforgeeks,
  "Coding Ninjas": SiCodingninjas,
};

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills" tone="band">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {skills.map((group, index) => (
          <Reveal key={group.id} delay={(index % 2) * 0.1}>
            <h3 className="text-xl font-extrabold">{group.category}</h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {group.items.map((item) => {
                const [Icon, color] = skillIcons[item];
                return (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-white/[0.08] py-3 pl-4 pr-5 font-medium transition-[transform,background-color] hover:-translate-y-1 hover:bg-white/[0.14]"
                  >
                    <Icon className="h-6 w-6 shrink-0" style={{ color }} aria-hidden="true" />
                    {item}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 rounded-3xl bg-cobalt p-7 sm:p-10">
        <h3 className="text-2xl font-extrabold sm:text-3xl">Competitive programming</h3>
        <div className="mt-7 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <dl className="flex flex-wrap gap-x-10 gap-y-6">
            {competitiveProgramming.figures.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse">
                <dt className="mt-1">{figure.label}</dt>
                <dd className="font-display text-4xl font-black tracking-tight sm:text-5xl">{figure.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {competitiveProgramming.profiles.map((profile) => {
              const Icon = profileIcons[profile.name];
              return (
                <li key={profile.name}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center gap-2.5 rounded-full bg-white px-5 font-semibold text-[#0d1836] transition-transform hover:-translate-y-0.5"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
                    {profile.name}
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
