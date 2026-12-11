import {
  ArrowUpRight,
  Check,
  Compass,
  FileText,
  Mail,
  Megaphone,
  Search,
  Share2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, type ServiceIconKey, type ServiceItem } from '../data/agencyData';

interface ServicesSectionProps {
  onLearnMore: (service: ServiceItem) => void;
}

const ICON_MAP: Record<ServiceIconKey, typeof Search> = {
  search: Search,
  share: Share2,
  fileText: FileText,
  mail: Mail,
  megaphone: Megaphone,
  compass: Compass,
};

export function ServicesSection({ onLearnMore }: ServicesSectionProps) {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-16 sm:py-24">
      {/* Subtle purple ambient background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[480px] bg-[radial-gradient(ellipse_at_20%_80%,rgba(124,58,237,0.06),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7C3AED]">Our Services</p>
            <h2 className="mt-2.5 text-balance font-display text-2xl font-bold tracking-tight text-[#172554] sm:text-4xl">
              Six specialized capabilities built to compound together.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every engagement combines clear strategy, creative execution, and accountable
              reporting. Explore our six core marketing services below.
            </p>
          </div>

          <p className="shrink-0 text-xs font-medium text-slate-500">
            Select Learn More on any card for full deliverables
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.36,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/[0.04] transition-all duration-200 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-xl hover:shadow-[#7C3AED]/[0.1] sm:p-7"
              >
                {/* Top navy-to-purple gradient hairline accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#172554] via-[#7C3AED] to-[#A78BFA] opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div>
                  {/* Icon + Editorial Index */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#172554] via-[#26256F] to-[#5B21B6] text-white shadow-sm shadow-[#172554]/20 transition-all duration-200 group-hover:scale-105 group-hover:from-[#7C3AED] group-hover:to-[#4C1D95] group-hover:shadow-md group-hover:shadow-[#7C3AED]/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xs font-medium text-[#7C3AED] tabular-nums">
                        {service.number}
                      </span>
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-medium text-slate-500">{service.kicker}</span>
                    </div>
                  </div>

                  {/* Service Title & Description */}
                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#172554]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>

                  {/* Key Features List */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-[#172554]">Key Features</p>
                    <ul className="mt-2.5 space-y-2">
                      {service.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Functional Learn More CTA */}
                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onLearnMore(service)}
                    className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#172554] transition-all duration-150 group-hover:border-[#7C3AED]/40 hover:border-transparent hover:bg-gradient-to-r hover:from-[#172554] hover:to-[#6D28D9] hover:text-white active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
