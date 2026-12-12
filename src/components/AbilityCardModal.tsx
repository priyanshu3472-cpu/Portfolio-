import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileDown, X } from 'lucide-react';
import {
  CAPABILITY_GROUPS,
  extractInstagramHandle,
  sanitizeExternalUrl,
  SENPAI_PROFILE,
} from '../utils/siteConfig';

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const instagramHandle = extractInstagramHandle(SENPAI_PROFILE.instagramUrl);
  const safeInstagramUrl = sanitizeExternalUrl(SENPAI_PROFILE.instagramUrl);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="ability-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ability-card-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141311]/70 sage:bg-[#23291E]/65 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            key="ability-modal-card"
            initial={{ opacity: 0, scale: 0.94, rotateY: -10, y: 16 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto rounded-[24px] border border-[#DDD7CE] sage:border-[#B6BA9F] bg-[#FAF8F3] sage:bg-[#F3EFE2] text-[#181715] sage:text-[#1C2017] shadow-2xl"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E0D7] sage:border-[#CFD2BE]">
              <p className="text-xs font-mono text-[#6E6A63] sage:text-[#555B48]">
                Ability Card · {SENPAI_PROFILE.location}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ability card"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#DDD7CE] sage:border-[#B9BEA4] text-[#57534E] sage:text-[#4C5241] hover:text-[#181715] sage:hover:text-[#1C2017] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Identity Header */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#DDD7CE] sage:border-[#B9BEA4] bg-[#E5E0D7] sage:bg-[#D5D6C3] shrink-0">
                  <img
                    src={SENPAI_PROFILE.portraitUrl}
                    alt={`${SENPAI_PROFILE.fullName} portrait`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_22%] grayscale sage:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="min-w-0">
                  <h3
                    id="ability-card-title"
                    className="text-2xl font-bold tracking-tight text-[#181715] sage:text-[#1C2017]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {SENPAI_PROFILE.fullName}
                  </h3>
                  <p className="text-xs font-mono text-[#6E6A63] sage:text-[#555B48] mt-0.5">
                    @{SENPAI_PROFILE.handle} · {SENPAI_PROFILE.kicker}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#4C4842] sage:text-[#3F4536]">
                {SENPAI_PROFILE.bio}
              </p>

              {/* Capability Matrix (Clean unboxed editorial metadata) */}
              <div className="space-y-4 pt-4 border-t border-[#E5E0D7] sage:border-[#CFD2BE]">
                {CAPABILITY_GROUPS.map((group) => (
                  <div key={group.label} className="space-y-1">
                    <p className="text-xs font-mono font-medium text-[#9E4F26] sage:text-[#465B3C]">
                      {group.label}
                    </p>
                    <p className="text-sm leading-relaxed text-[#181715] sage:text-[#23281D]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-[#E5E0D7] sage:border-[#CFD2BE] flex flex-wrap items-center justify-between gap-3">
                {safeInstagramUrl ? (
                  <a
                    href={safeInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181715] sage:text-[#1C2017] hover:text-[#9E4F26] sage:hover:text-[#465B3C] transition-colors whitespace-nowrap"
                  >
                    <span>{instagramHandle}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <span />
                )}

                <a
                  href={SENPAI_PROFILE.resumeUrl}
                  download="Priyanshu_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <FileDown size={14} aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
