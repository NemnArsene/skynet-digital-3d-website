"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AGENCY_SERVICES } from "./ServicesSection";
import ExpertiseCard, { ExpertiseItem } from "./ExpertiseCard";
import {
  IconArrowRight,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconPhone,
  IconSparkles,
} from "./Icons";

interface ExpertisesSectionProps {
  onRequestQuote: (serviceTitle: string) => void;
}

export interface CardPose {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
}

const DEFAULT_CARD_POSES: CardPose[] = [
  { x: -255, y: -76, rx: 6, ry: -14, rz: -26, scale: 1.0 },
  { x: -165, y: -40, rx: 10, ry: -15, rz: -21, scale: 0.96 },
  { x: -75, y: -6, rx: 13, ry: -16, rz: -16, scale: 0.93 },
  { x: 15, y: 26, rx: 17, ry: -18, rz: -12, scale: 0.9 },
  { x: 105, y: 56, rx: 21, ry: -19, rz: -7, scale: 0.87 },
  { x: 192, y: 84, rx: 24, ry: -20, rz: -2, scale: 0.84 },
  { x: 275, y: 110, rx: 28, ry: -21, rz: 3, scale: 0.81 },
];

declare global {
  interface Window {
    setCardPose?: (cardNumber: number, patch: Partial<CardPose>) => void;
    setAllCardPoses?: (poses: CardPose[]) => void;
    getCardPoses?: () => CardPose[];
    resetCardPoses?: () => void;
  }
}

const BOTTOM_PILLARS = [
  {
    id: "sur-mesure",
    title: "STRATÉGIE SUR-MESURE",
    subtitle: "Business plans, cahiers des charges & cadrage ROI.",
    image: "/services/cahier de charge skynet.jpg",
    targetServiceId: 1,
  },
  {
    id: "ingenierie",
    title: "INGÉNIERIE & IA",
    subtitle: "Sites web Next.js, SaaS, apps mobiles & formations IA.",
    image: "/services/SaaS_skynet.jpg",
    targetServiceId: 5,
  },
  {
    id: "production",
    title: "PRODUCTION 360°",
    subtitle: "Motion design 3D, vidéo corporate & social media.",
    image: "/services/formation-digitales.jpg",
    targetServiceId: 3,
  },
];

