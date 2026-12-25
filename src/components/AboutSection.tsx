import { ABOUT_PILLARS } from '../data/siteData';

export function AboutSection() {
  return (
    <section
      id="about-us"
      aria-labelledby="about-us-title"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-700">About Us</p>
            <h2
              id="about-us-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              An educational initiative built for curious young minds
            </h2>
            <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-slate-600 sm:text-base">
              FAES Science Project is an educational initiative created to showcase
              innovative learning ideas, school science projects, and digital education.
              By bringing together physical classroom experiments and accessible online
              practice tools, it helps students explore how scientific concepts apply to
              everyday life.
            </p>
            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Whether visitors are discovering exhibition models for the first time or
              continuing their study through the Study Mission quiz platform, every part
              of this site is designed to stay clear, practical, and welcoming for
              students, teachers, and families.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {ABOUT_PILLARS.map((pillar) => (
                <article
                  key={pillar.index}
                  className="grid gap-4 py-7 sm:grid-cols-12 sm:items-start"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm font-medium tabular-nums text-purple-700">
                      {pillar.index}.
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
