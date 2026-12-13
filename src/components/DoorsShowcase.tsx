import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import {
  DOOR_ROOMS,
  DoorRoom,
  DoorRoomId,
  getClosestDoorIndex,
  getDoorRoomById,
  getProjectsForDoor,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  sanitizeExternalUrl,
} from '../utils/siteConfig';
import {
  BirthdayIslandMockup,
  CreatorHubPhoneMockup,
  FlaywirdPhoneMockup,
  PortfolioPreviewMockup,
  SalesPitchDeckMockup,
} from './ProjectMockups';

interface DoorsShowcaseProps {
  onNavigateContact: () => void;
}

interface RoomShowcaseCard {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  tools: string[];
  liveUrl?: string;
  ctaLabel?: string;
  mockup: 'birthday' | 'portfolio' | 'flaywird' | 'creator-hub' | 'sales-pitch';
}

function buildCardsForRoom(room: DoorRoom): RoomShowcaseCard[] {
  const realProjects = getProjectsForDoor(PORTFOLIO_PROJECTS, room.id);

  const projectCards: RoomShowcaseCard[] = realProjects.map((project: PortfolioProject) => ({
    id: project.id,
    eyebrow: `${project.categoryLabel} · ${project.status}`,
    title: project.title,
    subtitle: project.tools.slice(0, 2).join(' · '),
    summary: project.summary,
    details: project.details,
    tools: project.tools,
    liveUrl: project.liveUrl,
    ctaLabel: project.id === 'flaywird-game' ? 'Play live game' : 'Go to live website',
    mockup:
      project.id === 'birthday-surprise'
        ? 'birthday'
        : project.id === 'flaywird-game'
          ? 'flaywird'
          : 'creator-hub',
  }));

  if (room.id === 'web-developer') {
    projectCards.push({
      id: 'senpai-personal-portfolio',
      eyebrow: 'Personal Site · Live',
      title: 'Senpai Tactile Portfolio',
      subtitle: 'Interactive Doors · Pull-Cord Theme',
      summary:
        'A tactile, warm-editorial portfolio crafted with physical interactions: a hanging walnut pull-cord theme switch, spiral-bound role flip pad, and 3D arched doors.',
      details: [
        'Designed around physical metaphors—pulling the top-right wooden cord switches the room between warm cream paper and soft sage green.',
        'Features 3D swinging arched doorways that open into focused project rooms and a scroll-synced time-travel journey timeline.',
      ],
      tools: ['React & Motion', 'Tailwind CSS', '3D Perspective', 'Responsive'],
      mockup: 'portfolio',
    });
  }

  if (room.id === 'flp-work') {
    projectCards.push({
      id: 'flp-sales-outreach',
      eyebrow: 'Forever Living Products (FLP) · Field & Sales',
      title: 'FLP Sales & Field Work',
      subtitle: 'Product Pitching · Customer Communication · Field Outreach',
      summary:
        'Hands-on sales and field communication experience with Forever Living Products (FLP)—explaining product benefits clearly, answering customer questions, and building trust.',
      details: [
        'Worked directly on sales activities and communicated clear, accurate product information to prospective customers.',
        'Practiced structured product pitching, live demonstrations, benefit framing, and calm objection handling.',
        'Developed dependable field communication habits in persuasion, timely follow-ups, and long-term customer relationship building across English and Hindi.',
      ],
      tools: ['Field Sales', 'Product Pitching', 'Customer Communication', 'Follow-ups'],
      mockup: 'sales-pitch',
    });
  }

  return projectCards;
}

function RoomMockup({ type }: { type: RoomShowcaseCard['mockup'] }) {
  switch (type) {
    case 'birthday':
      return <BirthdayIslandMockup />;
    case 'portfolio':
      return <PortfolioPreviewMockup />;
    case 'flaywird':
      return <FlaywirdPhoneMockup />;
    case 'creator-hub':
      return <CreatorHubPhoneMockup />;
    case 'sales-pitch':
      return <SalesPitchDeckMockup />;
  }
}

interface ArchedDoorCardProps {
  room: DoorRoom;
  isFocused: boolean;
  isOpening: boolean;
  onFocus: () => void;
  onOpen: () => void;
}

