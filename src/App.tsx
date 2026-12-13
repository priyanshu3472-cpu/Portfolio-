import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileDown,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { AbilityCardModal } from './components/AbilityCardModal';
import { CertificationsModal } from './components/CertificationsModal';
import { DoorsShowcase } from './components/DoorsShowcase';
import { HireModal } from './components/HireModal';
import { JourneySection } from './components/JourneySection';
import { PullCordToggle } from './components/PullCordToggle';
import { RoleFlipPad } from './components/RoleFlipPad';
import heroPortraitCream from './assets/images/hero_portrait_cream_1797095289502.jpg';
import heroPortraitSage from './assets/images/hero_portrait_sage_1797095290256.jpg';
import {
  extractInstagramHandle,
  formatLocalClock,
  getNextTheme,
  readStoredTheme,
  sanitizeExternalUrl,
  SENPAI_PROFILE,
  ThemeMode,
  writeStoredTheme,
} from './utils/siteConfig';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => readStoredTheme());
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [certificationsOpen, setCertificationsOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [localClock, setLocalClock] = useState<string>(() => formatLocalClock());
  const copyTimerRef = useRef<number | null>(null);

  const instagramHandle = extractInstagramHandle(SENPAI_PROFILE.instagramUrl);
  const safeInstagramUrl = sanitizeExternalUrl(SENPAI_PROFILE.instagramUrl);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark');
    if (theme === 'sage') {
      root.classList.add('sage');
    } else {
      root.classList.remove('sage');
    }
    writeStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    const tick = () => setLocalClock(formatLocalClock());
    const interval = window.setInterval(tick, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => getNextTheme(prev));
  }, []);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard may be unavailable in restricted contexts; confirmation still updates cleanly.
    }
    setCopiedField(field);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
      copyTimerRef.current = null;
    }, 2000);
  };

  const scrollToSection = useCallback((sectionId: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#181715] sage:text-[#1C2017] paper-grain transition-colors duration-500 selection:bg-[#9E4F26] sage:selection:bg-[#465B3C] selection:text-[#FAF8F3] flex flex-col">
      {/* Hanging Beaded Wooden Pull-Cord Theme Toggle ("Rassi") */}
      <PullCordToggle theme={theme} onToggle={handleToggleTheme} />

      {/* Clean 3-Zone Editorial Top Bar (with dedicated right clearance for Pull-Cord) */}
      <header className="sticky top-0 z-40 bg-[#EDEAE4]/88 sage:bg-[#D5D3C0]/82 backdrop-blur-md border-b border-[#DCD6CC]/80 sage:border-[#AEB39B]/75 transition-colors duration-300">
        <div className="w-full max-w-[1120px] mx-auto pl-5 sm:pl-10 pr-16 sm:pr-24 h-16 flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Brand wordmark + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#D4CEC3] sage:border-[#ABB098] bg-[#F7F4EE] sage:bg-[#F1EEE1] text-[#181715] sage:text-[#1C2017] cursor-pointer"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>

            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[#181715] sage:text-[#1C2017] whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <img
                src={SENPAI_PROFILE.logoUrl}
                alt={`${SENPAI_PROFILE.fullName} logo`}
                referrerPolicy="no-referrer"
                data-testid="navbar-logo"
                className="w-8 h-8 rounded-lg object-cover shadow-xs ring-1 ring-[#181715]/12 sage:ring-[#465B3C]/25 shrink-0"
              />
              <span>{SENPAI_PROFILE.handle}</span>
            </a>
          </div>

          {/* Zone 2: Minimal single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-7 text-sm font-medium text-[#57534E] sage:text-[#3A4031]"
          >
            <a
              href="#doors"
              className="hover:text-[#181715] sage:hover:text-[#141710] transition-colors whitespace-nowrap shrink-0"
            >
              Doors
            </a>
            <a
              href="#journey"
              className="hover:text-[#181715] sage:hover:text-[#141710] transition-colors whitespace-nowrap shrink-0"
            >
              Journey
            </a>
            <a
              href="#contact"
              className="hover:text-[#181715] sage:hover:text-[#141710] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Local Time Readout */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#D9D3C9] sage:border-[#A8AE95] bg-[#F7F4EE]/90 sage:bg-[#EFECE0]/85 text-xs text-[#6E6A63] sage:text-[#4C5241] whitespace-nowrap shrink-0">
            <span className="hidden xs:inline sm:inline">Local time</span>
            <span className="font-mono font-medium tabular-nums text-[#181715] sage:text-[#1C2017]">
              {localClock}
            </span>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="sm:hidden overflow-hidden border-t border-[#DCD6CC] sage:border-[#AEB39B] bg-[#FAF8F3] sage:bg-[#F1EEE1]"
            >
              <div className="px-5 py-4 flex flex-col gap-2 text-sm font-medium">
                <button
                  type="button"
                  onClick={() => scrollToSection('doors')}
                  className="text-left py-2 text-[#181715] sage:text-[#1C2017] cursor-pointer"
                >
                  Magic Behind the Doors
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('journey')}
                  className="text-left py-2 text-[#181715] sage:text-[#1C2017] cursor-pointer"
                >
                  Journey &amp; Timeline
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="text-left py-2 text-[#181715] sage:text-[#1C2017] cursor-pointer"
                >
                  Contact &amp; Hire
                </button>
                <a
                  href={SENPAI_PROFILE.resumeUrl}
                  download="Priyanshu_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-2 py-2 text-[#9E4F26] sage:text-[#465B3C]"
                >
                  <FileDown size={15} aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCertificationsOpen(true);
                  }}
                  className="inline-flex items-center gap-2 py-2 text-left text-[#181715] sage:text-[#1C2017] cursor-pointer"
                >
                  <Award size={15} aria-hidden="true" />
                  <span>View Certifications</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main id="top" className="relative z-10 flex-1 w-full max-w-[1120px] mx-auto px-5 sm:px-10">
        {/* Tactile Editorial Hero matching Reference Video */}
        <section className="pt-8 sm:pt-12 pb-10 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline + Spiral Role Flip Pad + CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center gap-6"
            >
              <div className="space-y-5">
                <p className="text-xs sm:text-sm font-mono text-[#6E6A63] sage:text-[#444A3A]">
                  {SENPAI_PROFILE.fullName} · {SENPAI_PROFILE.kicker}
                </p>

                <div className="space-y-1">
                  <h1
                    className="text-[clamp(2.55rem,5.8vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#181715] sage:text-[#1B1F16]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Hi, I&apos;m Priyanshu.
                  </h1>
                  <p
                    className="text-[clamp(2.15rem,4.8vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#8E887E] sage:text-[#636955]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    I am a
                  </p>
                </div>

                {/* Tilted Spiral-Bound Role Flipping Notepad */}
                <RoleFlipPad />

                <p className="text-sm sm:text-base leading-[1.7] text-[#524E48] sage:text-[#3A4031] max-w-[56ch] pt-1">
                  {SENPAI_PROFILE.bio}
                </p>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-3 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setHireOpen(true)}
                  data-testid="hero-hire-me"
                  className="inline-flex items-center gap-2.5 pl-4 pr-2 py-2 rounded-full bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5] text-sm font-semibold shadow-sm hover:opacity-92 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Hire me</span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-[#FAF8F3] text-[#181715] sage:bg-[#F4F0E5] sage:text-[#1E2318] inline-flex items-center justify-center"
                  >
                    <ArrowRight size={15} />
                  </span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => scrollToSection('doors')}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-[#CFC8BC] sage:border-[#9CA38A] bg-[#FAF8F3]/75 sage:bg-[#F3EFE2]/78 text-sm font-medium text-[#181715] sage:text-[#1C2017] hover:border-[#181715] sage:hover:border-[#1E2318] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  See my work
                </button>

                <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 pl-1">
                  <a
                    href={SENPAI_PROFILE.resumeUrl}
                    download="Priyanshu_Kumar_Resume.pdf"
                    className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#57534E] sage:text-[#3A4031] hover:text-[#9E4F26] sage:hover:text-[#1C2017] underline underline-offset-4 decoration-[#C8C2B7] sage:decoration-[#949B82] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileDown size={15} aria-hidden="true" />
                    <span>Download CV</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setCertificationsOpen(true)}
                    data-testid="hero-view-certifications"
                    className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#57534E] sage:text-[#3A4031] hover:text-[#9E4F26] sage:hover:text-[#1C2017] underline underline-offset-4 decoration-[#C8C2B7] sage:decoration-[#949B82] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Award size={15} aria-hidden="true" />
                    <span>View Certifications</span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Soft Frameless Colored Editorial Portrait matching Reference */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex items-end justify-center relative"
            >
              <div className="relative w-full max-w-[460px] lg:max-w-none h-[440px] sm:h-[510px] lg:h-[560px] lg:-mr-6">
                {/* Subtle hand-drawn spark strokes near hair (echoing reference pic) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 42 42"
                  fill="none"
                  className="pointer-events-none absolute top-[18%] right-[10%] z-10 w-8 h-8 sm:w-9 sm:h-9 text-[#2A2D24]/75 sage:text-[#23281D]/80"
                >
                  <path
                    d="M8 14L15 5M16 21L29 14M20 30L34 29"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Frameless Feathered Portrait Stack (Crossfades cleanly between Cream & Sage themes) */}
                <div className="relative w-full h-full portrait-soft-mask">
                  <img
                    src={heroPortraitCream}
                    alt={`${SENPAI_PROFILE.fullName} portrait`}
                    referrerPolicy="no-referrer"
                    data-testid="hero-portrait-cream"
                    className={`absolute inset-0 w-full h-full object-cover object-[50%_20%] grayscale contrast-[1.06] transition-opacity duration-500 ${
                      theme === 'sage' ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <img
                    src={heroPortraitSage}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    data-testid="hero-portrait-sage"
                    className={`absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-opacity duration-500 ${
                      theme === 'sage' ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>

                <div className="absolute left-4 sm:left-6 bottom-4 z-10">
                  <button
                    type="button"
                    onClick={() => setAbilityOpen(true)}
                    className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#181715]/88 sage:bg-[#1E2318]/90 hover:bg-[#181715] text-[#FAF8F3] border border-white/15 backdrop-blur-md text-xs sm:text-sm font-medium shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>My ability card</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Hero Editorial Status Strip */}
          <div className="mt-8 sm:mt-10 pt-5 border-t border-[#DCD6CC] sage:border-[#AEB39B] flex items-center justify-between gap-4 text-[11px] font-mono tracking-[0.14em] uppercase text-[#6E6A63] sage:text-[#444A3A]">
            <span>Available for internships &amp; work</span>
            <button
              type="button"
              onClick={() => scrollToSection('doors')}
              className="inline-flex items-center gap-1.5 hover:text-[#181715] sage:hover:text-[#1C2017] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Scroll to explore</span>
              <ArrowDown size={13} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Centerpiece: Magic Happens Behind the Doors (3D Arched Doors + Room Views) */}
        <DoorsShowcase onNavigateContact={() => setHireOpen(true)} />

        {/* Time-Travel Scroll-Synced Journey Section */}
        <JourneySection />

        {/* Bold Editorial Contact CTA Slab */}
        <section id="contact" className="py-12 sm:py-16 scroll-mt-20">
          <div className="rounded-[32px] bg-[#141311] sage:bg-[#22281D] text-[#F4F1EC] border border-[#2B2723] sage:border-[#394230] p-7 sm:p-12 space-y-10 shadow-[0_24px_60px_rgba(20,19,17,0.18)] sage:shadow-[0_24px_60px_rgba(30,36,24,0.28)]">
            <div className="space-y-4 max-w-[60ch]">
              <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#DDA172] sage:text-[#C4D1AD]">
                Available for new work &amp; internships
              </p>

              <h2
                className="text-[clamp(2.25rem,5.2vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span className="block text-[#FAF8F3]">Need something built?</span>
                <span className="block text-[#8C867C]">Let&apos;s make it happen.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#B5AFA6]">
                Open to internships and collaborations in sales, business development, customer
                support, social media page operations, and lightweight interactive web builds. Reach
                out directly and I&apos;ll get back to you within a day.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setHireOpen(true)}
                  data-testid="contact-hire-me"
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#FAF8F3] text-[#141311] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Hire me</span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-[#141311] text-[#FAF8F3] inline-flex items-center justify-center"
                  >
                    <ArrowRight size={15} />
                  </span>
                </button>

                <a
                  href={SENPAI_PROFILE.resumeUrl}
                  download="Priyanshu_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-[#F4F1EC] hover:border-white/50 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileDown size={15} aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <button
                  type="button"
                  onClick={() => setCertificationsOpen(true)}
                  data-testid="contact-view-certifications"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-[#F4F1EC] hover:border-white/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Award size={15} aria-hidden="true" />
                  <span>View Certifications</span>
                </button>
              </div>
            </div>

            {/* Direct Contact Columns */}
            <div className="pt-8 border-t border-white/12 grid grid-cols-1 md:grid-cols-3 gap-7">
              <div className="space-y-2">
                <p className="text-[11px] font-mono tracking-[0.12em] uppercase text-[#9F9A90]">
                  Email
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${SENPAI_PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF8F3] hover:text-[#DDA172] transition-colors break-all"
                  >
                    <Mail size={14} aria-hidden="true" className="opacity-70 shrink-0" />
                    <span>{SENPAI_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', SENPAI_PROFILE.email)}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/15 text-[11px] font-mono text-[#D6D0C5] hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check size={11} className="text-[#DDA172]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-mono tracking-[0.12em] uppercase text-[#9F9A90]">
                  Phone
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`tel:${SENPAI_PROFILE.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium font-mono tabular-nums text-[#FAF8F3] hover:text-[#DDA172] transition-colors whitespace-nowrap"
                  >
                    <Phone size={14} aria-hidden="true" className="opacity-70" />
                    <span>{SENPAI_PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', SENPAI_PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/15 text-[11px] font-mono text-[#D6D0C5] hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={11} className="text-[#DDA172]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-mono tracking-[0.12em] uppercase text-[#9F9A90]">
                  Social
                </p>
                {safeInstagramUrl && (
                  <a
                    href={safeInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FAF8F3] hover:text-[#DDA172] transition-colors whitespace-nowrap"
                  >
                    <span>{instagramHandle}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 w-full max-w-[1120px] mx-auto px-5 sm:px-10 py-8 border-t border-[#DCD6CC] sage:border-[#AEB39B] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#6E6A63] sage:text-[#444A3A]">
        <span>
          © 2026 {SENPAI_PROFILE.handle} · {SENPAI_PROFILE.fullName}
        </span>
        <span>{SENPAI_PROFILE.location}</span>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.18 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5] shadow-lg inline-flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Interactive Ability Card, Certifications & Hire Enquiry Modals */}
      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
      <CertificationsModal
        open={certificationsOpen}
        onClose={() => setCertificationsOpen(false)}
      />
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </div>
  );
}
