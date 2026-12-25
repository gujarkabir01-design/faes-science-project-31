import { ExternalLink } from 'lucide-react';
import { NAV_ITEMS, STUDY_MISSION_URL } from '../data/siteData';
import { FaesLogo } from './FaesLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href="#home"
              className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <FaesLogo />
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              An educational school science initiative showcasing innovative learning
              ideas, practical science projects, and digital education.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-blue-700 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href={STUDY_MISSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-purple-700 transition-colors hover:text-purple-900 whitespace-nowrap shrink-0"
            >
              <span>Visit Study Mission</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} FAES Science Project. Educational school showcase.</p>
          <p>
            Companion digital quiz platform:{' '}
            <a
              href={STUDY_MISSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-700 hover:text-purple-700 hover:underline"
            >
              mission-quiz.vercel.app
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
