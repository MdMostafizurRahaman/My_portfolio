import { ArrowUpRight, ChevronDown } from "lucide-react";
import Section from "./ui/section.jsx";

export default function ResearchSection() {
  return (
    <Section id="research" bare>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-3 text-sm font-semibold text-primary">
            <img src="/img/nirvor-logo.png" alt="VisionForge" loading="lazy" width="72" height="72" className="rounded-xl border" />
            <div>
              <p className="text-xs uppercase tracking-[0.16em]">Master’s thesis</p>
              <p className="mt-1 flex items-center gap-2 text-muted-foreground">
                <span className="size-2 rounded-full bg-emerald-500" /> Research in progress
              </p>
            </div>
          </div>
          <h2 id="research-title" className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl">Nirvor<span className="text-primary">AI</span></h2>
          <p className="mt-3 font-display text-2xl font-bold leading-tight">An Affordable Offline AI Assistant for People with Visual Impairments</p>
          <p className="mt-5 leading-7 text-muted-foreground">
            I’m exploring how a low-cost wearable could help blind and low-vision people in Bangladesh identify objects and notice nearby obstacles. The goal is to answer questions about their surroundings in spoken Bangla, even without internet access.
          </p>
          <div className="mt-6 flex items-center gap-3 border-t pt-5">
            <img src="/img/du.png" alt="" width="64" height="48" className="rounded-lg bg-white" />
            <div className="text-sm">
              <p className="font-bold">Institute of Information Technology, University of Dhaka</p>
              <p className="mt-1 text-muted-foreground">Supervised by Md Saeed Siddik</p>
            </div>
          </div>
        </div>
        <div>
          <a href="/img/nirvor-cover.png" target="_blank" rel="noopener noreferrer" className="group block rounded-2xl">
            <img src="/img/nirvor-cover.png" alt="NirvorAI concept showing a wearable camera and examples of spoken Bangla prompts for a mug, an obstacle and a park path." loading="lazy" width="1672" height="941" className="w-full rounded-2xl border shadow-lg" />
            <span className="mt-3 flex items-center justify-end gap-1 text-sm font-semibold text-primary group-hover:underline">View full concept <ArrowUpRight size={16} /></span>
          </a>
          <details className="group mt-5 rounded-2xl bg-muted px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold">
              How would NirvorAI work offline?
              <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-5 leading-7 text-muted-foreground">
              The proposed device pairs a camera with a distance sensor and processes images and speech locally. I’m investigating whether a small AI model can respond quickly to familiar scenes and spend more time on uncertain ones. I plan to compare response times and accuracy on the device.
            </p>
          </details>
        </div>
      </div>
    </Section>
  );
}
