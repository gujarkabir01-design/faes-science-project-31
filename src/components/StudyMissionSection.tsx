import { ArrowUpRight, BookOpenCheck, ExternalLink, Laptop, Layers } from 'lucide-react';
import { STUDY_MISSION_IMAGE, STUDY_MISSION_URL } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function StudyMissionSection() {
  return (
    <section
      id="study-mission"
      aria-labelledby="study-mission-title"
      className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-purple-700">
              Digital Learning Platform
            </p>
            <h2
              id="study-mission-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Study Mission
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            External learning companion · Opens in a new tab
          </p>
        </div>

        {/* Entire showcase card is clickable and navigates to Study Mission */}
        <a
          href={STUDY_MISSION_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Study Mission digital learning platform at mission-quiz.vercel.app in a new tab"
          className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-purple-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
        >
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="mb-5 flex items-center gap-3 text-xs font-medium text-slate-500">
                  <span>Interactive Quizzes</span>
                  <span aria-hidden="true">·</span>
                  <span>Self-Paced Practice</span>
                  <span aria-hidden="true">·</span>
                  <span>Open Access</span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Practice science concepts on the Study Mission quiz platform
                </h3>

                <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-slate-600 sm:text-base">
                  Study Mission is our companion digital education portal built for
                  students who want to test their understanding, revisit core science
                  topics, and keep learning interactively before and after the exhibition.
                </p>

                <dl className="mt-8 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-3">
                  <div>
                    <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <BookOpenCheck
                        className="h-4 w-4 text-blue-700 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Topic Quizzes</span>
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-600">
                      Structured practice questions to check concept mastery.
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Laptop
                        className="h-4 w-4 text-purple-700 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Web Friendly</span>
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-600">
                      Accessible on classroom laptops, tablets, and phones.
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Layers
                        className="h-4 w-4 text-indigo-700 shrink-0"
                        aria-hidden="true"
                      />
                      <span>No Sign-Up Needed</span>
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-600">
                      Click straight through to begin practicing right away.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                <span className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-purple-700 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 group-hover:from-blue-800 group-hover:to-purple-800 whitespace-nowrap shrink-0">
                  <span>Visit Study Mission</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 transition-colors group-hover:text-purple-700">
                  <span>mission-quiz.vercel.app</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-full overflow-hidden bg-slate-100">
              <SafeImage
                src={STUDY_MISSION_IMAGE}
                alt="Minimalist white student desk with laptop and tablet showing blue and purple scientific quiz visuals, notebook, and glass prism"
                fallbackTitle="Study Mission Digital Platform"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}
