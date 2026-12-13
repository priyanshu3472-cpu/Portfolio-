import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Loader2, Mail, MessageCircle, RotateCcw, X } from 'lucide-react';
import {
  buildEnquiryMailtoUrl,
  buildEnquirySummaryText,
  buildEnquiryWhatsAppUrl,
  createInitialHireState,
  getProgressPercent,
  HIRE_CLIENT_TYPES,
  HIRE_CURRENCIES,
  HIRE_CURRENCY_ORDER,
  HIRE_SERVICES,
  HIRE_TIMELINES,
  HireCurrency,
  HireEnquiryState,
  HireStep,
  submitHireEnquiry,
  validateHireStep,
} from '../utils/hireEnquiry';
import { SENPAI_PROFILE } from '../utils/siteConfig';

interface HireModalProps {
  open: boolean;
  onClose: () => void;
}

export function HireModal({ open, onClose }: HireModalProps) {
  const [step, setStep] = useState<HireStep>(1);
  const [form, setForm] = useState<HireEnquiryState>(() => createInitialHireState());
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [deliveryStatus, setDeliveryStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>(
    'idle'
  );
  const [deliveryMessage, setDeliveryMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const submitted = deliveryStatus === 'sent' || deliveryStatus === 'fallback';

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [step, submitted]);

  const activeCurrency = HIRE_CURRENCIES[form.currency];

  const handleCurrencyChange = (nextCurrency: HireCurrency) => {
    if (nextCurrency === form.currency) return;
    setForm((prev) => ({
      ...prev,
      currency: nextCurrency,
      budget: '',
    }));
    setError(null);
  };

  const handleBack = () => {
    setError(null);
    if (submitted) {
      setDeliveryStatus('idle');
      setDeliveryMessage(null);
      return;
    }
    if (step > 1) {
      setStep((prev) => (prev - 1) as HireStep);
    }
  };

  const handleNextOrSubmit = async (event?: FormEvent) => {
    if (event) event.preventDefault();
    if (deliveryStatus === 'sending') return;

    const validationError = validateHireStep(step, form);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    if (step < 5) {
      setStep((prev) => (prev + 1) as HireStep);
      return;
    }

    setDeliveryStatus('sending');
    const result = await submitHireEnquiry(SENPAI_PROFILE.email, form, honeypot);
    setDeliveryStatus(result.status);
    setDeliveryMessage(result.message);
  };

  const handleReset = () => {
    setForm(createInitialHireState());
    setHoneypot('');
    setStep(1);
    setError(null);
    setDeliveryStatus('idle');
    setDeliveryMessage(null);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildEnquirySummaryText(form));
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2200);
  };

  const mailtoUrl = buildEnquiryMailtoUrl(SENPAI_PROFILE.email, form);
  const whatsAppUrl = buildEnquiryWhatsAppUrl(SENPAI_PROFILE.phone, form);

  const renderRadioOptions = (
    groupLabel: string,
    options: string[],
    selectedValue: string,
    onSelect: (value: string) => void
  ) => (
    <div role="radiogroup" aria-label={groupLabel} className="space-y-3">
      {options.map((option) => {
        const isSelected = selectedValue === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => {
              onSelect(option);
              setError(null);
            }}
            className={`w-full text-left flex items-center gap-4 px-5 py-4 rounded-[18px] border transition-all cursor-pointer ${
              isSelected
                ? 'border-[#F3EFE6] bg-[#262421] sage:bg-[#232A1F] text-[#FAF8F3] shadow-[0_0_0_1px_rgba(243,239,230,0.2)]'
                : 'border-white/12 bg-white/[0.03] text-[#DED9CF] hover:border-white/28 hover:bg-white/[0.06]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-5 h-5 rounded-full shrink-0 inline-flex items-center justify-center transition-colors ${
                isSelected
                  ? 'border-[6px] border-[#F5F2EB] bg-[#1C1B19]'
                  : 'border-[1.5px] border-[#78736A] bg-transparent'
              }`}
            />
            <span className="text-[15px] sm:text-base font-medium leading-snug tracking-[0.005em]">
              {option}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="hire-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hire-modal-title"
          data-testid="hire-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-[#0F0E0C]/78 sage:bg-[#141911]/78 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="hire-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] max-h-[90vh] flex flex-col rounded-[28px] border border-white/12 sage:border-[#394432] bg-[#1C1B19] sage:bg-[#181E15] text-[#F5F2EB] shadow-[0_32px_90px_rgba(0,0,0,0.55)] overflow-hidden"
          >
            {/* Scrollable Body */}
            <div ref={scrollRef} className="overflow-y-auto px-6 sm:px-8 pt-6 sm:pt-7 pb-6">
              {/* Top Row: Eyebrow + Close */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-mono tracking-[0.06em] text-[#A49E94] sage:text-[#A9B49C]">
                  Hire me
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close hire enquiry"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-[#C8C2B7] hover:text-[#FAF8F3] hover:bg-white/[0.12] transition-colors cursor-pointer shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Headline & Starting Price */}
              <div className="mt-4 space-y-2.5">
                <h2
                  id="hire-modal-title"
                  className="text-[1.95rem] sm:text-[2.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#FAF8F3] text-balance"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {deliveryStatus === 'sent'
                    ? 'Enquiry sent.'
                    : deliveryStatus === 'fallback'
                      ? 'Enquiry ready to send.'
                      : 'Tell me what you need built.'}
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A49E94] sage:text-[#B1BCA4]">
                  {deliveryStatus === 'sent' ? (
                    <>
                      Sent straight to{' '}
                      <span className="font-medium text-[#F5F2EB]">{SENPAI_PROFILE.email}</span>.
                      Priyanshu replies within one business day.
                    </>
                  ) : deliveryStatus === 'fallback' ? (
                    deliveryMessage ??
                    'Your project brief is packaged below. Choose Email or WhatsApp to send it straight to Priyanshu.'
                  ) : (
                    <>
                      Five quick questions. Projects start at{' '}
                      <span className="font-semibold text-[#F5F2EB] tabular-nums">
                        {activeCurrency.startingPrice}
                      </span>
                      .
                    </>
                  )}
                </p>
              </div>

              {/* Step Progress Bar */}
              {!submitted && (
                <div className="mt-6 flex items-center gap-4">
                  <span
                    data-testid="hire-step-indicator"
                    className="text-xs font-mono tabular-nums text-[#A49E94] sage:text-[#A9B49C] whitespace-nowrap shrink-0"
                  >
                    {step} of 5
                  </span>
                  <div className="h-[3px] flex-1 rounded-full bg-white/14 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-[#F5F2EB]"
                      initial={false}
                      animate={{ width: `${getProgressPercent(step)}%` }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              )}

              {/* Step Content */}
              <form onSubmit={handleNextOrSubmit} noValidate className="mt-6">
                {/* Hidden anti-spam honeypot field */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="step-confirmation"
                      data-testid="hire-confirmation"
                      data-delivery-status={deliveryStatus}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-5"
                    >
                      {deliveryStatus === 'sent' && (
                        <div className="flex items-center gap-2.5 px-4 py-3 rounded-[16px] border border-[#7FAF72]/35 bg-[#7FAF72]/12 text-xs sm:text-sm text-[#D8F0D1]">
                          <Check size={15} className="shrink-0 text-[#98C88A]" aria-hidden="true" />
                          <span>Delivered to inbox with [SENPAI HIRE] tag.</span>
                        </div>
                      )}
                      <div className="rounded-[20px] border border-white/12 bg-white/[0.035] p-5 space-y-3 text-sm">
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5">
                          <span className="text-[#9B958B]">Need</span>
                          <span className="text-right font-medium text-[#FAF8F3]">
                            {form.service}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5">
                          <span className="text-[#9B958B]">Budget</span>
                          <span className="text-right font-medium text-[#FAF8F3] tabular-nums">
                            {form.budget} ({form.currency})
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5">
                          <span className="text-[#9B958B]">Start</span>
                          <span className="text-right font-medium text-[#FAF8F3]">
                            {form.timeline}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5">
                          <span className="text-[#9B958B]">For</span>
                          <span className="text-right font-medium text-[#FAF8F3]">
                            {form.clientType}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                          <span className="text-[#9B958B]">Contact</span>
                          <span className="text-right font-medium text-[#FAF8F3] break-all">
                            {form.name} · {form.email}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a
                          href={mailtoUrl}
                          data-testid="hire-send-email"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#F3EFE6] text-[#181715] text-sm font-semibold hover:opacity-92 transition-opacity whitespace-nowrap"
                        >
                          <Mail size={15} aria-hidden="true" />
                          <span>Send via Email</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>

                        <a
                          href={whatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="hire-send-whatsapp"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-white/20 bg-white/[0.05] text-[#FAF8F3] text-sm font-medium hover:border-white/45 hover:bg-white/[0.09] transition-colors whitespace-nowrap"
                        >
                          <MessageCircle size={15} aria-hidden="true" />
                          <span>Send on WhatsApp</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C8C2B7] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check size={13} className="text-[#98C88A]" aria-hidden="true" />
                              <span>Copied brief</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} aria-hidden="true" />
                              <span>Copy brief</span>
                            </>
                          )}
                        </button>

                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={handleBack}
                            className="text-xs font-medium text-[#A49E94] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                          >
                            Edit details
                          </button>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A49E94] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                          >
                            <RotateCcw size={12} aria-hidden="true" />
                            <span>Start over</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : step === 1 ? (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <h3
                        className="text-xl font-bold tracking-[-0.02em] text-[#FAF8F3]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        What do you need?
                      </h3>
                      {renderRadioOptions('What do you need?', HIRE_SERVICES, form.service, (val) =>
                        setForm((prev) => ({ ...prev, service: val }))
                      )}
                    </motion.div>
                  ) : step === 2 ? (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <h3
                        className="text-xl font-bold tracking-[-0.02em] text-[#FAF8F3]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        What&apos;s your budget for this project?
                      </h3>

                      {/* Currency Selector */}
                      <div
                        role="group"
                        aria-label="Select currency"
                        className="inline-flex items-center gap-1 p-1 rounded-full border border-white/10 bg-white/[0.04]"
                      >
                        {HIRE_CURRENCY_ORDER.map((code) => {
                          const config = HIRE_CURRENCIES[code];
                          const isActive = form.currency === code;
                          return (
                            <button
                              key={code}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => handleCurrencyChange(code)}
                              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                isActive
                                  ? 'bg-[#2E2C28] sage:bg-[#293224] text-[#FAF8F3] shadow-xs'
                                  : 'text-[#9A948A] hover:text-[#E5E0D6]'
                              }`}
                            >
                              {config.label}
                            </button>
                          );
                        })}
                      </div>

                      {renderRadioOptions(
                        'Project budget',
                        activeCurrency.tiers,
                        form.budget,
                        (val) => setForm((prev) => ({ ...prev, budget: val }))
                      )}
                    </motion.div>
                  ) : step === 3 ? (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <h3
                        className="text-xl font-bold tracking-[-0.02em] text-[#FAF8F3]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        When do you want to start?
                      </h3>
                      {renderRadioOptions(
                        'Project start timeline',
                        HIRE_TIMELINES,
                        form.timeline,
                        (val) => setForm((prev) => ({ ...prev, timeline: val }))
                      )}
                    </motion.div>
                  ) : step === 4 ? (
                    <motion.div
                      key="step-4"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <h3
                        className="text-xl font-bold tracking-[-0.02em] text-[#FAF8F3]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        Who is this for?
                      </h3>
                      {renderRadioOptions(
                        'Who is this project for',
                        HIRE_CLIENT_TYPES,
                        form.clientType,
                        (val) => setForm((prev) => ({ ...prev, clientType: val }))
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="step-5"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <h3
                        className="text-xl font-bold tracking-[-0.02em] text-[#FAF8F3]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        Last step: how do I reach you?
                      </h3>

                      <div className="space-y-3.5">
                        <div>
                          <label
                            htmlFor="hire-name"
                            className="block text-[11px] font-mono tracking-[0.1em] uppercase text-[#9A948A] mb-1.5"
                          >
                            Name
                          </label>
                          <input
                            id="hire-name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, name: e.target.value }));
                              setError(null);
                            }}
                            className="w-full px-4 py-3 rounded-[14px] border border-white/14 bg-white/[0.04] text-sm sm:text-[15px] text-[#FAF8F3] placeholder:text-[#706B63] focus:outline-none focus:border-[#F5F2EB]/70 transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="hire-email"
                            className="block text-[11px] font-mono tracking-[0.1em] uppercase text-[#9A948A] mb-1.5"
                          >
                            Work email
                          </label>
                          <input
                            id="hire-email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, email: e.target.value }));
                              setError(null);
                            }}
                            className="w-full px-4 py-3 rounded-[14px] border border-white/14 bg-white/[0.04] text-sm sm:text-[15px] text-[#FAF8F3] placeholder:text-[#706B63] focus:outline-none focus:border-[#F5F2EB]/70 transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="hire-phone"
                            className="block text-[11px] font-mono tracking-[0.1em] uppercase text-[#9A948A] mb-1.5"
                          >
                            Phone
                          </label>
                          <input
                            id="hire-phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+91 98765 43210"
                            value={form.phone}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, phone: e.target.value }));
                              setError(null);
                            }}
                            className="w-full px-4 py-3 rounded-[14px] border border-white/14 bg-white/[0.04] text-sm sm:text-[15px] text-[#FAF8F3] placeholder:text-[#706B63] focus:outline-none focus:border-[#F5F2EB]/70 transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="hire-company"
                            className="block text-[11px] font-mono tracking-[0.1em] uppercase text-[#9A948A] mb-1.5"
                          >
                            Company or website{' '}
                            <span className="normal-case tracking-normal text-[#78736A]">
                              (optional)
                            </span>
                          </label>
                          <input
                            id="hire-company"
                            type="text"
                            autoComplete="organization"
                            placeholder="yourstudio.com"
                            value={form.companyOrWebsite}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, companyOrWebsite: e.target.value }))
                            }
                            className="w-full px-4 py-3 rounded-[14px] border border-white/14 bg-white/[0.04] text-sm sm:text-[15px] text-[#FAF8F3] placeholder:text-[#706B63] focus:outline-none focus:border-[#F5F2EB]/70 transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="hire-about"
                            className="block text-[11px] font-mono tracking-[0.1em] uppercase text-[#9A948A] mb-1.5"
                          >
                            About the project
                          </label>
                          <textarea
                            id="hire-about"
                            rows={3}
                            placeholder="What are you building, and what should it achieve? Links help."
                            value={form.about}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, about: e.target.value }));
                              setError(null);
                            }}
                            className="w-full px-4 py-3 rounded-[14px] border border-white/14 bg-white/[0.04] text-sm sm:text-[15px] text-[#FAF8F3] placeholder:text-[#706B63] focus:outline-none focus:border-[#F5F2EB]/70 transition-colors resize-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Inline Validation Message */}
                {error && !submitted && (
                  <p
                    role="alert"
                    data-testid="hire-validation-error"
                    className="mt-4 text-sm font-medium text-[#E5866E]"
                  >
                    {error}
                  </p>
                )}

                {/* Bottom Action Bar */}
                {!submitted && (
                  <div className="mt-7 flex items-center justify-between gap-4">
                    {step === 1 ? (
                      <p className="text-xs sm:text-sm text-[#8F897F] leading-snug max-w-[22ch]">
                        I reply within one business day.
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-6 py-3 rounded-full border border-white/16 text-sm font-medium text-[#E5E0D6] hover:border-white/40 hover:text-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Back
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={deliveryStatus === 'sending'}
                      data-testid="hire-next-button"
                      className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#EFECE4] text-[#181715] text-sm sm:text-[15px] font-semibold shadow-sm hover:bg-[#FAF8F3] disabled:opacity-70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>
                        {deliveryStatus === 'sending'
                          ? 'Sending...'
                          : step === 5
                            ? 'Send enquiry'
                            : 'Next'}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full bg-[#1C1B19] text-[#FAF8F3] inline-flex items-center justify-center"
                      >
                        {deliveryStatus === 'sending' ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <ArrowUpRight size={16} />
                        )}
                      </span>
                    </button>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
