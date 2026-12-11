import {
  BarChart3,
  Compass,
  Layers,
  Lightbulb,
  MessageSquareText,
  Palette,
  SearchCheck,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  ABOUT_APPROACH,
  ABOUT_MISSION,
  ABOUT_VISION,
  WHY_CHOOSE_US,
} from '../data/agencyData';

const APPROACH_ICONS = [SearchCheck, Layers, Palette, TrendingUp];
const WHY_ICONS = [Lightbulb, Sparkles, BarChart3, MessageSquareText];

export function AboutSection() {
  const [storyImageError, setStoryImageError] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24"
    >
      {/* Subtle purple ambient background gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_85%_15%,rgba(124,58,237,0.07),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-6xl space-y-16 px-4 sm:space-y-20 sm:px-6 lg:px-8">
        {/* 1. Our Story: Editorial 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-sm font-medium text-[#7C3AED]">About Us · Our Story</p>
            <h2 className="mt-2.5 text-balance font-display text-2xl font-bold tracking-tight text-[#172554] sm:text-4xl">
              Turning ideas into digital growth through strategy and creative craft.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Nova Digital was created around a straightforward observation: many capable
              businesses have strong products and services, yet struggle to translate that value
              into consistent online visibility and qualified customer inquiries.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Instead of treating SEO, social media, content, email, and paid advertising as
              isolated tasks, we connect them into one cohesive system—helping businesses attract
              the right audience, communicate clearly, and grow with confidence.
            </p>

            {/* Clean Architectural Growth Motif */}
            <div className="mt-7 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-sm font-bold text-[#172554]">Full-Funnel</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Connected organic, creative, and paid workflows.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#172554]">Practical</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Roadmaps built around real team capacity and goals.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#172554]">Accountable</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Honest diagnostics without inflated vanity claims.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Illustration / Studio Photography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/[0.05]">
              <div className="relative flex-1 overflow-hidden bg-slate-100">
                {storyImageError ? (
                  <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#172554] via-[#26256F] to-[#7C3AED] p-8 text-center text-white">
                    <Layers className="h-10 w-10 text-white/80" aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-semibold">
                      Nova Digital Strategy Studio
                    </p>
                  </div>
                ) : (
                  <img
                    src="/src/assets/images/about_agency_story_1796967856897.jpg"
                    alt="Minimalist creative strategy studio table with architectural sketchbook, midnight navy swatches, and violet glass prism"
                    referrerPolicy="no-referrer"
                    onError={() => setStoryImageError(true)}
                    className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-white px-6 py-4 text-xs">
                <span className="font-semibold text-[#172554]">
                  Nova Digital · Strategy &amp; Creative Studio
                </span>
                <span className="text-slate-500">Research · Positioning · Execution</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2. Our Mission & 3. Our Vision: Contrasting Editorial Pair */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm shadow-slate-900/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/40 hover:shadow-lg hover:shadow-[#7C3AED]/[0.07] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#172554] to-[#4C1D95] text-white shadow-sm">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-[#7C3AED]">{ABOUT_MISSION.title}</span>
              </div>

              <h3 className="mt-5 text-balance font-display text-2xl font-bold text-[#172554]">
                {ABOUT_MISSION.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {ABOUT_MISSION.description}
              </p>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#172554] via-[#1E2B6B] to-[#4C1D95] p-7 text-white shadow-lg shadow-[#172554]/12 transition-all duration-200 hover:-translate-y-0.5 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[#DDD6FE] ring-1 ring-white/20">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-[#C4B5FD]">{ABOUT_VISION.title}</span>
              </div>

              <h3 className="mt-5 text-balance font-display text-2xl font-bold text-white">
                {ABOUT_VISION.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {ABOUT_VISION.description}
              </p>
            </div>
          </motion.article>
        </div>

        {/* 4. Our Approach: Research, Strategy, Creativity & Performance */}
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#7C3AED]">Our Approach</p>
              <h3 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-[#172554] sm:text-3xl">
                Four connected stages from insight to measurable outcomes.
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-500">
              Research · Strategy · Creativity · Performance
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_APPROACH.map((stage, index) => {
              const Icon = APPROACH_ICONS[index] ?? SearchCheck;
              return (
                <motion.article
                  key={stage.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.34,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/[0.03] transition-all duration-200 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-lg hover:shadow-[#7C3AED]/[0.08]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#172554] to-[#7C3AED] opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#172554] transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-[#172554] group-hover:to-[#7C3AED] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#7C3AED] tabular-nums">
                      {stage.step}
                    </span>
                  </div>

                  <h4 className="mt-5 font-display text-lg font-bold text-[#172554]">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{stage.summary}</p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* 5. Why Choose Us: 4 Pillars + Architectural Visual */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/[0.03] sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#7C3AED]">Why Choose Nova Digital</p>
              <h3 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-[#172554] sm:text-3xl">
                Built on clarity, creative rigor, and honest communication.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                We focus on the fundamentals that actually move a business forward—disciplined
                planning, thoughtful creative work, verifiable metrics, and straightforward
                collaboration.
              </p>

              {/* Bespoke Inline SVG Growth Funnel Illustration */}
              <div className="mt-6 rounded-2xl border border-slate-100 bg-gradient-to-br from-[#F8FAFC] to-[#F3E8FF]/50 p-5">
                <svg
                  viewBox="0 0 360 120"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Architectural diagram connecting strategy, creative direction, data signals, and transparent reporting"
                >
                  <defs>
                    <linearGradient id="nova-bar-grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#172554" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                  {/* Baseline grid */}
                  <line x1="20" y1="98" x2="340" y2="98" stroke="#CBD5E1" strokeWidth="1.5" />
                  <line
                    x1="20"
                    y1="62"
                    x2="340"
                    y2="62"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="20"
                    y1="26"
                    x2="340"
                    y2="26"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  {/* Ascending Strategy Pillars */}
                  <rect x="34" y="66" width="48" height="32" rx="6" fill="#172554" opacity="0.88" />
                  <rect x="108" y="48" width="48" height="50" rx="6" fill="#312E81" />
                  <rect x="182" y="32" width="48" height="66" rx="6" fill="#5B21B6" />
                  <rect x="256" y="16" width="48" height="82" rx="6" fill="url(#nova-bar-grad)" />

                  {/* Connecting trajectory curve */}
                  <path
                    d="M58 58 C 110 42, 165 34, 280 12"
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="58" cy="58" r="4" fill="#FFFFFF" stroke="#172554" strokeWidth="2" />
                  <circle cx="132" cy="40" r="4" fill="#FFFFFF" stroke="#312E81" strokeWidth="2" />
                  <circle cx="206" cy="24" r="4" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="2" />
                  <circle cx="280" cy="12" r="4.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_US.map((reason, index) => {
                const Icon = WHY_ICONS[index] ?? Lightbulb;
                return (
                  <motion.article
                    key={reason.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.32,
                      delay: index * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition-all duration-200 hover:border-[#7C3AED]/40 hover:bg-white hover:shadow-md hover:shadow-[#7C3AED]/[0.07]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#172554] to-[#5B21B6] text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 font-display text-base font-bold text-[#172554]">
                      {reason.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {reason.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
