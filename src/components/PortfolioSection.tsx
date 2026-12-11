import { ArrowUpRight, BookOpen, Layers, Shirt, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_CASE_STUDIES, type CaseStudyItem } from '../data/agencyData';

interface PortfolioSectionProps {
  onSelectCaseStudy: (study: CaseStudyItem) => void;
}

const BRAND_ICONS: Record<string, typeof Sparkles> = {
  glowskin: Sparkles,
  'urban-aura': Shirt,
  learnsphere: BookOpen,
};

function CaseStudyMedia({
  src,
  alt,
  brandName,
  label,
}: {
  src: string;
  alt: string;
  brandName: string;
  label: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#172554] via-[#2E1A72] to-[#7C3AED] p-6 text-center text-white">
        <Layers className="h-7 w-7 text-white/80" aria-hidden="true" />
        <p className="mt-3 font-display text-base font-bold">{brandName}</p>
        <p className="mt-1 text-xs text-white/80">{label}</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        loading="lazy"
        decoding="async"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172554]/30 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
    </div>
  );
}

export function PortfolioSection({ onSelectCaseStudy }: PortfolioSectionProps) {
  return (
    <section id="work" className="border-y border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7C3AED]">Our Work &amp; Portfolio</p>
            <h2 className="mt-2.5 text-balance font-display text-2xl font-bold tracking-tight text-[#172554] sm:text-4xl">
              Three illustrative digital marketing case studies.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore how Nova Digital approaches audience research, brand positioning, content
              calendars, and acquisition across three{' '}
              <strong className="font-semibold text-[#172554]">DEMO PROJECTS</strong>. No real
              clients or campaign metrics are fabricated.
            </p>
          </div>

          <p className="shrink-0 text-xs font-medium text-slate-500">
            All 3 case studies are illustrative demo blueprints
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CASE_STUDIES.map((study, index) => {
            const BrandIcon = BRAND_ICONS[study.id] ?? Sparkles;
            return (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm shadow-slate-900/[0.04] transition-all duration-200 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-xl hover:shadow-[#7C3AED]/[0.1]"
              >
                <CaseStudyMedia
                  src={study.imagePath}
                  alt={study.imageAlt}
                  brandName={study.brandName}
                  label={study.label}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Clear DEMO PROJECT + Industry Header Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                        <span className="font-semibold text-[#7C3AED]">{study.label}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.industry}</span>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#172554] transition-colors duration-200 group-hover:bg-[#7C3AED] group-hover:text-white">
                        <BrandIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-3 font-display text-xs font-semibold tracking-wide text-slate-500">
                      Brand: <span className="text-[#172554]">{study.brandName}</span>
                    </p>

                    <h3 className="mt-1 font-display text-xl font-bold leading-snug text-[#172554]">
                      {study.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{study.summary}</p>

                    <div className="mt-4 border-t border-slate-100 pt-4">
                      <p className="text-xs font-medium text-slate-500">Inside This Blueprint</p>
                      <p className="mt-1 text-xs font-medium text-slate-700">
                        {study.blueprintTags.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(study)}
                      className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#172554] transition-all duration-150 group-hover:border-[#7C3AED]/40 hover:border-transparent hover:bg-gradient-to-r hover:from-[#172554] hover:to-[#6D28D9] hover:text-white active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
