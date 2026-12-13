import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Globe, Link2, TrendingUp, User } from 'lucide-react';

export function DesktopMonitorFrame({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[420px] mx-auto select-none">
      {/* Monitor Bezel */}
      <div className="rounded-[18px] bg-[#1C1B19] p-[7px] shadow-[0_18px_40px_rgba(20,19,17,0.22)] ring-1 ring-black/15">
        <div className="rounded-[12px] overflow-hidden bg-[#141311] aspect-[16/10] relative">
          {children}
        </div>
      </div>
      {/* Metallic Stand Neck & Base */}
      <div aria-hidden="true" className="flex flex-col items-center">
        <div className="w-16 h-3.5 bg-gradient-to-b from-[#BDB8AE] via-[#D8D3C9] to-[#B0AAA0]" />
        <div className="w-32 h-2 rounded-full bg-gradient-to-r from-[#B8B2A8] via-[#E5E0D7] to-[#B8B2A8] shadow-sm" />
      </div>
    </div>
  );
}

export function PhoneMockupFrame({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[214px] mx-auto select-none">
      <div className="rounded-[32px] bg-[#181715] p-[6px] shadow-[0_20px_44px_rgba(20,19,17,0.26)] ring-1 ring-black/20">
        <div className="rounded-[26px] overflow-hidden bg-[#0E1015] aspect-[9/16] relative flex flex-col">
          {/* Dynamic Island */}
          <div
            aria-hidden="true"
            className="absolute top-2 left-1/2 -translate-x-1/2 z-20 w-14 h-3.5 rounded-full bg-black/95 flex items-center justify-end pr-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#1F2937]" />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export function BirthdayIslandMockup() {
  return (
    <DesktopMonitorFrame>
      <div className="w-full h-full bg-gradient-to-b from-[#2B1B32] via-[#4A2643] to-[#21172D] p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono text-pink-200/90 z-10">
          <span>SUHAIMA&apos;S 3D ISLAND</span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-pink-400"
            />
            8 STOPS · LIVE
          </span>
        </div>

        <svg viewBox="0 0 420 155" className="w-full flex-1 my-1" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="islandWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F472B6" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.12" />
            </linearGradient>
            <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Twinkling Night Stars */}
          <motion.circle
            cx="42"
            cy="26"
            r="1.8"
            fill="#FDE68A"
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.9, 1.3, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="148"
            cy="20"
            r="1.5"
            fill="#FBCFE8"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.8, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="374"
            cy="32"
            r="1.7"
            fill="#FDE68A"
            animate={{ opacity: [0.2, 0.95, 0.2] }}
            transition={{ duration: 2.4, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Rising Sky Lanterns */}
          <motion.g
            animate={{ y: [4, -10, 4], x: [0, 4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="69" cy="31" r="14" fill="url(#lanternGlow)" />
            <rect x="64" y="24" width="10" height="14" rx="3" fill="#FDE68A" fillOpacity="0.95" />
          </motion.g>

          <motion.g
            animate={{ y: [6, -12, 6], x: [0, -5, 0] }}
            transition={{ duration: 4.8, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="340" cy="24" r="13" fill="url(#lanternGlow)" />
            <rect x="336" y="18" width="9" height="13" rx="3" fill="#FDBA74" fillOpacity="0.95" />
          </motion.g>

          <motion.g
            animate={{ y: [5, -8, 5] }}
            transition={{ duration: 3.6, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="292" y="34" width="7" height="10" rx="2" fill="#FDE68A" fillOpacity="0.82" />
          </motion.g>

          {/* Water & Shimmering Reflection */}
          <rect x="0" y="114" width="420" height="41" rx="6" fill="url(#islandWater)" />
          <motion.ellipse
            cx="210"
            cy="138"
            rx="84"
            ry="4"
            fill="#F9A8D4"
            fillOpacity="0.22"
            style={{ transformOrigin: '210px 138px' }}
            animate={{ scaleX: [0.88, 1.16, 0.88], opacity: [0.16, 0.34, 0.16] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <ellipse cx="210" cy="118" rx="158" ry="20" fill="#4D7C5A" fillOpacity="0.9" />
          <ellipse cx="210" cy="114" rx="138" ry="14" fill="#68A36F" fillOpacity="0.94" />

          {/* Sakura Trees */}
          <rect x="94" y="88" width="5" height="24" rx="2" fill="#7C5447" />
          <circle cx="96" cy="80" r="16" fill="#FBCFE8" />
          <circle cx="85" cy="85" r="10" fill="#F9A8D4" />

          <rect x="318" y="88" width="5" height="24" rx="2" fill="#7C5447" />
          <circle cx="320" cy="80" r="15" fill="#FBCFE8" />
          <circle cx="332" cy="85" r="9.5" fill="#F9A8D4" />

          {/* Pastel Castle Hall */}
          <rect x="176" y="56" width="68" height="52" rx="4" fill="#FDF2F8" />
          <rect x="162" y="66" width="18" height="42" rx="3" fill="#FCE7F3" />
          <rect x="240" y="66" width="18" height="42" rx="3" fill="#FCE7F3" />
          <polygon points="210,24 188,56 232,56" fill="#EC4899" />
          <polygon points="171,44 159,66 183,66" fill="#F472B6" />
          <polygon points="249,44 237,66 261,66" fill="#F472B6" />
          <path d="M201 108 V88 A9 9 0 0 1 219 88 V108 Z" fill="#9D4E73" />

          {/* Floating Letter */}
          <motion.g
            animate={{ y: [0, -7, 0], rotate: [-2, 3, -2] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '139px 86px' }}
          >
            <rect x="128" y="72" width="22" height="28" rx="3" fill="#FFF1F2" stroke="#F472B6" strokeWidth="1.5" />
            <line x1="133" y1="80" x2="145" y2="80" stroke="#F472B6" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="133" y1="86" x2="144" y2="86" stroke="#F9A8D4" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="139" cy="94" r="2.5" fill="#E11D48" />
          </motion.g>

          {/* Gliding Pink Dragon */}
          <path d="M 244 38 Q 288 14, 344 36" stroke="#F9A8D4" strokeWidth="1.4" strokeDasharray="4 4" strokeOpacity="0.6" />
          <motion.g
            animate={{ x: [-24, 22, -24], y: [3, -6, 3] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M286 28 L300 22 L308 29 L298 32 Z" fill="#F472B6" />
            <motion.path
              d="M291 25 L283 14 L296 23 Z"
              fill="#C084FC"
              animate={{ scaleY: [1, 0.55, 1] }}
              transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '291px 24px' }}
            />
          </motion.g>
        </svg>

        <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-pink-100/85 z-10">
          <span className="truncate">Ocean Dance · Castle · Lanterns</span>
          <span className="whitespace-nowrap shrink-0">Shareable</span>
        </div>
      </div>
    </DesktopMonitorFrame>
  );
}

export function PortfolioPreviewMockup() {
  return (
    <DesktopMonitorFrame>
      <div className="w-full h-full bg-gradient-to-br from-[#EFECE4] via-[#E5E3D3] to-[#C8CEB6] text-[#181715] p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between text-[9px] font-mono text-[#525645]">
          <span className="font-bold text-[#181715]">senpai</span>
          <span>Patna · IST</span>
        </div>
        <div className="my-auto grid grid-cols-12 gap-3 items-center">
          <div className="col-span-7 space-y-2">
            <p className="text-lg font-bold leading-none tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              Hi, I&apos;m Priyanshu.
            </p>
            <motion.div
              animate={{ rotate: [-1.5, 0.8, -1.5], y: [0, -2, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-md bg-[#FAF8F3] border border-black/15 px-2.5 py-1.5 shadow-[0_3px_0_0_#181715] inline-block"
            >
              <span className="text-xs font-bold tracking-tight">Web / App Dev</span>
            </motion.div>
          </div>
          <div className="col-span-5 flex justify-end gap-1.5">
            {[
              { bg: '#1E2D4F', delay: 0 },
              { bg: '#482B3F', delay: 0.25 },
              { bg: '#6D7D69', delay: 0.5 },
              { bg: '#A45324', delay: 0.75 },
            ].map((door) => (
              <motion.div
                key={door.bg}
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.8, delay: door.delay, repeat: Infinity, ease: 'easeInOut' }}
                className="w-7 h-15 rounded-t-full border-2 border-white shadow-sm flex items-center justify-center"
                style={{ backgroundColor: door.bg }}
              >
                <span className="w-3.5 h-1.5 bg-[#D4B46A] rounded-[1px]" />
              </motion.div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono text-[#525645] border-t border-black/10 pt-2">
          <span>Pull-Cord Theme · 3D Doors</span>
          <Globe size={11} />
        </div>
      </div>
    </DesktopMonitorFrame>
  );
}

export function FlaywirdPhoneMockup() {
  return (
    <PhoneMockupFrame>
      <div className="w-full h-full bg-gradient-to-b from-[#0C192C] via-[#102642] to-[#08101D] text-white pt-8 pb-3.5 px-3 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono text-sky-300">
          <span>DRAGON FLAP</span>
          <span className="tabular-nums text-amber-300">BEST 48</span>
        </div>

        {/* Animated Arcade Playfield */}
        <div className="relative flex-1 my-2.5 rounded-2xl bg-[#07111F]/85 border border-sky-400/25 overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 180 220" className="w-full h-full" fill="none" aria-hidden="true">
            {/* Continuously Scrolling Pillars (Right to Left) */}
            <motion.g
              animate={{ x: [0, -110] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            >
              <rect x="64" y="0" width="22" height="68" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.5" />
              <rect x="64" y="138" width="22" height="82" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.5" />

              <rect x="174" y="0" width="22" height="90" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.5" />
              <rect x="174" y="158" width="22" height="62" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.5" />

              <rect x="284" y="0" width="22" height="68" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.5" />
              <rect x="284" y="138" width="22" height="82" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.5" />
            </motion.g>

            {/* Flight Trail */}
            <path d="M 10 112 Q 44 88, 86 108 T 165 120" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.55" />

            {/* Flapping Chibi Dragon Hero */}
            <motion.g
              animate={{ y: [6, -14, 6], rotate: [7, -11, 7] }}
              transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '76px 108px' }}
            >
              <circle cx="76" cy="108" r="14" fill="#38BDF8" />
              <motion.path
                d="M63 106 L50 94 L59 112 Z"
                fill="#818CF8"
                animate={{ rotate: [-14, 18, -14] }}
                transition={{ duration: 0.34, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '63px 106px' }}
              />
              <path d="M89 105 L100 109 L89 113 Z" fill="#FBBF24" />
              <circle cx="81" cy="104" r="2.5" fill="#09090B" />
            </motion.g>
          </svg>
        </div>

        {/* Bottom HUD */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[9px] font-mono text-sky-200/80">
            <span>18 Skins · Classic Ember</span>
            <Gamepad2 size={11} className="text-sky-300" />
          </div>
          <motion.div
            animate={{ scale: [1, 1.025, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full py-1.5 rounded-xl bg-sky-400 text-center text-[10px] font-semibold text-slate-950"
          >
            Tap or Space to Flap
          </motion.div>
        </div>
      </div>
    </PhoneMockupFrame>
  );
}

export function CreatorHubPhoneMockup() {
  return (
    <PhoneMockupFrame>
      <div className="w-full h-full bg-gradient-to-b from-[#FAF6EF] via-[#F2E9DC] to-[#EAE0D0] text-[#181715] pt-8 pb-3.5 px-3 flex flex-col justify-between">
        <div className="text-center space-y-1">
          <div className="w-9 h-9 mx-auto rounded-full bg-[#9E4F26]/15 border border-[#9E4F26]/30 flex items-center justify-center text-[#9E4F26]">
            <User size={15} />
          </div>
          <p className="text-xs font-bold tracking-tight">Creator Bio Hub</p>
          <p className="text-[9px] font-mono text-[#6E6A63]">BRAND REELS · SHOPPING LINKS</p>
        </div>

        <div className="space-y-2 my-2">
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-xl bg-[#181715] text-[#FAF8F3] p-2.5 space-y-1"
          >
            <div className="flex items-center justify-between text-[9px] font-mono text-[#DDA172]">
              <span>BRAND SHOWCASE</span>
              <span>4 REELS</span>
            </div>
            <p className="text-[11px] font-semibold leading-tight">Collaboration Portfolio</p>
          </motion.div>

          <div className="rounded-xl bg-white border border-[#181715]/10 px-2.5 py-2 flex items-center justify-between">
            <span className="text-[10px] font-medium">Curated Product Picks</span>
            <Link2 size={11} className="text-[#9E4F26]" />
          </div>

          <div className="rounded-xl bg-white border border-[#181715]/10 px-2.5 py-2 flex items-center justify-between">
            <span className="text-[10px] font-medium">Direct Brand Inquiries</span>
            <TrendingUp size={11} className="text-[#9E4F26]" />
          </div>
        </div>

        <p className="text-center text-[9px] font-mono text-[#736E66]">
          1 Bio Link · Audience + Brands
        </p>
      </div>
    </PhoneMockupFrame>
  );
}

export function SalesPitchDeckMockup() {
  return (
    <DesktopMonitorFrame>
      <div className="w-full h-full bg-[#1C1A17] text-[#F4F1EC] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#DDA172]">
          <span>SALES &amp; CUSTOMER COMMUNICATION</span>
          <span>FLP · OUTREACH</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-2">
          {[
            { num: '01', title: 'Product Pitching', desc: 'Clear benefits & value framing', delay: 0 },
            { num: '02', title: 'Customer Q&A', desc: 'Trust building & persuasion', delay: 0.15 },
            { num: '03', title: 'Follow-Ups', desc: 'Long-term relationships', delay: 0.3 },
          ].map((step) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0.85, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: step.delay }}
              className="rounded-lg bg-[#272420] border border-white/10 p-2.5 space-y-1"
            >
              <p className="text-[9px] font-mono text-[#A8A29E]">{step.num}</p>
              <p className="text-[11px] font-semibold leading-tight">{step.title}</p>
              <p className="text-[9px] text-[#A8A29E] leading-snug">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#9F9A90] border-t border-white/10 pt-2">
          <span>English · Hindi</span>
          <span>Ready for Sales &amp; BD Internships</span>
        </div>
      </div>
    </DesktopMonitorFrame>
  );
}
