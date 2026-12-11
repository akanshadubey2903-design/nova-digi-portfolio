import { ArrowRight, Check, Info, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PRICING_COMPARISON_ROWS,
  PRICING_PACKAGES,
  formatInr,
  type PricingTier,
} from '../data/agencyData';

interface PricingSectionProps {
  onSelectPackage: (tier: PricingTier) => void;
}

function ComparisonCell({
  value,
  highlighted = false,
}: {
  value: string | boolean;
  highlighted?: boolean;
}) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex items-center gap-1.5 font-medium text-[#172554]">
        <Check
          className={`h-4 w-4 shrink-0 ${highlighted ? 'text-[#7C3AED]' : 'text-[#172554]'}`}
          aria-hidden="true"
        />
        <span>Included</span>
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 text-slate-500">
        <Minus className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Not included</span>
      </span>
    );
  }

  return (
    <span className={highlighted ? 'font-semibold text-[#7C3AED]' : 'font-medium text-slate-700'}>
      {value}
    </span>
  );
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_75%_10%,rgba(124,58,237,0.06),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#7C3AED]">Pricing</p>
          <h2 className="mt-2.5 text-balance font-display text-2xl font-bold tracking-tight text-[#172554] sm:text-4xl">
            Transparent digital marketing packages built around growth stage.
          </h2>
        </div>

        {/* Clear Illustrative Notice Banner */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#7C3AED]/25 bg-[#F8FAFC] px-4 py-3.5 text-sm leading-relaxed text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#172554]">Illustrative Portfolio Pricing:</strong>{' '}
            All package rates shown in Indian Rupees (INR) are illustrative examples created for
            portfolio demonstration only. Services are not currently being sold commercially.
          </p>
        </div>

        {/* Three Package Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PRICING_PACKAGES.map((tier, index) => {
            const isFeatured = tier.featured;

            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 transition-all duration-200 sm:p-8 ${
                  isFeatured
                    ? 'bg-gradient-to-br from-[#172554] via-[#1E2B6B] to-[#4C1D95] text-white shadow-xl shadow-[#172554]/18 hover:-translate-y-1'
                    : 'border border-slate-200/90 bg-white text-[#172554] shadow-sm shadow-slate-900/[0.04] hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-xl hover:shadow-[#7C3AED]/[0.08]'
                }`}
              >
                {isFeatured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#A78BFA] via-[#7C3AED] to-[#C4B5FD]"
                  />
                )}

                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-bold">{tier.name} Package</h3>
                    <span
                      className={`text-xs font-semibold ${
                        isFeatured ? 'text-[#C4B5FD]' : 'text-slate-500'
                      }`}
                    >
                      {isFeatured ? 'Most Popular · Illustrative' : 'Illustrative'}
                    </span>
                  </div>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isFeatured ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div
                    className={`mt-6 border-y py-5 ${
                      isFeatured ? 'border-white/15' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                        {formatInr(tier.monthlyInr)}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          isFeatured ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        /month
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        isFeatured ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      Illustrative monthly sample rate
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-snug">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#A78BFA]' : 'text-[#7C3AED]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isFeatured ? 'text-slate-100' : 'text-slate-700'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(tier)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isFeatured
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-md shadow-[#7C3AED]/25 hover:from-[#8B5CF6] hover:to-[#7C3AED] focus-visible:outline-white'
                        : 'bg-gradient-to-r from-[#172554] to-[#2E1A72] text-white hover:from-[#7C3AED] hover:to-[#6D28D9] focus-visible:outline-[#7C3AED]'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Pricing Comparison Matrix */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-bold text-[#172554] sm:text-2xl">
                Package Comparison
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Side-by-side overview of deliverables across all three illustrative plans.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              <span className="sm:hidden">Swipe table horizontally · </span>
              Portfolio sample rates · Not for commercial sale
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC]">
                  <th className="px-5 py-4 font-display text-xs font-semibold text-slate-500">
                    Deliverable
                  </th>
                  <th className="px-5 py-4 font-display text-sm font-bold text-[#172554]">
                    Starter <span className="ml-1 font-mono text-xs font-medium text-slate-500 tabular-nums">₹4,999/mo</span>
                  </th>
                  <th className="bg-[#7C3AED]/[0.06] px-5 py-4 font-display text-sm font-bold text-[#172554]">
                    Growth <span className="ml-1 font-mono text-xs font-semibold text-[#7C3AED] tabular-nums">₹9,999/mo</span>
                  </th>
                  <th className="px-5 py-4 font-display text-sm font-bold text-[#172554]">
                    Premium <span className="ml-1 font-mono text-xs font-medium text-slate-500 tabular-nums">₹19,999/mo</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-medium text-[#172554]">{row.feature}</td>
                    <td className="px-5 py-3.5 text-xs">
                      <ComparisonCell value={row.starter} />
                    </td>
                    <td className="bg-[#7C3AED]/[0.04] px-5 py-3.5 text-xs">
                      <ComparisonCell value={row.growth} highlighted />
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <ComparisonCell value={row.premium} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
