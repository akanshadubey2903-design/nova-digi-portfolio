import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { HERO_PILLARS } from '../data/agencyData';

interface HeroProps {
  onGetStarted: () => void;
  onExploreServices: () => void;
}

export function Hero({ onGetStarted, onExploreServices }: HeroProps) {
  const [activePillarId, setActivePillarId] = useState<string>(HERO_PILLARS[0].id);
  const [heroImageError, setHeroImageError] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activePillar =
    HERO_PILLARS.find((pillar) => pillar.id === activePillarId) ?? HERO_PILLARS[0];

  const selectTabByIndex = (nextIndex: number) => {
    const next = HERO_PILLARS[nextIndex];
    if (!next) return;
    setActivePillarId(next.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectTabByIndex((currentIndex + 1) % HERO_PILLARS.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectTabByIndex((currentIndex - 1 + HERO_PILLARS.length) % HERO_PILLARS.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectTabByIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectTabByIndex(HERO_PILLARS.length - 1);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle top-right purple ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_80%_10%,rgba(124,58,237,0.09),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Agency Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-sm font-medium text-[#7C3AED]">
              Nova Digital <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>{' '}
              <span className="text-slate-600">Turning Ideas Into Digital Growth.</span>
            </p>

            <h1 className="mt-4 max-w-xl text-balance font-display text-[clamp(2rem,4.1vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-[#172554]">
              Grow Your Business With Smarter Digital Marketing.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              We partner with ambitious brands to unite search visibility, creative storytelling,
              and targeted acquisition—turning disconnected marketing efforts into a steady engine
              for measurable growth.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#172554] via-[#25246E] to-[#4C1D95] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#172554]/15 transition-all duration-150 hover:from-[#7C3AED] hover:to-[#6D28D9] hover:shadow-lg hover:shadow-[#7C3AED]/25 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#172554] transition-all duration-150 hover:border-[#7C3AED] hover:bg-[#F8FAFC] hover:text-[#7C3AED] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
              >
                Explore Our Services
              </button>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
                <div>
                  <p className="font-display text-sm font-semibold text-[#172554]">
                    Strategy First
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Audience research and positioning clarity before committing ad spend.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-[#172554]">
                    Creative Craft
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Consistent messaging built for search intent and modern social feeds.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-[#172554]">
                    Measurable Growth
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Every campaign tracked against qualified leads and pipeline goals.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bespoke Architectural Digital Growth Visual + Interactive Stage Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#172554] via-[#1D2B64] to-[#3B1D8E] text-white shadow-xl shadow-[#172554]/12">
              {/* Top Editorial Visual Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
                {heroImageError ? (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#172554] via-[#2E1A72] to-[#7C3AED] p-6">
                    <Layers className="h-10 w-10 text-white/75" aria-hidden="true" />
                  </div>
                ) : (
                  <img
                    src="/src/assets/images/hero_marketing_visual_1796967220248.jpg"
                    alt="Ascending architectural midnight navy steps and translucent violet glass prisms illustrating structured digital growth"
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#172554] via-[#172554]/40 to-transparent"
                />
              </div>

              {/* Interactive Strategy Framework */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#DDD6FE]">
                      <Layers className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                      <span>Growth Architecture</span>
                    </div>
                    <span className="font-mono text-xs text-slate-300 tabular-nums">
                      Stage {activePillar.step} / 03
                    </span>
                  </div>

                  {/* Interactive Stage Selector */}
                  <div
                    role="tablist"
                    aria-label="Digital marketing funnel stages"
                    className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-white/10 p-1 sm:gap-1.5"
                  >
                    {HERO_PILLARS.map((pillar, index) => {
                      const isActive = pillar.id === activePillar.id;
                      return (
                        <button
                          key={pillar.id}
                          ref={(el) => {
                            tabRefs.current[index] = el;
                          }}
                          id={`hero-tab-${pillar.id}`}
                          type="button"
                          role="tab"
                          tabIndex={isActive ? 0 : -1}
                          aria-selected={isActive}
                          aria-controls={`hero-tabpanel-${pillar.id}`}
                          onClick={() => setActivePillarId(pillar.id)}
                          onKeyDown={(e) => handleTabKeyDown(e, index)}
                          className={`min-h-[40px] rounded-lg px-1.5 py-2 text-[11px] font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-2.5 sm:text-xs ${
                            isActive
                              ? 'bg-[#7C3AED] text-white shadow-sm'
                              : 'text-slate-200 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {pillar.step}. {pillar.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Stage Details */}
                  <motion.div
                    key={activePillar.id}
                    id={`hero-tabpanel-${activePillar.id}`}
                    role="tabpanel"
                    aria-labelledby={`hero-tab-${activePillar.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-5"
                  >
                    <h2 className="text-balance font-display text-lg font-bold leading-snug text-white sm:text-xl">
                      {activePillar.headline}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {activePillar.summary}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-4">
                      {activePillar.channels.map((channel) => (
                        <li
                          key={channel}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-white"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]"
                            aria-hidden="true"
                          />
                          <span>{channel}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/15 pt-4 text-xs text-slate-300">
                  <span>Integrated 6-service agency model</span>
                  <button
                    type="button"
                    onClick={onExploreServices}
                    className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#C4B5FD] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    <span>View capabilities</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