function ArchedDoorCard({
  room,
  isFocused,
  isOpening,
  onFocus,
  onOpen,
}: ArchedDoorCardProps) {
  const [hovered, setHovered] = useState(false);
  const doorAngle = isOpening ? -82 : hovered ? -14 : 0;

  return (
    <div
      className="flex flex-col items-center group"
      onMouseEnter={() => {
        setHovered(true);
        onFocus();
      }}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${room.title} door`}
        data-testid={`door-${room.id}`}
        className={`relative w-[224px] sm:w-[236px] lg:w-[216px] xl:w-[236px] h-[344px] sm:h-[364px] lg:h-[336px] xl:h-[362px] rounded-t-[130px] rounded-b-[10px] p-[11px] pb-0 transition-transform duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E4F26] ${
          isFocused
            ? 'scale-100'
            : 'scale-[0.97] opacity-92 hover:scale-100 hover:opacity-100'
        }`}
        style={{
          background:
            'linear-gradient(180deg, #FDFBF7 0%, #EFEAE1 62%, #E3DDD2 100%)',
          boxShadow:
            'inset 0 2px 3px rgba(255,255,255,0.95), 0 20px 38px rgba(24,23,21,0.14)',
        }}
      >
        {/* Outer Plaster Arch Inner Bevel */}
        <div
          className="relative w-full h-full rounded-t-[120px] rounded-b-[4px] p-[6px] pb-0 door-perspective overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, #D8D1C6 0%, #EAE4DA 40%, #D2CBBF 100%)',
            boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.16)',
          }}
        >
          {/* Warm Gallery Glow Behind Door */}
          <div
            aria-hidden="true"
            className="absolute inset-[6px] bottom-0 rounded-t-[114px] overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 72% 46%, #FFF8E6 0%, #F2D69A 52%, #5C3D18 100%)',
            }}
          >
            <motion.div
              animate={{ opacity: isOpening ? 1 : hovered ? 0.85 : 0.28 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-l from-amber-200/80 via-amber-100/50 to-transparent"
            />
          </div>

          {/* 3D Swinging Slatted Wood Door Leaf */}
          <motion.div
            animate={{
              rotateY: doorAngle,
            }}
            transition={
              isOpening
                ? { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
                : { type: 'spring', stiffness: 260, damping: 24 }
            }
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              backgroundColor: room.doorColor,
              backgroundImage: room.doorGradient,
            }}
            className="relative w-full h-full rounded-t-[114px] rounded-b-[2px] overflow-hidden shadow-[4px_0_18px_rgba(0,0,0,0.34)]"
          >
            <div aria-hidden="true" className="absolute inset-0 door-slats pointer-events-none" />

            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-t-[114px] pointer-events-none"
              style={{
                boxShadow:
                  'inset 0 12px 20px rgba(0,0,0,0.24), inset -2px 0 8px rgba(255,255,255,0.12)',
              }}
            />

            {/* Brushed Brass Nameplate Plaque */}
            <div className="relative z-10 mt-[92px] sm:mt-[104px] mx-auto w-[132px] sm:w-[144px] px-3 py-2.5 rounded-[3px] brass-plaque text-center">
              <span aria-hidden="true" className="absolute top-1 left-1 w-1 h-1 rounded-full bg-[#6B4F1B]/75" />
              <span aria-hidden="true" className="absolute top-1 right-1 w-1 h-1 rounded-full bg-[#6B4F1B]/75" />
              <span aria-hidden="true" className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-[#6B4F1B]/75" />
              <span aria-hidden="true" className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-[#6B4F1B]/75" />

              <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.14em] leading-[1.3] text-[#2B200B] uppercase">
                {room.plaqueLines[0]}
                <br />
                {room.plaqueLines[1]}
              </span>
            </div>

            {/* Brass Lever Handle & Keyhole Escutcheon */}
            <div
              aria-hidden="true"
              className="absolute right-4 sm:right-5 top-[58%] flex flex-col items-end gap-2.5 z-10"
            >
              <div className="relative flex items-center">
                <span className="w-10 sm:w-11 h-2.5 rounded-full brass-handle -mr-2.5 relative z-10" />
                <span className="w-4 h-4 rounded-full brass-plaque border border-[#7A5B1F]/40" />
              </div>

              <div className="mr-0.5 w-3.5 h-5 rounded-full brass-plaque flex flex-col items-center justify-center gap-[1px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2B1F0A]" />
                <span className="w-[2px] h-1.5 bg-[#2B1F0A] rounded-b-xs" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-2.5 bg-black/25"
            />
          </motion.div>
        </div>
      </button>

      {/* Subtle caption below door */}
      <div className="mt-4 text-center space-y-0.5">
        <p className="text-sm font-semibold text-[#181715] sage:text-[#1C2017]">
          {room.title}
        </p>
        <p className="text-xs font-mono text-[#6E6A63] sage:text-[#4C5241]">
          Tap to open door {room.number}
        </p>
      </div>
    </div>
  );
}

export function DoorsShowcase({ onNavigateContact }: DoorsShowcaseProps) {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [openingDoorId, setOpeningDoorId] = useState<DoorRoomId | null>(null);
  const [activeRoomId, setActiveRoomId] = useState<DoorRoomId | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const openTimerRef = useRef<number | null>(null);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!activeRoomId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveRoomId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeRoomId]);

  const focusedRoom = DOOR_ROOMS[focusedIndex];
  const activeRoom = activeRoomId ? getDoorRoomById(activeRoomId) : null;
  const activeCards = activeRoom ? buildCardsForRoom(activeRoom) : [];

  const scrollMobileToDoor = (targetIndex: number) => {
    const track = mobileTrackRef.current;
    const item = mobileItemRefs.current[targetIndex];
    if (!track || !item) return;
    const targetLeft = item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  };

  const handleFocusDoor = (targetIndex: number, syncScroll = true) => {
    setFocusedIndex(targetIndex);
    if (syncScroll) {
      scrollMobileToDoor(targetIndex);
    }
  };

  const handleOpenDoor = (roomId: DoorRoomId) => {
    if (openingDoorId) return;
    const idx = DOOR_ROOMS.findIndex((r) => r.id === roomId);
    if (idx >= 0) handleFocusDoor(idx, true);

    setOpeningDoorId(roomId);
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }
    openTimerRef.current = window.setTimeout(() => {
      setActiveRoomId(roomId);
      setOpeningDoorId(null);
      openTimerRef.current = null;
    }, 460);
  };

  const handleStepDoor = (direction: -1 | 1) => {
    const nextIndex = (focusedIndex + direction + DOOR_ROOMS.length) % DOOR_ROOMS.length;
    handleFocusDoor(nextIndex, true);
  };

  const handleMobileTrackScroll = () => {
    const track = mobileTrackRef.current;
    const first = mobileItemRefs.current[0];
    const second = mobileItemRefs.current[1];
    if (!track || !first) return;
    const stride = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth + 24;
    const nextIndex = getClosestDoorIndex(track.scrollLeft, stride, DOOR_ROOMS.length);
    if (nextIndex !== focusedIndex) {
      setFocusedIndex(nextIndex);
    }
  };

  return (
    <section
      id="doors"
      className="py-18 sm:py-24 border-t border-[#DCD6CC] sage:border-[#AEB39B] scroll-mt-20"
    >
      {/* Editorial Section Heading */}
      <div className="space-y-6 mb-10 sm:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-3">
            <h2
              className="text-[clamp(2rem,4.6vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#181715] sage:text-[#1B1F16] max-w-[14ch]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Magic happens behind the doors
            </h2>
          </div>

          {/* Door Prev / Next Controls */}
          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => handleStepDoor(-1)}
              aria-label="Previous door"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4CEC3] sage:border-[#A7AD94] bg-[#F7F4EE] sage:bg-[#F1EEE1] text-[#181715] sage:text-[#1C2017] hover:border-[#181715] sage:hover:border-[#1E2318] transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => handleStepDoor(1)}
              aria-label="Next door"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4CEC3] sage:border-[#A7AD94] bg-[#F7F4EE] sage:bg-[#F1EEE1] text-[#181715] sage:text-[#1C2017] hover:border-[#181715] sage:hover:border-[#1E2318] transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Active Door Descriptor + Progress Dots */}
        <div className="pt-5 border-t border-[#DDD7CD] sage:border-[#AEB39B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#181715] sage:text-[#1C2017]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {focusedRoom.title}
            </p>
            <p className="text-[11px] font-mono tracking-[0.14em] text-[#6E6A63] sage:text-[#4C5241] uppercase">
              {focusedRoom.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Select door"
            className="flex items-center gap-2"
          >
            {DOOR_ROOMS.map((room, index) => {
              const active = index === focusedIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleFocusDoor(index, true)}
                  aria-label={`Focus ${room.title}`}
                  aria-pressed={active}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    active
                      ? 'w-7 bg-[#181715] sage:bg-[#1E2318]'
                      : 'w-2 bg-[#C8C2B7] sage:bg-[#1E2318]/30 hover:bg-[#8C857B] sage:hover:bg-[#1E2318]/60'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop 4-Door Architectural Spread */}
      <div
        className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 xl:gap-7 items-end justify-items-center pt-4"
        data-testid="doors-desktop-grid"
      >
        {DOOR_ROOMS.map((room, index) => (
          <ArchedDoorCard
            key={room.id}
            room={room}
            isFocused={focusedIndex === index}
            isOpening={openingDoorId === room.id}
            onFocus={() => setFocusedIndex(index)}
            onOpen={() => handleOpenDoor(room.id)}
          />
        ))}
      </div>

      {/* Mobile Native Horizontal Scroll-Snap Carousel */}
      <div className="md:hidden -mx-5 pt-2">
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileTrackScroll}
          data-testid="doors-mobile-stage"
          aria-label="Swipe horizontally to explore all doors"
          className="flex items-end gap-7 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 overscroll-x-contain"
        >
          <div aria-hidden="true" className="shrink-0 w-[calc(50%-140px)] sm:w-[calc(50%-146px)]" />
          {DOOR_ROOMS.map((room, index) => (
            <div
              key={room.id}
              ref={(el) => {
                mobileItemRefs.current[index] = el;
              }}
              className="snap-center shrink-0"
            >
              <ArchedDoorCard
                room={room}
                isFocused={focusedIndex === index}
                isOpening={openingDoorId === room.id}
                onFocus={() => setFocusedIndex(index)}
                onOpen={() => handleOpenDoor(room.id)}
              />
            </div>
          ))}
          <div aria-hidden="true" className="shrink-0 w-[calc(50%-140px)] sm:w-[calc(50%-146px)]" />
        </div>
      </div>

      {/* Classic Warm-Editorial Behind-the-Door Room Overlay */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeRoom && (
              <motion.div
                key="door-room-overlay"
                role="dialog"
                aria-modal="true"
                aria-labelledby="door-room-heading"
                data-testid="door-room-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 z-[60] overflow-y-auto paper-grain text-[#181715] sage:text-[#1C2017]"
              >
                {/* Sticky Room Header with clearance for Pull-Cord */}
                <div className="sticky top-0 z-20 bg-[#EDEAE4]/90 sage:bg-[#D5D3C0]/88 backdrop-blur-md border-b border-[#DCD6CC] sage:border-[#AEB39B]">
                  <div className="w-full max-w-[1120px] mx-auto pl-5 sm:pl-10 pr-16 sm:pr-24 h-16 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveRoomId(null)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4CEC3] sage:border-[#A7AD94] bg-[#FAF8F3] sage:bg-[#F3EFE2] text-xs sm:text-sm font-medium text-[#181715] sage:text-[#1C2017] hover:border-[#181715] sage:hover:border-[#1E2318] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                      <span>Back to the doors</span>
                    </button>

                    <div className="hidden md:flex items-center gap-1 p-1 rounded-full border border-[#D8D2C8] sage:border-[#AEB39B] bg-[#E5E0D7]/75 sage:bg-[#E7E4D4]/75">
                      {DOOR_ROOMS.map((room) => {
                        const isCurrent = room.id === activeRoom.id;
                        return (
                          <button
                            key={room.id}
                            type="button"
                            onClick={() => setActiveRoomId(room.id)}
                            aria-pressed={isCurrent}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isCurrent
                                ? 'bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5]'
                                : 'text-[#57534E] sage:text-[#434938] hover:text-[#181715] sage:hover:text-[#1C2017]'
                            }`}
                          >
                            {room.number} · {room.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Editorial Room Content */}
                <div className="w-full max-w-[1120px] mx-auto px-5 sm:px-10 py-10 sm:py-14 space-y-10 sm:space-y-12">
                  <div className="max-w-[66ch] space-y-3">
                    <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#9E4F26] sage:text-[#465B3C]">
                      Door {activeRoom.number} · {activeRoom.subtitle}
                    </p>
                    <h2
                      id="door-room-heading"
                      className="text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#181715] sage:text-[#1B1F16]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {activeRoom.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#524E48] sage:text-[#3A4031]">
                      {activeRoom.roomDescription}
                    </p>
                  </div>

                  {/* Mobile Quick Door Switcher */}
                  <div className="flex md:hidden items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                    {DOOR_ROOMS.map((room) => {
                      const isCurrent = room.id === activeRoom.id;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => setActiveRoomId(room.id)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border ${
                            isCurrent
                              ? 'bg-[#181715] text-[#FAF8F3] border-[#181715] sage:bg-[#1E2318] sage:text-[#F4F0E5] sage:border-[#1E2318]'
                              : 'bg-[#FAF8F3] text-[#57534E] border-[#D8D2C8] sage:bg-[#F3EFE2] sage:text-[#434938] sage:border-[#B6BA9F]'
                          }`}
                        >
                          {room.number} · {room.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Project Showcase Cards */}
                  <div className="space-y-8">
                    {activeCards.map((card) => {
                      const safeLiveUrl = sanitizeExternalUrl(card.liveUrl);
                      return (
                        <article
                          key={card.id}
                          data-testid={`room-project-${card.id}`}
                          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[28px] border border-[#DDD7CD] sage:border-[#B6BA9F] bg-[#FAF8F3]/95 sage:bg-[#F3EFE2]/92 p-6 sm:p-8 shadow-[0_18px_44px_rgba(24,23,21,0.06)] sage:shadow-[0_18px_44px_rgba(32,38,26,0.1)]"
                        >
                          {/* Visual Preview Stage */}
                          <div className="lg:col-span-6 rounded-[20px] bg-[#EDEAE4]/80 sage:bg-[#E1DEC9]/80 border border-[#E2DCD2] sage:border-[#C2C6B0] p-5 sm:p-6 flex items-center justify-center min-h-[260px]">
                            <div className="w-full">
                              <RoomMockup type={card.mockup} />
                            </div>
                          </div>

                          {/* Editorial Project Details */}
                          <div className="lg:col-span-6 space-y-5">
                            <div className="space-y-1.5">
                              <p className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#9E4F26] sage:text-[#465B3C]">
                                {card.eyebrow}
                              </p>
                              <h3
                                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181715] sage:text-[#1C2017]"
                                style={{ fontFamily: 'var(--font-display)' }}
                              >
                                {card.title}
                              </h3>
                              <p className="text-xs font-mono text-[#6E6A63] sage:text-[#4C5241]">
                                {card.subtitle}
                              </p>
                            </div>

                            <p className="text-sm sm:text-base leading-relaxed text-[#4C4842] sage:text-[#3A4031]">
                              {card.summary}
                            </p>

                            <ul className="space-y-2 text-sm leading-relaxed text-[#524E48] sage:text-[#3D4334] pt-3 border-t border-[#E5E0D7] sage:border-[#CFD2BE]">
                              {card.details.map((line) => (
                                <li key={line} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="font-mono text-[#9E4F26] sage:text-[#465B3C]"
                                  >
                                    —
                                  </span>
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="pt-4 border-t border-[#E5E0D7] sage:border-[#CFD2BE] flex flex-wrap items-center justify-between gap-4">
                              <p className="text-[11px] font-mono text-[#6E6A63] sage:text-[#505644]">
                                {card.tools.join(' · ')}
                              </p>

                              {safeLiveUrl && (
                                <a
                                  href={safeLiveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5] text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                                >
                                  <span>{card.ctaLabel ?? 'Go to live website'}</span>
                                  <ExternalLink size={14} aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Room Footer Actions */}
                  <div className="pt-6 border-t border-[#DCD6CC] sage:border-[#AEB39B] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveRoomId(null)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#57534E] sage:text-[#3A4031] hover:text-[#181715] sage:hover:text-[#1C2017] transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                      <span>Back to all doors</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveRoomId(null);
                        if (navTimerRef.current !== null) {
                          window.clearTimeout(navTimerRef.current);
                        }
                        navTimerRef.current = window.setTimeout(() => {
                          onNavigateContact();
                          navTimerRef.current = null;
                        }, 160);
                      }}
                      className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-[#181715] text-[#FAF8F3] sage:bg-[#1E2318] sage:text-[#F4F0E5] text-sm font-semibold hover:opacity-92 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      <span>Hire me</span>
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-[#FAF8F3] text-[#181715] sage:bg-[#F4F0E5] sage:text-[#1E2318] inline-flex items-center justify-center"
                      >
                        <ArrowRight size={14} />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
