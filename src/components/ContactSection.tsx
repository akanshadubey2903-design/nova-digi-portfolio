import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  RotateCcw,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { type FormEvent, useEffect, useState } from 'react';
import { PRICING_PACKAGES, SERVICES } from '../data/agencyData';

export interface ContactSelection {
  interest: string;
  nonce: number;
}

interface ContactSectionProps {
  preselected: ContactSelection | null;
  onExploreServices: () => void;
}

interface FormValues {
  fullName: string;
  email: string;
  companyName: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  companyName?: string;
  service?: string;
  budget?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  ...PRICING_PACKAGES.map((tier) => `${tier.name} Package (Illustrative)`),
  'General Digital Marketing Inquiry',
];

const BUDGET_OPTIONS = [
  'Under ₹5,000 / month (Starter range)',
  '₹5,000 – ₹10,000 / month (Growth range)',
  '₹10,000 – ₹20,000 / month (Premium range)',
  '₹20,000+ / month (Custom multi-channel scope)',
  'Undecided — looking for strategic recommendation',
];

const PACKAGE_TO_BUDGET: Record<string, string> = {
  'Starter Package (Illustrative)': BUDGET_OPTIONS[0],
  'Growth Package (Illustrative)': BUDGET_OPTIONS[1],
  'Premium Package (Illustrative)': BUDGET_OPTIONS[2],
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ preselected, onExploreServices }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    companyName: '',
    service: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    if (preselected?.interest) {
      setValues((prev) => ({
        ...prev,
        service: preselected.interest,
        budget: PACKAGE_TO_BUDGET[preselected.interest] ?? prev.budget,
      }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.service;
        if (PACKAGE_TO_BUDGET[preselected.interest]) {
          delete next.budget;
        }
        return next;
      });
      setSubmittedData(null);
    }
  }, [preselected]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email format (e.g. name@company.com).';
    }
    if (!data.companyName.trim() || data.companyName.trim().length < 2) {
      nextErrors.companyName = 'Please enter your company or business name.';
    }
    if (!data.service) {
      nextErrors.service = 'Please select the service or package you are interested in.';
    }
    if (!data.budget) {
      nextErrors.budget = 'Please choose an illustrative project budget range.';
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      nextErrors.message =
        'Please share a short summary of your marketing goals (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedData(null);
      const fieldOrder: Array<[keyof FormErrors, string]> = [
        ['fullName', 'contact-full-name'],
        ['email', 'contact-email'],
        ['companyName', 'contact-company'],
        ['service', 'contact-service'],
        ['budget', 'contact-budget'],
        ['message', 'contact-message'],
      ];
      const firstInvalid = fieldOrder.find(([key]) => Boolean(validationErrors[key]));
      if (firstInvalid) {
        document.getElementById(firstInvalid[1])?.focus();
      }
      return;
    }

    setSubmittedData({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      companyName: values.companyName.trim(),
      service: values.service,
      budget: values.budget,
      message: values.message.trim(),
    });
    setCopied(false);
    setCopyFailed(false);
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const summaryText = [
      `Nova Digital Inquiry`,
      `Full Name: ${submittedData.fullName}`,
      `Email: ${submittedData.email}`,
      `Company / Business: ${submittedData.companyName}`,
      `Service Interested In: ${submittedData.service}`,
      `Project Budget: ${submittedData.budget}`,
      `Message: ${submittedData.message}`,
    ].join('\n');

    setCopyFailed(false);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = summaryText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(ok);
        if (!ok) setCopyFailed(true);
      } catch {
        setCopied(false);
        setCopyFailed(true);
      }
    }
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      email: '',
      companyName: '',
      service: '',
      budget: '',
      message: '',
    });
    setErrors({});
    setSubmittedData(null);
    setCopied(false);
    setCopyFailed(false);
  };

  const mailtoHref = submittedData
    ? `mailto:hello@novadigital.example?subject=${encodeURIComponent(
        `[${submittedData.service}] Inquiry from ${submittedData.companyName}`,
      )}&body=${encodeURIComponent(
        `Full Name: ${submittedData.fullName}\nEmail: ${submittedData.email}\nCompany / Business: ${submittedData.companyName}\nService: ${submittedData.service}\nProject Budget: ${submittedData.budget}\n\n${submittedData.message}`,
      )}`
    : '#';

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24"
    >
      {/* Subtle purple ambient background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px] bg-[radial-gradient(ellipse_at_15%_90%,rgba(124,58,237,0.07),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Professional Agency CTA & Demo Overview */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#7C3AED]">Contact Us</p>
            <h2 className="mt-2.5 text-balance font-display text-2xl font-bold tracking-tight text-[#172554] sm:text-4xl">
              Ready to plan smarter digital growth? Let&apos;s map your strategy.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Tell us about your business, the marketing channels you want to strengthen, and your
              illustrative budget range so we can outline a clear strategic starting point.
            </p>

            {/* Clear CTA Summary Card */}
            <div className="mt-7 rounded-2xl bg-gradient-to-br from-[#172554] via-[#1E2B6B] to-[#3B1D8E] p-6 text-white shadow-lg shadow-[#172554]/12">
              <p className="text-xs font-semibold text-[#C4B5FD]">Discovery Conversation Scope</p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                What happens in an agency strategy review
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>Review your current website, search visibility, and social channels.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>Prioritize high-impact quick wins across SEO, content, and paid media.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>Align deliverables with realistic monthly milestones and clear reporting.</span>
                </li>
              </ul>

              <div className="mt-5 border-t border-white/15 pt-4">
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex min-h-[40px] items-center text-left text-xs font-semibold text-[#DDD6FE] transition-colors hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                >
                  Not sure which discipline fits? Review all 6 services ↑
                </button>
              </div>
            </div>

            {/* Honest Frontend Demo Notice */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-slate-600">
                  <strong className="font-semibold text-[#172554]">Frontend Demo Form:</strong> No
                  email service or database backend is connected to this portfolio showcase.
                  Submitting validates your inquiry in the browser and generates a ready-to-copy
                  brief.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Modern Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-md shadow-slate-900/[0.04] sm:p-8">
              {submittedData ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#172554]">
                          Inquiry Validated — Frontend Demo Preview
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          Thank you, <strong className="font-semibold">{submittedData.fullName}</strong>.
                          All fields passed validation. Because this website is a frontend portfolio
                          demo with no backend server or database attached, your inquiry has{' '}
                          <strong className="font-semibold">not</strong> been transmitted or stored
                          remotely.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm">
                    <p className="text-xs font-semibold text-slate-500">Inquiry Summary</p>
                    <dl className="mt-3 space-y-2.5">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-36 shrink-0 font-medium text-slate-500">Full Name</dt>
                        <dd className="font-semibold text-[#172554]">{submittedData.fullName}</dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-36 shrink-0 font-medium text-slate-500">Email Address</dt>
                        <dd className="font-semibold text-[#172554]">{submittedData.email}</dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-36 shrink-0 font-medium text-slate-500">
                          Company / Business
                        </dt>
                        <dd className="font-semibold text-[#172554]">
                          {submittedData.companyName}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-36 shrink-0 font-medium text-slate-500">
                          Service Interested In
                        </dt>
                        <dd className="font-semibold text-[#7C3AED]">{submittedData.service}</dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-36 shrink-0 font-medium text-slate-500">Project Budget</dt>
                        <dd className="font-semibold text-[#172554]">{submittedData.budget}</dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-36 shrink-0 font-medium text-slate-500">Message</dt>
                        <dd className="text-slate-700">{submittedData.message}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#172554] to-[#2E1A72] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:from-[#7C3AED] hover:to-[#6D28D9] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied Inquiry Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Inquiry Summary</span>
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#172554] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                  {copyFailed && (
                    <p className="text-xs font-medium text-amber-700" role="status">
                      Clipboard access is restricted in this browser preview—please select and copy
                      the summary above manually.
                    </p>
                  )}
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="font-display text-lg font-bold text-[#172554]">
                      Project &amp; Strategy Inquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      All fields marked with <span className="text-rose-600">*</span> are required.
                    </p>
                  </div>

                  {Object.values(errors).some(Boolean) && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Please correct the highlighted fields below before submitting.</span>
                    </div>
                  )}

                  {/* Row 1: Full Name & Email Address */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-sm font-medium text-[#172554]"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="Aarav Mehta"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#7C3AED] ${
                          errors.fullName
                            ? 'border-rose-400 bg-rose-50/40'
                            : 'border-slate-300 bg-[#F8FAFC]/50 focus:bg-white'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="contact-full-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#172554]"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="aarav@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#7C3AED] ${
                          errors.email
                            ? 'border-rose-400 bg-rose-50/40'
                            : 'border-slate-300 bg-[#F8FAFC]/50 focus:bg-white'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Company / Business Name */}
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-[#172554]"
                    >
                      Company or Business Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-company"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      required
                      value={values.companyName}
                      onChange={(e) => handleFieldChange('companyName', e.target.value)}
                      placeholder="Veridian Botanicals Pvt. Ltd."
                      aria-invalid={Boolean(errors.companyName)}
                      aria-describedby={errors.companyName ? 'contact-company-error' : undefined}
                      className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#7C3AED] ${
                        errors.companyName
                          ? 'border-rose-400 bg-rose-50/40'
                          : 'border-slate-300 bg-[#F8FAFC]/50 focus:bg-white'
                      }`}
                    />
                    {errors.companyName && (
                      <p
                        id="contact-company-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.companyName}</span>
                      </p>
                    )}
                  </div>

                  {/* Row 3: Service Interested In & Project Budget */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-[#172554]"
                      >
                        Service Interested In <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={values.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'contact-service-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#7C3AED] ${
                          values.service ? 'text-[#172554]' : 'text-slate-400'
                        } ${
                          errors.service
                            ? 'border-rose-400 bg-rose-50/40'
                            : 'border-slate-300 bg-[#F8FAFC]/50 focus:bg-white'
                        }`}
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option} className="text-[#172554]">
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="contact-service-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-medium text-[#172554]"
                      >
                        Project Budget <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        required
                        value={values.budget}
                        onChange={(e) => handleFieldChange('budget', e.target.value)}
                        aria-invalid={Boolean(errors.budget)}
                        aria-describedby={errors.budget ? 'contact-budget-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#7C3AED] ${
                          values.budget ? 'text-[#172554]' : 'text-slate-400'
                        } ${
                          errors.budget
                            ? 'border-rose-400 bg-rose-50/40'
                            : 'border-slate-300 bg-[#F8FAFC]/50 focus:bg-white'
                        }`}
                      >
                        <option value="" disabled>
                          Select a budget range...
                        </option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option} className="text-[#172554]">
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p
                          id="contact-budget-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.budget}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#172554]"
                    >
                      Message <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Share your business goals, target audience, and timeline..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#7C3AED] ${
                        errors.message
                          ? 'border-rose-400 bg-rose-50/40'
                          : 'border-slate-300 bg-[#F8FAFC]/50 focus:bg-white'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Inquiry Row */}
                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Frontend demo · Validates locally with no backend delivery
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#172554] via-[#25246E] to-[#6D28D9] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#172554]/15 transition-all duration-150 hover:from-[#7C3AED] hover:to-[#5B21B6] hover:shadow-lg hover:shadow-[#7C3AED]/25 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                    >
                      <span>Submit Inquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