export default function ExpertisesSection({
  onRequestQuote,
}: ExpertisesSectionProps) {
  const services = AGENCY_SERVICES as ExpertiseItem[];

  // Expertise actuellement mise en avant dans le slide / la pile
  const [activeIndex, setActiveIndex] = useState<number>(0);
  // Expertise survolée dans la pile (prévisualisation rapide)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  // Expertise ouverte en vue détaillée (clic sur une carte)
  const [detailService, setDetailService] = useState<ExpertiseItem | null>(null);
  // Poses 3D éditables en direct depuis la console du navigateur (F12)
  const [cardPoses, setCardPoses] = useState<CardPose[]>(DEFAULT_CARD_POSES);
  // Chorégraphie d'entrée type slide en 3 temps :
  // 1. Arrivée complète sur la section -> textes, descriptions et slide du bas entrent en douceur
  // 2. La carte mère (principale en bas à droite) apparaît en premier
  // 3. Les 7 cartes sortent une à une de la carte mère sans précipitation
  const [isTextVisible, setIsTextVisible] = useState<boolean>(false);
  const [isMotherCardVisible, setIsMotherCardVisible] = useState<boolean>(false);
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [isAnimationComplete, setIsAnimationComplete] = useState<boolean>(false);
  const [replaySeed, setReplaySeed] = useState<number>(0);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsTextVisible(false);
    setIsMotherCardVisible(false);
    setRevealedCount(0);
    setIsAnimationComplete(false);

    const timers: ReturnType<typeof setTimeout>[] = [];

    // Temps 1 : on laisse la section se poser puis les descriptions & le slide du bas sortent
    timers.push(setTimeout(() => setIsTextVisible(true), 280));

    // Temps 2 : la carte mère (carte principale couchée) sort d'abord avant les autres cartes
    timers.push(setTimeout(() => setIsMotherCardVisible(true), 760));

    // Temps 3 : une fois la carte mère en place, les 7 cartes sortent une par une posément
    const cardsStartDelay = 1480;
    const stepDelay = 270;
    const flightDuration = 950;

    services.forEach((_, idx) => {
      const t = setTimeout(() => {
        setRevealedCount(idx + 1);
      }, cardsStartDelay + idx * stepDelay);
      timers.push(t);
    });

    const endTimer = setTimeout(() => {
      setIsAnimationComplete(true);
    }, cardsStartDelay + (services.length - 1) * stepDelay + flightDuration);
    timers.push(endTimer);

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [replaySeed, services.length]);

  const triggerReplayAnimation = useCallback(() => {
    setReplaySeed((prev) => prev + 1);
  }, []);

  // Synchroniser le carrousel mobile avec le pôle sélectionné (via le slide du bas ou les piliers)
  useEffect(() => {
    const targetEl = mobileCardRefs.current[activeIndex];
    if (targetEl && typeof window !== "undefined" && window.innerWidth < 768) {
      targetEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    window.setCardPose = (cardNumber: number, patch: Partial<CardPose>) => {
      const idx = cardNumber - 1;
      if (idx < 0 || idx >= DEFAULT_CARD_POSES.length) {
        console.warn("Numéro de carte invalide. Utilisez un nombre de 1 à 7.");
        return;
      }
      setCardPoses((prev) =>
        prev.map((pose, i) => (i === idx ? { ...pose, ...patch } : pose))
      );
    };

    window.setAllCardPoses = (poses: CardPose[]) => {
      if (Array.isArray(poses) && poses.length > 0) {
        setCardPoses(poses);
      }
    };

    window.getCardPoses = () => {
      console.log(JSON.stringify(cardPoses, null, 2));
      return cardPoses;
    };

    window.resetCardPoses = () => {
      setCardPoses(DEFAULT_CARD_POSES);
    };

    return () => {
      delete window.setCardPose;
      delete window.setAllCardPoses;
      delete window.getCardPoses;
      delete window.resetCardPoses;
    };
  }, [cardPoses]);

  const activeService = services[activeIndex] || services[0];
  const previewService =
    hoveredIndex !== null ? services[hoveredIndex] : activeService;

  // Carte chic ancrée en bas à droite (Cahier des charges par défaut / pôle suivant)
  // C'est depuis cette carte d'ancrage au bout de la section que partiront les autres cartes lors de la transition finale
  const cornerOriginIndex = (activeIndex + 1) % services.length;
  const cornerOriginService = services[cornerOriginIndex];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
  }, [services.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % services.length);
  }, [services.length]);

  const openServiceDetail = useCallback(
    (index: number) => {
      setActiveIndex(index);
      setDetailService(services[index]);
    },
    [services]
  );

  // Navigation clavier dans la modale de détail
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && detailService) {
        setDetailService(null);
      } else if (e.key === "ArrowLeft") {
        if (detailService) {
          const prevIdx =
            (services.findIndex((s) => s.id === detailService.id) -
              1 +
              services.length) %
            services.length;
          setActiveIndex(prevIdx);
          setDetailService(services[prevIdx]);
        } else {
          handlePrev();
        }
      } else if (e.key === "ArrowRight") {
        if (detailService) {
          const nextIdx =
            (services.findIndex((s) => s.id === detailService.id) + 1) %
            services.length;
          setActiveIndex(nextIdx);
          setDetailService(services[nextIdx]);
        } else {
          handleNext();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailService, services, handlePrev, handleNext]);

  // Ordre de la pile à partir de activeIndex : la carte active est devant, les autres s'étendent en éventail oblique derrière elle
  const stackedOrder = services.map((_, offset) => {
    const idx = (activeIndex + offset) % services.length;
    return { service: services[idx], originalIndex: idx, offset };
  });

  return (
    <div className="relative w-full h-full flex-1 min-h-0 bg-gradient-to-br from-[#f8f9fc] via-white to-[#eef1f8] text-[#0f172a] overflow-y-auto overflow-x-hidden lg:overflow-hidden flex flex-col justify-start lg:justify-between gap-3.5 lg:gap-0 px-3.5 sm:px-8 lg:px-12 xl:px-14 pt-3 pb-24 md:pt-4 md:pb-8 lg:pt-0 lg:pb-5 select-none isolate">
      {/* ============================================================ */}
      {/* ARRIÈRE-PLAN STUDIO CLAIR & FILIGRANE LATÉRAL                */}
      {/* ============================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[620px] h-[380px] rounded-full bg-gradient-to-tr from-[#b13257]/12 via-[#78377e]/10 to-[#3341ab]/12 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 right-0 w-[520px] h-[380px] rounded-full bg-gradient-to-tl from-[#3341ab]/14 via-[#78377e]/12 to-[#b13257]/10 blur-3xl -z-10"
      />

      {/* Grand filigrane vertical discret sur le bord droit façon modèle */}
      <div
        aria-hidden="true"
        className="hidden xl:flex pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 items-center justify-center -z-10 opacity-[0.04]"
      >
        <span
          className="font-heading font-black text-[130px] tracking-[0.2em] text-[#0f172a] uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          SKYNET
        </span>
      </div>

      {/* ============================================================ */}
      {/* 1. MICRO EN-TÊTE INTERNE FLOTTANT (NE POUSSE PAS LA CARTE 1) */}
      {/* ============================================================ */}
      <div
        className={`relative md:absolute md:top-4 md:left-8 lg:left-12 xl:left-14 md:right-8 lg:right-12 xl:right-14 z-10 w-full md:w-auto flex items-center justify-between gap-2 sm:gap-3 mb-2 md:mb-0 shrink-0 pointer-events-none transition-all duration-700 ease-out ${isTextVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
      >
        {/* <div className="flex items-center gap-2 sm:gap-2.5 pointer-events-auto">
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-[#b13257] to-[#78377e] shadow-[0_0_10px_rgba(177,50,87,0.45)]" />
          <span className="font-heading text-xs sm:text-sm font-extrabold tracking-tight text-[#0f172a]">
            skynet<span className="text-[#b13257]">.</span>expertises
          </span>
        </div> */}

        <div className="flex items-center gap-1.5 sm:gap-2.5 pointer-events-auto">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/95 border border-slate-200/90 text-[11px] font-mono font-semibold text-[#475569] shadow-xs">
            <span>Cliquez sur une carte pour explorer le pôle</span>
          </span>
          <span className="text-[11px] sm:text-xs font-mono font-bold text-[#0f172a] px-3 py-1 rounded-full bg-white border border-slate-200/90 shadow-xs">
            {activeService.num} / 0{services.length}
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. ZONE SUPÉRIEURE PLEIN ÉCRAN : ÉMERGENCE SÉQUENTIELLE       */}
      {/*    DEPUIS LA CARTE MÈRE (1ère -> 2ème -> ... -> 7ème)        */}
      {/* ============================================================ */}
      <div className="relative z-20 w-full shrink-0 md:shrink md:flex-1 min-h-0 md:min-h-[365px] lg:min-h-[400px] xl:min-h-[450px] overflow-visible flex flex-col justify-center">
        {/* --- Vue Desktop & Tablette : Pile 3D sans entremêlement --- */}
        <div className="hidden md:flex relative w-full h-full items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center md:scale-[0.72] lg:scale-[0.88] xl:scale-100 transition-transform">
            {stackedOrder.map(({ service, originalIndex, offset }) => {
              const isFront = offset === 0;
              const isCardHovered = hoveredIndex === originalIndex;
              const isRevealed = offset < revealedCount;

              const pose =
                cardPoses[offset] || DEFAULT_CARD_POSES[DEFAULT_CARD_POSES.length - 1];

              // Point de départ : posée dans la carte mère en bas à droite
              const translateX = isRevealed ? pose.x : 420;
              const translateY = isRevealed
                ? pose.y + (isCardHovered ? -22 : 0)
                : 260;
              const scale = isRevealed
                ? pose.scale * (isCardHovered ? 1.04 : 1)
                : 0.84;
              const rx = isRevealed ? pose.rx : 52;
              const ry = isRevealed ? pose.ry : -6;
              const rz = isRevealed ? pose.rz : -30;

              const zIndex = isCardHovered ? 60 : 40 - offset;
              const opacity = isRevealed
                ? Math.max(0.88, 1 - offset * 0.018)
                : 0;

              return (
                <div
                  key={service.id}
                  data-card-slot={offset + 1}
                  className={`absolute ${isRevealed ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  style={{
                    transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
                    perspective: "1200px",
                    zIndex,
                    opacity,
                    transitionProperty: "transform, opacity",
                    transitionDuration: isAnimationComplete
                      ? "300ms, 300ms"
                      : "950ms, 420ms",
                    transitionTimingFunction: isAnimationComplete
                      ? "ease-out, ease-out"
                      : "cubic-bezier(0.22, 1, 0.36, 1), ease-out",
                  }}
                >
                  <div
                    className="relative"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
                      transitionProperty: "transform",
                      transitionDuration: isAnimationComplete ? "300ms" : "950ms",
                      transitionTimingFunction: isAnimationComplete
                        ? "ease-out"
                        : "cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {/* Épaisseur physique 3D uniforme sur les 4 bords */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[24px] lg:rounded-[28px] bg-gradient-to-br from-slate-300 via-white to-slate-400 border border-slate-300/90 shadow-[0_20px_40px_rgba(15,23,42,0.18)] pointer-events-none"
                      style={{
                        transform: "translateZ(-8px)",
                      }}
                    />

                    <ExpertiseCard
                      service={service}
                      isActive={isFront}
                      isHovered={isCardHovered}
                      onClick={() => openServiceDetail(originalIndex)}
                      onMouseEnter={() => setHoveredIndex(originalIndex)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="w-[345px] lg:w-[390px] xl:w-[425px] 2xl:w-[455px] aspect-[16/10]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- Vue Mobile : Carrousel horizontal tactile avec carte entière bien visible --- */}
        <div className="flex md:hidden items-center gap-3.5 overflow-x-auto py-4 px-2 snap-x snap-mandatory scrollbar-none scroll-smooth shrink-0">
          {services.map((service, idx) => {
            const isMobileRevealed = idx < revealedCount;
            return (
              <div
                key={service.id}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                className={`snap-center shrink-0 transition-all duration-700 ease-out ${isMobileRevealed
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-8 scale-95"
                  }`}
              >
                <ExpertiseCard
                  service={service}
                  isActive={idx === activeIndex}
                  onClick={() => openServiceDetail(idx)}
                  className="w-[280px] h-[205px] sm:w-[325px] sm:h-[225px]"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. ZONE MILIEU : GRAND TITRE À GAUCHE + CARTE MÈRE À DROITE   */}
      {/*    - Descriptions sortent en premier façon slide             */}
      {/*    - Carte mère sort avant les 7 autres cartes               */}
      {/* ============================================================ */}
      <div className="relative z-20 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 shrink-0 mb-2 sm:mb-3">
        <div className="max-w-2xl xl:max-w-3xl">
          {/* Eyebrow discret */}
          <div
            className={`flex items-center gap-2.5 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#64748b] mb-2 transition-all duration-700 ease-out ${isTextVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5"
              }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#b13257]" />
            <span>
              7 PÔLES D&apos;EXPERTISE DIGITALE &amp; STRATÉGIQUE ·{" "}
              {previewService.num}
            </span>
          </div>

          {/* Grand titre éditorial avec pilule visuelle intégrée dans le texte */}
          <h2
            className={`font-heading text-2xl sm:text-3xl lg:text-[40px] xl:text-[46px] font-medium text-[#0f172a] tracking-tight leading-[1.1] transition-all duration-700 delay-100 ease-out ${isTextVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
              }`}
          >
            Passez à{" "}
            <span className="relative inline-flex items-center align-middle mx-1 w-24 sm:w-32 h-7 sm:h-9 rounded-full overflow-hidden border border-slate-200 shadow-sm">
              {previewService.mediaType === "video" ? (
                <video
                  key={previewService.mediaSrc}
                  src={previewService.mediaSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <Image
                  key={previewService.mediaSrc}
                  src={previewService.mediaSrc}
                  alt={previewService.title}
                  fill
                  unoptimized
                  sizes="140px"
                  className="object-cover"
                />
              )}
            </span>
            <br className="hidden sm:block" />
            <span className="font-black text-[#0f172a]">
              l&apos;ingénierie{" "}
              <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#b13257] via-[#78377e] to-[#3341ab] bg-clip-text text-transparent">
                nouvelle génération
                {/* <IconSparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#b13257] inline shrink-0" /> */}
              </span>
              .
            </span>
          </h2>

          {/* Description dynamique + CTA compacts sous le titre */}
          <div
            className={`mt-2.5 flex flex-col gap-2.5 transition-all duration-700 delay-200 ease-out ${isTextVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
              }`}
          >
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-[#0f172a]">
                  {previewService.num}. {previewService.title}
                </span>
                <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#b13257]/10 text-[#b13257] font-bold">
                  {previewService.tag}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2 max-w-2xl">
                {previewService.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openServiceDetail(activeIndex)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs sm:text-sm font-semibold shadow-md transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <span>Détails du pôle {activeService.num}</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onRequestQuote(activeService.title)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#b13257] to-[#78377e] text-white text-xs sm:text-sm font-semibold shadow-md transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <span>Demander un devis</span>
              </button>
            </div>
          </div>
        </div>

        {/* CARTE MÈRE 3D COUCHÉE SUR LE DOS (SORT EN PREMIER AVANT LA PILE) */}
        <div
          className={`hidden lg:flex items-center justify-end relative shrink-0 lg:w-[400px] xl:w-[475px] 2xl:w-[525px] lg:-mr-10 xl:-mr-12 pointer-events-auto transition-all duration-700 ease-out ${isMotherCardVisible
            ? "opacity-100 translate-x-0 translate-y-0 scale-100"
            : "opacity-0 translate-x-16 translate-y-10 scale-90"
            }`}
          style={{ perspective: "1150px" }}
        >
          {/* Halo lumineux doux sous la carte couchée (pulse pendant le lancement des cartes) */}
          <div
            aria-hidden="true"
            className={`absolute right-2 top-1/2 -translate-y-1/2 w-[380px] xl:w-[450px] h-[190px] rounded-full bg-gradient-to-tr from-[#b13257]/30 via-[#78377e]/25 to-[#3341ab]/30 blur-2xl pointer-events-none transition-all duration-500 ${!isAnimationComplete ? "scale-110 opacity-100" : "scale-100 opacity-80"
              }`}
          />

          {/* Ombre portée au sol sous la carte couchée */}
          <div
            aria-hidden="true"
            className="absolute right-4 bottom-0 w-[360px] xl:w-[430px] h-[180px] rounded-[32px] bg-slate-900/25 blur-xl pointer-events-none"
            style={{
              transform: "rotateX(62deg) rotateZ(-30deg)",
            }}
          />

          {/* Conteneur 3D : carte couchée sur le dos (rotateX positif + rotateZ oblique) */}
          <div
            className={`relative group/card3d transition-transform duration-500 ease-out hover:-translate-y-2 ${!isAnimationComplete && revealedCount > 0 ? "scale-[1.03]" : "scale-100"
              }`}
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(52deg) rotateY(-6deg) rotateZ(-30deg)",
            }}
          >
            {/* Épaisseur physique 3D (tranche argent/blanche visible sous la carte couchée) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[26px] lg:rounded-[30px] bg-gradient-to-br from-slate-300 via-white to-slate-400 border border-slate-300 shadow-lg pointer-events-none"
              style={{
                transform: "translate3d(-4px, 14px, -12px)",
              }}
            />

            <ExpertiseCard
              service={cornerOriginService}
              isActive
              badgeText="Origine"
              onClick={() => openServiceDetail(cornerOriginIndex)}
              className="w-[410px] xl:w-[485px] 2xl:w-[540px] aspect-[16/10] ring-2 ring-white shadow-[0_32px_80px_-12px_rgba(120,55,126,0.42)]"
            />
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. ZONE BASSE PLEINE LARGEUR : PILIERS + SLIDE INTERACTIF    */}
      {/* ============================================================ */}
      <div
        className={`relative z-20 w-full pt-3 border-t border-slate-200/80 flex flex-col xl:flex-row xl:items-center justify-between gap-3 shrink-0 lg:pr-10 xl:pr-16 transition-all duration-700 delay-300 ease-out ${isTextVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6"
          }`}
      >
        {/* 3 Piliers avec vignettes carrées */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 flex-1">
          {BOTTOM_PILLARS.map((pillar) => {
            const targetIdx = services.findIndex(
              (s) => s.id === pillar.targetServiceId
            );
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  if (targetIdx >= 0) setActiveIndex(targetIdx);
                }}
                className="group flex items-center gap-3 text-left p-2 rounded-2xl hover:bg-white/95 border border-slate-200/50 sm:border-transparent hover:border-slate-200/90 bg-white/60 sm:bg-transparent transition-all cursor-pointer"
              >
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden bg-slate-200 shrink-0 border border-slate-200/80 shadow-xs">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    unoptimized
                    sizes="48px"
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#0f172a] group-hover:text-[#b13257] transition-colors truncate">
                    {pillar.title}
                  </div>
                  <div className="text-[11px] text-[#64748b] leading-snug line-clamp-2">
                    {pillar.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Slide de navigation rapide des 7 expertises en bas */}
        <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 bg-white/95 border border-slate-200/90 rounded-full px-2 sm:px-2.5 py-1.5 shadow-sm shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Expertise précédente"
            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-[#0f172a] hover:text-white flex items-center justify-center text-[#0f172a] transition-colors cursor-pointer shrink-0"
          >
            <IconChevronLeft className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-0.5 sm:gap-1 px-0.5 sm:px-1 overflow-x-auto scrollbar-none">
            {services.map((s, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Pôle ${s.num} : ${s.title}`}
                  title={`${s.num} · ${s.title}`}
                  className={`h-6 rounded-full font-mono text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center shrink-0 ${isCurrent
                    ? "px-2.5 bg-gradient-to-r from-[#b13257] to-[#78377e] text-white shadow-xs"
                    : "w-6 text-[#64748b] hover:bg-slate-100 hover:text-[#0f172a]"
                    }`}
                >
                  {s.num}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Expertise suivante"
            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-[#0f172a] hover:text-white flex items-center justify-center text-[#0f172a] transition-colors cursor-pointer shrink-0"
          >
            <IconChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 5. MODALE DÉTAIL DE L'EXPERTISE (CLIC SUR UNE CARTE)         */}
      {/* ============================================================ */}
      {detailService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Détail de l'expertise ${detailService.title}`}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setDetailService(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white text-[#0f172a] rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header modale */}
            <div className="flex items-center justify-between px-4 sm:px-7 py-4 bg-slate-50 border-b border-slate-200/80 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#b13257] via-[#78377e] to-[#3341ab] text-white shrink-0">
                  PÔLE {detailService.num} / 0{services.length}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#b13257] font-bold truncate">
                  {detailService.tag}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = services.findIndex(
                      (s) => s.id === detailService.id
                    );
                    const prevIdx =
                      (idx - 1 + services.length) % services.length;
                    setActiveIndex(prevIdx);
                    setDetailService(services[prevIdx]);
                  }}
                  aria-label="Expertise précédente"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#0f172a] hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <IconChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = services.findIndex(
                      (s) => s.id === detailService.id
                    );
                    const nextIdx = (idx + 1) % services.length;
                    setActiveIndex(nextIdx);
                    setDetailService(services[nextIdx]);
                  }}
                  aria-label="Expertise suivante"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#0f172a] hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <IconChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDetailService(null)}
                  aria-label="Fermer le détail"
                  className="w-8 h-8 rounded-full bg-white hover:bg-rose-500 hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer ml-1.5"
                >
                  <IconClose className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Corps modale scrollable */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Média à gauche / haut */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-md">
                  {detailService.mediaType === "video" ? (
                    <video
                      key={detailService.mediaSrc}
                      src={detailService.mediaSrc}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      key={detailService.mediaSrc}
                      src={detailService.mediaSrc}
                      alt={detailService.title}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover"
                    />
                  )}
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Équipe disponible · Démarrage sous 24h à 48h</span>
                </div>
              </div>

              {/* Infos & livrables à droite */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div>
                  <span className="text-xs font-mono text-[#64748b] uppercase tracking-wider font-semibold">
                    {detailService.subtitle}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-black text-[#0f172a] leading-tight mt-1">
                    {detailService.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {detailService.description}
                </p>

                <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#64748b] font-bold">
                    Livrables &amp; Méthodologie Skynet :
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {detailService.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-[#1e293b] font-medium"
                      >
                        <div className="w-5 h-5 rounded-lg bg-[#b13257]/15 text-[#b13257] flex items-center justify-center shrink-0 mt-0.5">
                          <IconCheck className="w-3.5 h-3.5 text-[#b13257]" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const title = detailService.title;
                      setDetailService(null);
                      onRequestQuote(title);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#b13257] to-[#78377e] text-white text-xs sm:text-sm font-semibold shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Demander un devis pour ce pôle</span>
                    <IconArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="tel:620121674"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm font-semibold text-[#0f172a] transition-colors"
                  >
                    <IconPhone className="w-4 h-4 text-[#b13257]" />
                    <span>620 12 16 74</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
