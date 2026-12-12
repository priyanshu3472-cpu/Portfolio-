import { ReactNode } from 'react';
import { Gamepad2, Globe, Link2, TrendingUp, User } from 'lucide-react';

export function DesktopMonitorFrame({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[440px] mx-auto select-none">
      {/* Monitor Bezel */}
      <div className="rounded-[18px] bg-[#1C1B19] p-[7px] shadow-[0_18px_40px_rgba(20,19,17,0.22)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.65)] ring-1 ring-black/15 dark:ring-white/10">
        <div className="rounded-[12px] overflow-hidden bg-[#141311] aspect-[16/10] relative">
          {children}
        </div>
      </div>
      {/* Metallic Stand Neck & Base */}
      <div aria-hidden="true" className="flex flex-col items-center">
        <div className="w-16 h-4 bg-gradient-to-b from-[#BDB8AE] via-[#D8D3C9] to-[#B0AAA0] dark:from-[#3A3631] dark:via-[#4A453F] dark:to-[#2D2A26]" />
        <div className="w-32 h-2 rounded-full bg-gradient-to-r from-[#B8B2A8] via-[#E5E0D7] to-[#B8B2A8] dark:from-[#2C2824] dark:via-[#4E4942] dark:to-[#2C2824] shadow-sm" />
      </div>
    </div>
  );
}

