import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Maximize2, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  CertificationItem,
  sanitizeExternalUrl,
  SENPAI_PROFILE,
} from '../utils/siteConfig';

interface CertificationsModalProps {
  open: boolean;
  onClose: () => void;
}

export function CertificationsModal({ open, onClose }: CertificationsModalProps) {
  const [expandedCert, setExpandedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!open) {
      setExpandedCert(null);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (expandedCert) {
          setExpandedCert(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, expandedCert, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="certifications-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certifications-modal-title"
          data-testid="certifications-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141311]/72 sage:bg-[#23291E]/68 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            key="certifications-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[900px] max-h-[90vh] overflow-y-auto rounded-[24px] border border-[#DDD7CE] sage:border-[#B6BA9F] bg-[#FAF8F3] sage:bg-[#F3EFE2] text-[#181715] sage:text-[#1C2017] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E0D7] sage:border-[#CFD2BE] bg-[#FAF8F3]/95 sage:bg-[#F3EFE2]/95 backdrop-blur-sm">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#9E4F26] sage:text-[#465B3C]">
                  Verified Credentials · {SENPAI_PROFILE.fullName}
                </p>
                <h3
                  id="certifications-modal-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-[#181715] sage:text-[#1C2017]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Certifications
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certifications"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#DDD7CE] sage:border-[#B9BEA4] text-[#57534E] sage:text-[#4C5241] hover:text-[#181715] sage:hover:text-[#1C2017] transition-colors cursor-pointer shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body: Expanded Single Certificate View OR 2-Column Certificate Gallery */}
            <div className="p-6">
              {expandedCert ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4
                        className="text-lg sm:text-xl font-bold text-[#181715] sage:text-[#1C2017]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {expandedCert.title}
                      </h4>
                      <p className="text-xs font-mono text-[#6E6A63] sage:text-[#555B48]">
                        {expandedCert.issuer} · {expandedCert.issuedDate} · Code{' '}
                        {expandedCert.certificateCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedCert(null)}
                      className="px-3.5 py-1.5 rounded-full border border-[#D4CEC3] sage:border-[#B6BA9F] text-xs font-medium text-[#181715] sage:text-[#1C2017] hover:border-[#181715] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Back to all
                    </button>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-[#DDD7CE] sage:border-[#B6BA9F] bg-white shadow-sm">
                    <img
                      src={expandedCert.imageUrl}
                      alt={`${expandedCert.title} certificate for ${SENPAI_PROFILE.fullName}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </div>

                  <div className="flex justify-end">
                    <a
                      href={sanitizeExternalUrl(expandedCert.imageUrl) ?? expandedCert.imageUrl}
                      download={expandedCert.downloadFilename}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5] text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>Download Certificate</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {CERTIFICATIONS.map((cert) => {
                    const safeHref = sanitizeExternalUrl(cert.imageUrl);
                    return (
                      <article
                        key={cert.id}
                        data-testid={`certificate-card-${cert.id}`}
                        className="flex flex-col rounded-[20px] border border-[#E2DCD2] sage:border-[#C2C6B0] bg-[#F5F1E9]/80 sage:bg-[#EAE6D5]/80 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedCert(cert)}
                          aria-label={`Zoom ${cert.title} certificate`}
                          className="group relative block w-full bg-white border-b border-[#E2DCD2] sage:border-[#C2C6B0] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                        >
                          <img
                            src={cert.imageUrl}
                            alt={`${cert.title} certificate for ${SENPAI_PROFILE.fullName}`}
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[936/665] object-cover block transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#181715]/80 text-[#FAF8F3] text-[11px] font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 size={11} aria-hidden="true" />
                            <span>Zoom</span>
                          </span>
                        </button>

                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-1">
                            <h4
                              className="text-base sm:text-lg font-bold tracking-tight text-[#181715] sage:text-[#1C2017] leading-snug"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {cert.title}
                            </h4>
                            <p className="text-xs font-mono text-[#6E6A63] sage:text-[#505644]">
                              {cert.issuer} · {cert.issuedDate} · Code {cert.certificateCode}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E2DCD2] sage:border-[#C2C6B0]">
                            <button
                              type="button"
                              onClick={() => setExpandedCert(cert)}
                              aria-label={`Preview ${cert.title} full size`}
                              className="text-xs font-medium text-[#57534E] sage:text-[#3A4031] hover:text-[#181715] sage:hover:text-[#1C2017] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                            >
                              Preview full size
                            </button>

                            {safeHref && (
                              <a
                                href={safeHref}
                                download={cert.downloadFilename}
                                data-testid={`certificate-download-${cert.id}`}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5] text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                              >
                                <Download size={13} aria-hidden="true" />
                                <span>Download</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
