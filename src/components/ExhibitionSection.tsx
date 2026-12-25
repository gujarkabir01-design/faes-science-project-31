import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  EXHIBITION_CATEGORIES,
  EXHIBITION_PROJECTS,
  STUDENT_ACTIVITIES,
  type ExhibitionCategory,
  type ExhibitionProject,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

function ScientificDiagram({ type }: { type: 'optics' | 'magnetism' }) {
  if (type === 'optics') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/60 to-purple-50/70 p-6">
        <svg
          viewBox="0 0 320 200"
          className="h-full max-h-48 w-full"
          role="img"
          aria-label="Diagram illustrating white light dispersing into blue, indigo, and violet spectrum rays through a triangular glass prism"
        >
          <line
            x1="18"
            y1="112"
            x2="132"
            y2="98"
            stroke="#1E293B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <polygon
            points="160,34 218,150 102,150"
            fill="rgba(255,255,255,0.85)"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="132" y1="98" x2="188" y2="86" stroke="#2563EB" strokeWidth="2.2" />
          <line x1="132" y1="98" x2="192" y2="96" stroke="#4F46E5" strokeWidth="2.2" />
          <line x1="132" y1="98" x2="197" y2="108" stroke="#7C3AED" strokeWidth="2.2" />
          <line
            x1="188"
            y1="86"
            x2="302"
            y2="72"
            stroke="#2563EB"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="192"
            y1="96"
            x2="302"
            y2="98"
            stroke="#4F46E5"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="197"
            y1="108"
            x2="302"
            y2="128"
            stroke="#7C3AED"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="199"
            y1="116"
            x2="302"
            y2="148"
            stroke="#9333EA"
            strokeWidth="2.2"
            strokeOpacity="0.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/60 to-purple-50/70 p-6">
      <svg
        viewBox="0 0 320 200"
        className="h-full max-h-48 w-full"
        role="img"
        aria-label="Diagram illustrating electromagnetic field lines passing through a coiled copper inductor loop"
      >
        <ellipse
          cx="160"
          cy="100"
          rx="116"
          ry="58"
          fill="none"
          stroke="#6D28D9"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeOpacity="0.55"
        />
        <ellipse
          cx="160"
          cy="100"
          rx="90"
          ry="40"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="1.75"
          strokeDasharray="5 5"
          strokeOpacity="0.65"
        />
        <rect
          x="108"
          y="78"
          width="104"
          height="44"
          rx="8"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <path
          d="M126 70 C118 70, 118 130, 126 130"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M142 70 C134 70, 134 130, 142 130"
          fill="none"
          stroke="#2563EB"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M158 70 C150 70, 150 130, 158 130"
          fill="none"
          stroke="#4F46E5"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M174 70 C166 70, 166 130, 174 130"
          fill="none"
          stroke="#6D28D9"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M190 70 C182 70, 182 130, 190 130"
          fill="none"
          stroke="#7C3AED"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="160" cy="100" r="3" fill="#0F172A" />
      </svg>
    </div>
  );
}

export function ExhibitionSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ExhibitionCategory>('All Projects');
  const [activeProject, setActiveProject] = useState<ExhibitionProject | null>(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? EXHIBITION_PROJECTS
      : EXHIBITION_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section
      id="science-exhibition"
      aria-labelledby="science-exhibition-title"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Introduction & Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-purple-700">
              Science Exhibition
            </p>
            <h2
              id="science-exhibition-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Featured student exhibits and live demonstrations
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Our science exhibition brings together working classroom models built to
              explain core scientific ideas through observation, testing, and clear
              presentation. Select any exhibit to inspect its materials and principles.
            </p>
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter science exhibition projects by category"
          className="mt-9 inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
        >
          {EXHIBITION_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-9 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isSelected
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Exhibit Project Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveProject(project)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-all duration-200 hover:border-blue-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                {project.image ? (
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <ScientificDiagram type={project.illustrationType ?? 'optics'} />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    <span className="font-mono tabular-nums text-blue-700">
                      {project.index}
                    </span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{project.category}</span>
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">
                  <span>View Project Details</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Student Learning Activities */}
        <div className="mt-16 border-t border-slate-200 pt-14 sm:mt-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">
              Student Learning Activities
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How visitors learn throughout the exhibition
            </h3>
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {STUDENT_ACTIVITIES.map((activity) => (
              <article
                key={activity.index}
                className="border-t border-slate-200 pt-5"
              >
                <p className="font-mono text-xs font-medium tabular-nums text-purple-700">
                  {activity.index}
                </p>
                <h4 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-900">
                  {activity.title}
                </h4>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {activity.format}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activity.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
              {activeProject.image ? (
                <SafeImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt ?? activeProject.title}
                  fallbackTitle={activeProject.title}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <ScientificDiagram
                  type={activeProject.illustrationType ?? 'optics'}
                />
              )}
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-slate-500">
                <span className="font-mono tabular-nums text-blue-700">
                  {activeProject.index}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeProject.category}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeProject.subtitle}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {activeProject.summary}
              </p>

              <div className="mt-6 space-y-5 border-t border-slate-100 pt-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Scientific Principle
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {activeProject.principle}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Key Materials Used
                  </h4>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {activeProject.materials.map((material) => (
                      <li
                        key={material}
                        className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700"
                      >
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Student Learning Outcome
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {activeProject.learningOutcome}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex min-h-10 items-center justify-center rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
