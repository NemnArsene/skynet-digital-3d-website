"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { IconPhone } from "./Icons";

// ========================================================
// Lazy Loading des sections du site à l'intérieur du conteneur plein format
// ========================================================
const LazyExpertises = dynamic(() => import("./ExpertisesSection"), {
  loading: () => (
    <div className="w-full flex-1 flex items-center justify-center text-slate-400 font-mono text-xs">
      Chargement des Expertises...
    </div>
  ),
  ssr: false,
});

const LazyPortfolio = dynamic(() => import("./PortfolioSection"), {
  loading: () => (
    <div className="w-full py-20 flex items-center justify-center text-slate-400 font-mono text-xs">
      Chargement du Portfolio...
    </div>
  ),
  ssr: false,
});

const LazyTraining = dynamic(() => import("./TrainingSection"), {
  loading: () => (
    <div className="w-full py-20 flex items-center justify-center text-slate-400 font-mono text-xs">
      Chargement des Formations IA...
    </div>
  ),
  ssr: false,
});

const LazyAbout = dynamic(() => import("./AboutSection"), {
  loading: () => (
    <div className="w-full py-20 flex items-center justify-center text-slate-400 font-mono text-xs">
      Chargement de L'Agence...
    </div>
  ),
  ssr: false,
});

const LazyContact = dynamic(() => import("./ContactSection"), {
  loading: () => (
    <div className="w-full py-20 flex items-center justify-center text-slate-400 font-mono text-xs">
      Chargement du formulaire de contact...
    </div>
  ),
  ssr: false,
});

interface ExpertisesHeroSlideProps {
  progress: number;
  isOpen?: boolean;
  onRequestQuote: (serviceTitle: string) => void;
  onBackToHero?: () => void;
  activeNavTab?: string;
  onSelectNavTab?: (tabId: string) => void;
}

export default function ExpertisesHeroSlide({
  progress,
  isOpen = false,
  onRequestQuote,
  onBackToHero,
  activeNavTab = "expertises",
}: ExpertisesHeroSlideProps) {
  const [activeSiteSection, setActiveSiteSection] = useState<string>("services");

  // Synchronisation dynamique : le menu horizontal du haut et le dock pilotent directement la vue affichée
  useEffect(() => {
    if (activeNavTab) {
      const normalized = activeNavTab === "expertises" ? "services" : activeNavTab;
      setActiveSiteSection(normalized);
    }
  }, [activeNavTab]);

  // Visibilité basée sur le scroll après la fin du Frame 2 (progress >= 0.64) ou ouverture forcée
  const isVisible = isOpen || progress >= 0.64;

  // Transition d'opacité et d'animation de glissement
  const opacity = isOpen
    ? 1
    : Math.max(0, Math.min(1, (progress - 0.64) / 0.1));

  if (!isVisible || opacity <= 0) return null;

  const isFullBleedSection =
    activeSiteSection === "realisations" || activeSiteSection === "services";

  return (
    <div
      className={`fixed lg:absolute left-2 sm:left-4 lg:left-28 xl:left-36 right-2 sm:right-4 lg:right-6 xl:right-8 top-[68px] sm:top-[74px] lg:top-[76px] bottom-2 sm:bottom-3 z-40 rounded-[22px] sm:rounded-[32px] lg:rounded-[36px] bg-white text-[#0f172a] border border-slate-200/90 shadow-[0_25px_80px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col transition-all duration-500 ease-out will-change-transform ${
        isVisible ? "pointer-events-auto" : "pointer-events-none"
      }`}
      style={{
        opacity,
        transform: `translate3d(0, ${(1 - opacity) * 40}px, 0)`,
      }}
    >
      {/* ======================================================== */}
      {/* 1. EN-TÊTE SUPÉRIEURE ÉPURÉE (Sans menu redondant)         */}
      {/* ======================================================== */}
      <div className="shrink-0 flex items-center justify-between px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 bg-slate-50/90 border-b border-slate-200/80 z-20">
        <div className="flex items-center gap-2 sm:gap-3">
          {onBackToHero && (
            <button
              type="button"
              onClick={onBackToHero}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#0f172a] hover:text-white border border-slate-200 text-xs font-semibold text-[#0f172a] transition-all cursor-pointer shadow-xs active:scale-95"
              title="Revenir à l'animation 3D du Hero"
            >
              <span>←</span>
              <span className="hidden sm:inline">Showroom 3D</span>
            </button>
          )}

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#b13257]/10 via-[#78377e]/10 to-[#3341ab]/10 border border-[#b13257]/20 text-[#b13257] text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b13257] shadow-[0_0_8px_#b13257]" />
            <span className="truncate max-w-[170px] sm:max-w-none">
              PÔLES D&apos;EXCELLENCE DIGITALE &amp; STRATÉGIE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-xs">
          <a
            href="tel:620121674"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-full bg-white sm:bg-transparent border sm:border-0 border-slate-200 text-[#475569] hover:text-[#b13257] font-medium transition-colors shadow-xs sm:shadow-none"
          >
            <IconPhone className="w-3.5 h-3.5 text-[#b13257]" />
            <span className="font-mono text-[11px] sm:text-xs">620 12 16 74</span>
          </a>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. CONTENU DU SLIDE RECTANGULAIRE & ÉTENDU SUR TOUTE LA PAGE */}
      {/* ======================================================== */}
      <div
        className={`flex-1 ${
          isFullBleedSection
            ? "p-0 flex flex-col h-full overflow-hidden"
            : "overflow-y-auto overflow-x-hidden scroll-smooth p-3 sm:p-6 lg:p-8"
        } selection:bg-[#b13257]/20 selection:text-[#0f172a]`}
      >
        {/* ======================================================== */}
        {/* VUE 1 : SECTION EXPERTISES (Nouvelle Refonte Cartes)     */}
        {/* ======================================================== */}
        {activeSiteSection === "services" && (
          <div className="w-full h-full flex-1 flex flex-col min-h-0">
            <LazyExpertises onRequestQuote={onRequestQuote} />
          </div>
        )}

        {/* ======================================================== */}
        {/* VUE 2 : PORTFOLIO & RÉALISATIONS 3D                      */}
        {/* ======================================================== */}
        {activeSiteSection === "realisations" && (
          <div className="w-full h-full flex-1 flex flex-col min-h-0">
            <LazyPortfolio />
          </div>
        )}

        {/* ======================================================== */}
        {/* VUE 3 : FORMATIONS EN IA                                 */}
        {/* ======================================================== */}
        {activeSiteSection === "formations" && (
          <div className="w-full max-w-[1560px] mx-auto px-2 sm:px-4">
            <LazyTraining />
          </div>
        )}

        {/* ======================================================== */}
        {/* VUE 4 : L'AGENCE & MÉTHODOLOGIE                          */}
        {/* ======================================================== */}
        {activeSiteSection === "agence" && (
          <div className="w-full max-w-[1560px] mx-auto px-2 sm:px-4">
            <LazyAbout />
          </div>
        )}

        {/* ======================================================== */}
        {/* VUE 5 : CONTACT & CADRAGE EXPRESS                        */}
        {/* ======================================================== */}
        {activeSiteSection === "contact" && (
          <div className="w-full max-w-[1560px] mx-auto px-2 sm:px-4">
            <LazyContact />
          </div>
        )}
      </div>
    </div>
  );
}