export function PhoneMockupFrame({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[238px] mx-auto select-none">
      <div className="rounded-[34px] bg-[#181715] p-[7px] shadow-[0_20px_44px_rgba(20,19,17,0.26)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.72)] ring-1 ring-black/20 dark:ring-white/15">
        <div className="rounded-[28px] overflow-hidden bg-[#0E1015] aspect-[9/16] relative flex flex-col">
          {/* Dynamic Island */}
          <div
            aria-hidden="true"
            className="absolute top-2 left-1/2 -translate-x-1/2 z-20 w-16 h-4 rounded-full bg-black/95 flex items-center justify-end pr-1.5"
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
          <span className="tabular-nums">8 STOPS · LIVE</span>
        </div>

        <svg viewBox="0 0 420 155" className="w-full flex-1 my-1" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="islandWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F472B6" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Glowing Sky Lanterns */}
          <g className="animate-float-gentle">
            <rect x="64" y="24" width="10" height="14" rx="3" fill="#FDE68A" fillOpacity="0.9" />
            <rect x="336" y="18" width="9" height="13" rx="3" fill="#FDBA74" fillOpacity="0.9" />
            <rect x="292" y="34" width="7" height="10" rx="2" fill="#FDE68A" fillOpacity="0.75" />
          </g>

          {/* Water & Island Mound */}
          <rect x="0" y="114" width="420" height="41" rx="6" fill="url(#islandWater)" />
          <ellipse cx="210" cy="118" rx="158" ry="20" fill="#4D7C5A" fillOpacity="0.88" />
          <ellipse cx="210" cy="114" rx="138" ry="14" fill="#68A36F" fillOpacity="0.92" />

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
          <g className="animate-float-gentle">
            <rect x="128" y="72" width="22" height="28" rx="3" fill="#FFF1F2" stroke="#F472B6" strokeWidth="1.5" />
            <line x1="133" y1="80" x2="145" y2="80" stroke="#F472B6" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="133" y1="86" x2="144" y2="86" stroke="#F9A8D4" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="139" cy="94" r="2.5" fill="#E11D48" />
          </g>

          {/* Flying Pink Dragon */}
          <path d="M 244 38 Q 288 14, 344 36" stroke="#F9A8D4" strokeWidth="1.4" strokeDasharray="4 4" strokeOpacity="0.65" />
          <g className="animate-float-gentle">
            <path d="M286 28 L300 22 L308 29 L298 32 Z" fill="#F472B6" />
            <path d="M291 25 L283 16 L296 23 Z" fill="#C084FC" />
          </g>
        </svg>

        <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-pink-100/80 z-10">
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
      <div className="w-full h-full bg-[#EDEAE4] text-[#181715] p-4 flex flex-col justify-between relative">
        <div className="flex items-center justify-between text-[9px] font-mono text-[#6E6A63]">
          <span className="font-bold text-[#181715]">senpai</span>
          <span>Patna · IST</span>
        </div>
        <div className="my-auto grid grid-cols-12 gap-3 items-center">
          <div className="col-span-7 space-y-2">
            <p className="text-lg font-bold leading-none tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              Hi, I&apos;m Priyanshu.
            </p>
            <div className="rounded-md bg-[#FAF8F3] border border-black/15 px-2.5 py-1.5 shadow-[0_3px_0_0_#181715] -rotate-1 inline-block">
              <span className="text-xs font-bold tracking-tight">Web Builder</span>
            </div>
          </div>
          <div className="col-span-5 flex justify-end gap-1.5">
            <div className="w-8 h-16 rounded-t-full bg-[#1E2C4F] border-2 border-white shadow-sm flex items-center justify-center">
              <span className="w-4 h-1.5 bg-[#D4B46A] rounded-[1px]" />
            </div>
            <div className="w-8 h-16 rounded-t-full bg-[#432539] border-2 border-white shadow-sm flex items-center justify-center">
              <span className="w-4 h-1.5 bg-[#D4B46A] rounded-[1px]" />
            </div>
            <div className="w-8 h-16 rounded-t-full bg-[#9E4F26] border-2 border-white shadow-sm flex items-center justify-center">
              <span className="w-4 h-1.5 bg-[#D4B46A] rounded-[1px]" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono text-[#6E6A63] border-t border-black/10 pt-2">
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
      <div className="w-full h-full bg-gradient-to-b from-[#0C192C] via-[#102642] to-[#08101D] text-white pt-9 pb-4 px-3.5 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono text-sky-300">
          <span>DRAGON FLAP</span>
          <span className="tabular-nums text-amber-300">BEST 48</span>
        </div>

        {/* Arcade Playfield */}
        <div className="relative flex-1 my-3 rounded-2xl bg-[#07111F]/80 border border-sky-400/20 overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 180 220" className="w-full h-full" fill="none" aria-hidden="true">
            {/* Obstacle Pillars */}
            <rect x="52" y="0" width="22" height="68" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.4" />
            <rect x="52" y="138" width="22" height="82" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.4" />

            <rect x="128" y="0" width="22" height="92" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.4" />
            <rect x="128" y="160" width="22" height="60" rx="4" fill="#1E3A5F" stroke="#38BDF8" strokeOpacity="0.4" />

            {/* Flight Arc */}
            <path d="M 10 112 Q 44 82, 86 108 T 165 124" stroke="#38BDF8" strokeWidth="1.6" strokeDasharray="4 4" strokeOpacity="0.65" />

            {/* Chibi Dragon Hero */}
            <g className="animate-float-gentle">
              <circle cx="90" cy="108" r="14" fill="#38BDF8" />
              <path d="M76 106 L65 98 L72 112 Z" fill="#818CF8" />
              <path d="M103 105 L114 109 L103 113 Z" fill="#FBBF24" />
              <circle cx="95" cy="104" r="2.5" fill="#09090B" />
            </g>
          </svg>
        </div>

        {/* Bottom HUD */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-sky-200/80">
            <span>18 Skins · Classic Ember</span>
            <Gamepad2 size={12} className="text-sky-300" />
          </div>
          <div className="w-full py-1.5 rounded-xl bg-sky-500 text-center text-[11px] font-semibold text-slate-950">
            Tap or Space to Flap
          </div>
        </div>
      </div>
    </PhoneMockupFrame>
  );
}

export function CreatorHubPhoneMockup() {
  return (
    <PhoneMockupFrame>
      <div className="w-full h-full bg-gradient-to-b from-[#FAF6EF] via-[#F2E9DC] to-[#EAE0D0] text-[#181715] pt-9 pb-4 px-3.5 flex flex-col justify-between">
        <div className="text-center space-y-1">
          <div className="w-10 h-10 mx-auto rounded-full bg-[#9E4F26]/15 border border-[#9E4F26]/30 flex items-center justify-center text-[#9E4F26]">
            <User size={16} />
          </div>
          <p className="text-xs font-bold tracking-tight">Creator Bio Hub</p>
          <p className="text-[9px] font-mono text-[#6E6A63]">BRAND REELS · SHOPPING LINKS</p>
        </div>

        <div className="space-y-2 my-3">
          <div className="rounded-xl bg-[#181715] text-[#FAF8F3] p-2.5 space-y-1">
            <div className="flex items-center justify-between text-[9px] font-mono text-[#DDA172]">
              <span>BRAND SHOWCASE</span>
              <span>4 REELS</span>
            </div>
            <p className="text-[11px] font-semibold leading-tight">Collaboration Portfolio</p>
          </div>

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
          <div className="rounded-lg bg-[#272420] border border-white/10 p-2.5 space-y-1">
            <p className="text-[9px] font-mono text-[#A8A29E]">01</p>
            <p className="text-[11px] font-semibold leading-tight">Product Pitching</p>
            <p className="text-[9px] text-[#A8A29E] leading-snug">Clear benefits &amp; value framing</p>
          </div>
          <div className="rounded-lg bg-[#272420] border border-white/10 p-2.5 space-y-1">
            <p className="text-[9px] font-mono text-[#A8A29E]">02</p>
            <p className="text-[11px] font-semibold leading-tight">Customer Q&amp;A</p>
            <p className="text-[9px] text-[#A8A29E] leading-snug">Trust building &amp; persuasion</p>
          </div>
          <div className="rounded-lg bg-[#272420] border border-white/10 p-2.5 space-y-1">
            <p className="text-[9px] font-mono text-[#A8A29E]">03</p>
            <p className="text-[11px] font-semibold leading-tight">Follow-Ups</p>
            <p className="text-[9px] text-[#A8A29E] leading-snug">Long-term relationships</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#9F9A90] border-t border-white/10 pt-2">
          <span>English · Hindi</span>
          <span>Ready for Sales &amp; BD Internships</span>
        </div>
      </div>
    </DesktopMonitorFrame>
  );
}
