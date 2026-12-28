import { ArrowUp } from "lucide-react";
import { personalInfo } from "../data/portfolio-data.js";

export default function Footer() {
  return (
    <footer className="on-color bg-[#0d1836] text-white">
      <div className="mx-auto flex max-w-[77.5rem] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 sm:px-8">
        <p className="text-cobalt-soft">
          &copy; {new Date().getFullYear()} {personalInfo.name}
        </p>
        <a href="#home" className="inline-flex items-center gap-2 py-2 font-semibold underline-offset-4 hover:underline">
          Back to top
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
