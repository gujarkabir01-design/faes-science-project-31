import {
  ArrowUpRight,
  BrainCircuit,
  Compass,
  FlaskConical,
  Lightbulb,
  MonitorSmartphone,
} from 'lucide-react';
import { STUDY_MISSION_URL } from '../data/siteData';

export function FeaturesSection() {
  return (
    <section
      id="project-features"
      aria-labelledby="project-features-title"
      className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">Project Features</p>
          <h2
            id="project-features-title"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Five pillars connecting science practice with digital education
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
            Every section of FAES Science Project supports hands-on exploration, clear
            understanding, and student-driven creativity.
          </p>
        </div>

        {/* Asymmetric bento layout */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* 01. Digital Learning (Wide anchor card) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:border-blue-300 hover:shadow-sm lg:col-span-2">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <MonitorSmartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-medium text-slate-500">
                01 · Connected Education
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
                Digital Learning
              </h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
                Bring classroom science topics into clean, device-friendly formats so
                students can read project summaries, review scientific principles, and
                revisit lessons from any desktop, tablet, or mobile browser.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-sm">
              <span className="text-slate-500">Accessible web resources</span>
              <a
                href="#science-exhibition"
                className="inline-flex items-center gap-1 font-semibold text-blue-700 transition-colors hover:text-blue-800 whitespace-nowrap shrink-0"
              >
                <span>Browse Exhibits</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 02. Interactive Quizzes (Linked to Study Mission) */}
          <article className="flex flex-col justify-between rounded-2xl border border-purple-200 bg-gradient-to-br from-white via-white to-purple-50/60 p-7 transition-all duration-200 hover:border-purple-400 hover:shadow-sm">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <BrainCircuit className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-medium text-purple-700">
                02 · Study Mission Link
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-900">
                Interactive Quizzes
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Reinforce key science topics through direct online quiz practice on the
                companion Study Mission platform.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-purple-100">
              <a
                href={STUDY_MISSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-purple-700 transition-colors hover:text-purple-900 whitespace-nowrap shrink-0"
              >
                <span>Visit Study Mission</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 03. Science Projects */}
          <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:border-blue-300 hover:shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-medium text-slate-500">
              03 · Working Models
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-900">
              Science Projects
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Showcase tabletop experiments covering renewable energy, robotics sensors,
              water filtration, optics, and electromagnetic induction with clear material
              lists and principles.
            </p>
          </article>

          {/* 04. Educational Activities */}
          <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:border-indigo-300 hover:shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-medium text-slate-500">
              04 · Active Participation
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-900">
              Educational Activities
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Engage students with live station demonstrations, observation worksheets,
              peer design reviews, and guided post-exhibition quiz challenges.
            </p>
          </article>

          {/* 05. Student Innovation */}
          <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:border-purple-300 hover:shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-medium text-slate-500">
              05 · Creative Problem Solving
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-900">
              Student Innovation
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Encourage learners to turn everyday observations into testable prototypes,
              documenting hypotheses, challenges, and improvements along the way.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
