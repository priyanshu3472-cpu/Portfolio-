import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { History } from 'lucide-react';
import {
  CAPABILITY_GROUPS,
  filterJourneyItems,
  JOURNEY_ITEMS,
  JourneyFilter,
} from '../utils/siteConfig';

const JOURNEY_FILTERS: { id: JourneyFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certification', label: 'Certifications' },
];

export function JourneySection() {
  const [filter, setFilter] = useState<JourneyFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const visibleItems = filterJourneyItems(JOURNEY_ITEMS, filter);
  const safeIndex = Math.min(activeIndex, Math.max(0, visibleItems.length - 1));
  const activeItem = visibleItems[safeIndex] ?? visibleItems[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visibleEntry) return;
        const idxAttr = visibleEntry.target.getAttribute('data-journey-index');
        if (idxAttr !== null) {
          const parsed = Number(idxAttr);
          if (!Number.isNaN(parsed)) {
            setActiveIndex(parsed);
          }
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.2, 0.5, 0.8],
      }
    );

    const nodes = itemRefs.current.slice(0, visibleItems.length);
    nodes.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [visibleItems.length, filter]);

  const progressRatio =
    visibleItems.length > 0 ? ((safeIndex + 1) / visibleItems.length) * 100 : 100;

  return (
    <section
      id="journey"
      className="py-18 sm:py-24 border-t border-[#DCD6CC] sage:border-[#AEB39B] scroll-mt-20"
    >
      {/* Split Time-Travel Header + Scroll-Synced Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Sticky Left Column: Giant Rolling Year + Progress Counter */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-2">
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181715] sage:text-[#1C2017]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let&apos;s go back in time.
            </h2>

            {/* Giant Rolling Year */}
            <div className="h-[74px] sm:h-[94px] overflow-hidden flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeItem?.year ?? '2026'}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[clamp(3.6rem,7vw,5.4rem)] font-bold leading-none tracking-[-0.04em] tabular-nums text-[#181715] sage:text-[#1B1F16]"
                  style={{ fontFamily: 'var(--font-display)' }}
                  data-testid="journey-active-year"
                >
                  {activeItem?.year ?? '2026'}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#6E6A63] sage:text-[#4C5241]">
              {activeItem?.period} · {activeItem?.kindLabel}
            </p>
          </div>

          {/* Video-Style Counter & Horizontal Progress Track */}
          <div className="flex items-center gap-3 max-w-[260px]">
            <History size={16} aria-hidden="true" className="text-[#6E6A63] sage:text-[#4C5241] shrink-0" />
            <span
              className="text-xs font-mono tabular-nums text-[#181715] sage:text-[#1C2017] shrink-0"
              data-testid="journey-counter"
            >
              {String(safeIndex + 1).padStart(2, '0')}{' '}
              <span className="text-[#8C867C] sage:text-[#5F6553]">
                / {String(visibleItems.length).padStart(2, '0')}
              </span>
            </span>
            <div className="flex-1 h-[2px] bg-[#D6D0C5] sage:bg-[#B4B9A1] rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${progressRatio}%` }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-[#181715] sage:bg-[#1E2318]"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            role="group"
            aria-label="Filter journey timeline"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full border border-[#D8D2C8] sage:border-[#AEB39B] bg-[#E5E0D7]/70 sage:bg-[#E7E4D4]/75"
          >
            {JOURNEY_FILTERS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={active}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#FAF8F3] sage:text-[#F4F0E5]'
                      : 'text-[#57534E] sage:text-[#434938] hover:text-[#181715] sage:hover:text-[#1C2017]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="journey-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#181715] sage:bg-[#1E2318]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Vertical Spine Timeline Cards with Subtle Atmospheric Paper Glow */}
        <div className="lg:col-span-7 relative rounded-[28px] border border-[#DDD7CD] sage:border-[#B6BA9F] bg-[#FAF8F3]/90 sage:bg-[#F3EFE2]/88 p-5 sm:p-8 overflow-hidden shadow-[0_14px_34px_rgba(24,23,21,0.05)] sage:shadow-[0_16px_38px_rgba(32,38,26,0.09)]">
          {/* Subtle atmospheric edge mist */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-65 sage:opacity-55"
            style={{
              backgroundImage:
                'radial-gradient(280px circle at 96% 18%, rgba(138, 154, 114, 0.22), transparent 68%), radial-gradient(260px circle at 94% 68%, rgba(164, 176, 140, 0.22), transparent 68%), radial-gradient(220px circle at 8% 85%, rgba(214, 196, 158, 0.18), transparent 70%)',
            }}
          />

          <div className="relative pl-7 sm:pl-9" data-testid="journey-list">
            {/* Continuous vertical timeline rail */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-3 bottom-3 w-[1.5px] bg-[#D8D2C8] sage:bg-[#C2C6B0]"
            />

            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <motion.article
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    data-journey-index={idx}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: 0.24,
                      delay: Math.min(idx * 0.03, 0.14),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`relative pb-8 last:pb-0 transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Focus milestone ${item.title} (${item.year})`}
                      className={`absolute -left-7 sm:-left-9 top-1.5 w-4 h-4 rounded-full flex items-center justify-center transition-transform duration-200 cursor-pointer ${
                        isActive ? 'scale-110' : 'scale-95'
                      }`}
                    >
                      <span
                        className={`block w-3 h-3 rounded-full transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#181715] sage:bg-[#1E2318] ring-4 ring-[#181715]/12 sage:ring-[#465B3C]/18'
                            : 'bg-[#C9C2B6] sage:bg-[#AEB39B]'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="w-full text-left space-y-2 cursor-pointer rounded-xl p-2 -m-2 transition-colors hover:bg-[#EDEAE4]/55 sage:hover:bg-[#E2DFCE]/70"
                    >
                      <p className="text-[11px] font-mono tracking-[0.12em] uppercase text-[#7A746B] sage:text-[#565C49] tabular-nums">
                        {item.period} · {item.year} · {item.kindLabel}
                      </p>

                      <div>
                        <h3
                          className="text-xl sm:text-2xl font-bold tracking-tight text-[#181715] sage:text-[#1C2017]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[#57534E] sage:text-[#444A3A] mt-0.5 flex flex-wrap items-center gap-2">
                          <span>{item.organization}</span>
                          {item.locationOrMeta && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{item.locationOrMeta}</span>
                            </>
                          )}
                        </p>
                      </div>

                      <ul className="space-y-1.5 pt-1 text-sm leading-relaxed text-[#524E48] sage:text-[#3D4334]">
                        {item.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="font-mono text-[#9E4F26] sage:text-[#465B3C]"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Clean Unboxed Capabilities Index */}
      <div className="mt-14 pt-10 border-t border-[#DCD6CC] sage:border-[#AEB39B] grid grid-cols-1 md:grid-cols-3 gap-8">
        {CAPABILITY_GROUPS.map((group) => (
          <div key={group.label} className="min-w-0 space-y-2">
            <h3 className="text-xs font-mono font-medium uppercase tracking-[0.12em] text-[#9E4F26] sage:text-[#3F5336]">
              {group.label}
            </h3>
            <p className="text-sm leading-[1.8] text-[#181715] sage:text-[#23281D] break-words">
              {group.items.join(' · ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
