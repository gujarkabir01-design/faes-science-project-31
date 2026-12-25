import { ArrowRight, ExternalLink } from 'lucide-react';
import { HERO_BANNER_IMAGE, STUDY_MISSION_URL } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_75%_60%_at_50%_-10%,rgba(29,78,216,0.08),rgba(109,40,217,0.05)_50%,transparent_80%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 text-sm font-semibold text-blue-700">
              Welcome to our school science initiative
            </p>
            <h1
              id="hero-title"
              className="font-display text-[clamp(2.25rem,4.6vw,3.85rem)] font-extrabold leading-[1.06] tracking-tight text-slate-900"
            >
              FAES{' '}
              <span className="bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent">
                SCIENCE PROJECT
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-prose text-[15px] leading-relaxed text-slate-600 sm:text-base">
              A student-led educational platform showcasing practical school science
              projects, live exhibition demonstrations, hands-on classroom activities,
              and digital learning through Study Mission.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={STUDY_MISSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Visit Study Mission</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#science-exhibition"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-200 hover:border-blue-300 hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Explore Exhibition</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Science Exhibition Banner */}
        <figure className="mt-10 sm:mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <SafeImage
              src={HERO_BANNER_IMAGE}
              alt="Bright modern school science exhibition hall with students presenting solar energy, prism optics, and robotics models"
              fallbackTitle="FAES Science Exhibition Hall"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.015]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8 text-white">
              <div>
                <p className="text-xs font-medium text-blue-200">
                  School Science Exhibition · Interactive Demonstrations
                </p>
                <p className="mt-1 font-display text-lg font-bold tracking-tight sm:text-2xl">
                  Connecting Classroom Curiosity with Real Experiments
                </p>
              </div>
              <p className="text-xs text-slate-200 sm:text-right sm:text-sm whitespace-nowrap shrink-0">
                Physics · Robotics · Clean Water · Digital Learning
              </p>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
