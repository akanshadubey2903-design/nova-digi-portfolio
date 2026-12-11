import { ArrowLeft, ArrowRight, CheckCircle2, Info, UserCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import {
  PORTFOLIO_CASE_STUDIES,
  SERVICES,
  type CaseStudyItem,
  type ServiceItem,
} from '../data/agencyData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectService: (service: ServiceItem) => void;
  onInquire: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onSelectService,
  onInquire,
}: ServiceDetailModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);
  const isOpen = Boolean(service);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    skipFocusRestoreRef.current = false;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (!skipFocusRestoreRef.current) {
        previousFocusRef.current?.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (service && panelRef.current) {
      panelRef.current.scrollTop = 0;
    }
  }, [service?.id]);

  const currentIndex = service ? SERVICES.findIndex((item) => item.id === service.id) : -1;
  const prevService = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
  const nextService =
    currentIndex >= 0 && currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;

  return (
    <AnimatePresence>
      {service && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-xs"
          />

          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Gradient Modal Header */}
            <div className="bg-gradient-to-r from-[#172554] via-[#25246E] to-[#4C1D95] px-6 py-6 text-white sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#C4B5FD] tabular-nums">
                    {service.number} · {service.kicker}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold leading-snug text-white"
                  >
                    {service.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close service details"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-slate-600">{service.fullOverview}</p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold text-[#172554]">Core Deliverables</p>
                <ul className="mt-3 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">Best Suited For</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#172554]">{service.idealFor}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Typical Cadence</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#172554]">{service.cadence}</p>
                </div>
              </div>

              {/* Prev/Next Service Navigation + Inquire CTA */}
              <div className="mt-7 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevService}
                    onClick={() => prevService && onSelectService(prevService)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#172554] hover:text-[#172554] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextService}
                    onClick={() => nextService && onSelectService(nextService)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#172554] hover:text-[#172554] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    skipFocusRestoreRef.current = true;
                    onInquire(service.title);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#172554] to-[#6D28D9] px-5 py-2 text-sm font-semibold text-white transition-all hover:from-[#7C3AED] hover:to-[#5B21B6] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface CaseStudyModalProps {
  study: CaseStudyItem | null;
  onClose: () => void;
  onSelectCaseStudy: (study: CaseStudyItem) => void;
  onRequestSimilar: () => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onSelectCaseStudy,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);
  const isOpen = Boolean(study);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    skipFocusRestoreRef.current = false;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (!skipFocusRestoreRef.current) {
        previousFocusRef.current?.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (study && panelRef.current) {
      panelRef.current.scrollTop = 0;
    }
  }, [study?.id]);

  const currentIndex = study
    ? PORTFOLIO_CASE_STUDIES.findIndex((item) => item.id === study.id)
    : -1;
  const prevStudy = currentIndex > 0 ? PORTFOLIO_CASE_STUDIES[currentIndex - 1] : null;
  const nextStudy =
    currentIndex >= 0 && currentIndex < PORTFOLIO_CASE_STUDIES.length - 1
      ? PORTFOLIO_CASE_STUDIES[currentIndex + 1]
      : null;

  return (
    <AnimatePresence>
      {study && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-xs"
          />

          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Gradient Modal Header */}
            <div className="bg-gradient-to-r from-[#172554] via-[#25246E] to-[#4C1D95] px-6 py-6 text-white sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#C4B5FD]">
                    <span className="font-semibold text-white">{study.label}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{study.brandName}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{study.industry}</span>
                  </p>
                  <h3
                    id="case-study-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold leading-snug text-white"
                  >
                    {study.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close case study details"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Demo Project Disclosure */}
              <div className="flex items-start gap-2.5 rounded-xl border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-4 py-3 text-xs leading-relaxed text-slate-700">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#172554]">DEMO PROJECT:</strong>{' '}
                  Illustrative marketing strategy blueprint prepared for portfolio demonstration. No
                  real client relationship or performance statistics are implied.
                </span>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <img
                  src={study.imagePath}
                  alt={study.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="mt-6 space-y-6">
                {study.sections.map((section) => (
                  <div
                    key={section.id}
                    className="border-t border-slate-100 pt-5 first:border-t-0 first:pt-0"
                  >
                    <h4 className="font-display text-base font-bold text-[#172554]">
                      {section.title}
                    </h4>

                    {section.type === 'text' && section.text && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.text}</p>
                    )}

                    {section.type === 'persona' && section.persona && (
                      <div className="mt-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#172554]">
                          <UserCheck className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
                          <span>{section.persona.label}</span>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600">{section.persona.profile}</p>
                        <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                          <div>
                            <dt className="font-semibold text-[#172554]">Goals</dt>
                            <dd className="mt-1 leading-relaxed text-slate-600">
                              {section.persona.goals}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#172554]">Pain Points</dt>
                            <dd className="mt-1 leading-relaxed text-slate-600">
                              {section.persona.painPoints}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#172554]">Buying Triggers</dt>
                            <dd className="mt-1 leading-relaxed text-slate-600">
                              {section.persona.buyingTriggers}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    )}

                    {section.type === 'list' && section.items && (
                      <ul className="mt-2.5 space-y-2">
                        {section.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                          >
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0 text-[#7C3AED]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.type === 'calendar' && section.calendar && (
                      <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                          <thead className="bg-[#F8FAFC] text-[#172554]">
                            <tr>
                              <th className="px-3.5 py-2.5 font-semibold">Day</th>
                              <th className="px-3.5 py-2.5 font-semibold">Format</th>
                              <th className="px-3.5 py-2.5 font-semibold">Topic &amp; Angle</th>
                              <th className="px-3.5 py-2.5 font-semibold">Goal</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 bg-white">
                            {section.calendar.map((row) => (
                              <tr key={row.day}>
                                <td className="px-3.5 py-2.5 font-semibold text-[#7C3AED] whitespace-nowrap">
                                  {row.day}
                                </td>
                                <td className="px-3.5 py-2.5 font-medium text-[#172554] whitespace-nowrap">
                                  {row.format}
                                </td>
                                <td className="px-3.5 py-2.5 text-slate-700">{row.topic}</td>
                                <td className="px-3.5 py-2.5 text-slate-500 whitespace-nowrap">
                                  {row.objective}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevStudy}
                    onClick={() => prevStudy && onSelectCaseStudy(prevStudy)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#172554] hover:text-[#172554] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous Project</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextStudy}
                    onClick={() => nextStudy && onSelectCaseStudy(nextStudy)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#172554] hover:text-[#172554] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <span>Next Project</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    skipFocusRestoreRef.current = true;
                    onRequestSimilar();
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#172554] to-[#6D28D9] px-5 py-2 text-sm font-semibold text-white transition-all hover:from-[#7C3AED] hover:to-[#5B21B6] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                >
                  <span>Plan a Similar Campaign</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
