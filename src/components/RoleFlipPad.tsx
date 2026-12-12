import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { getNextRoleIndex, HERO_ROLES } from '../utils/siteConfig';

export function RoleFlipPad() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((current) => getNextRoleIndex(current, HERO_ROLES.length));
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentRole = HERO_ROLES[roleIndex];
  const spiralRings = Array.from({ length: 12 }, (_, idx) => idx);

  const handleManualFlip = () => {
    setRoleIndex((current) => getNextRoleIndex(current, HERO_ROLES.length));
  };

  return (
    <div
      className="relative pt-3 pb-2 max-w-[460px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle stacked paper pages underneath */}
      <div
        aria-hidden="true"
        className="absolute inset-x-2 top-6 bottom-0 rounded-xl bg-[#D8D3CA] sage:bg-[#C6C7B3] border border-[#181715]/15 sage:border-[#24291E]/20 -rotate-[2.4deg] translate-y-1.5"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-1 top-5 bottom-1 rounded-xl bg-[#E6E2DA] sage:bg-[#DAD8C6] border border-[#181715]/15 sage:border-[#24291E]/18 -rotate-[1.6deg] translate-y-0.5"
      />

      {/* Interactive Spiral Flip Card */}
      <button
        type="button"
        onClick={handleManualFlip}
        aria-label={`Current role: ${currentRole.label}. Click to flip to next role.`}
        data-testid="role-flip-pad"
        className="group relative w-full text-left -rotate-[1.1deg] hover:rotate-0 transition-transform duration-200 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E4F26] sage:focus-visible:outline-[#465B3C]"
      >
        {/* Spiral metal wire rings along top binding */}
        <div
          aria-hidden="true"
          className="absolute -top-3.5 inset-x-4 sm:inset-x-6 z-20 flex items-center justify-between pointer-events-none"
        >
          {spiralRings.map((ring) => (
            <div key={ring} className="flex flex-col items-center">
              <span className="w-[7px] h-[15px] rounded-full border-[2px] border-[#3F3B36] bg-gradient-to-b from-[#9E978D] via-[#57524C] to-[#262421] shadow-xs" />
              <span className="w-[7px] h-[7px] -mt-[3px] rounded-full bg-[#1C1A18] ring-1 ring-black/15" />
            </div>
          ))}
        </div>

        {/* Front Paper Sheet (crisp warm ivory paper in both cream & sage themes) */}
        <div
          className="relative overflow-hidden rounded-xl bg-[#FAF8F3] sage:bg-[#F5F1E5] text-[#181715] sage:text-[#1C2017] border border-[#181715]/15 sage:border-[#24291E]/18 shadow-[0_6px_0_0_#181715,0_16px_30px_rgba(24,23,21,0.16)] sage:shadow-[0_6px_0_0_#24291E,0_18px_32px_rgba(32,38,26,0.22)] px-5 sm:px-7 pt-7 pb-5"
          style={{ perspective: '900px' }}
        >
          {/* Faint ruled notebook line texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 top-5 border-t border-dashed border-[#181715]/12"
          />

          <div className="min-h-[58px] sm:min-h-[68px] flex items-center overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentRole.id}
                initial={{ opacity: 0, rotateX: -72, y: -10 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 68, y: 12 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="w-full"
              >
                <span
                  className="block text-[clamp(1.65rem,3.6vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#141311] sage:text-[#1A1E16] whitespace-nowrap truncate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {currentRole.label}
                </span>
                {/* Subtle hand-drawn pen swoosh echoing reference pad */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 110 12"
                  fill="none"
                  className="w-24 sm:w-28 h-2.5 mt-0.5 ml-auto mr-1 text-[#5E6352]/65"
                >
                  <path
                    d="M3 7.5C28 3.2 74 2.5 106 4.8C86 6.8 54 8.2 34 9.8C56 9.2 82 8.5 102 9.4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3 text-[11px] font-mono text-[#736E66] sage:text-[#575D4B]">
            <span className="truncate">{currentRole.note}</span>
            <span className="tabular-nums shrink-0 font-medium text-[#181715]/75 sage:text-[#1C2017]/80">
              {String(roleIndex + 1).padStart(2, '0')} / {String(HERO_ROLES.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
