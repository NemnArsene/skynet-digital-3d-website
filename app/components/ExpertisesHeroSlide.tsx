"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  IconChart,
  IconFileText,
  IconVideo,
  IconGlobe,
  IconSmartphone,
  IconBot,
  IconShare,
  IconArrowRight,
  IconCheck,
  IconPhone,
  IconSparkles,
  IconLayers,
  IconBuilding,
  IconMessage,
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconEye,
  IconMaximize,
  IconPlay,
} from "./Icons";
import { AGENCY_SERVICES } from "./ServicesSection";

// ========================================================
// Lazy Loading des sections du site à l'intérieur du conteneur plein format
// ========================================================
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

const LazyFooter = dynamic(() => import("./Footer"), {
  loading: () => null,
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
  onSelectNavTab,
}: ExpertisesHeroSlideProps) {
  const [activeServiceId, setActiveServiceId] = useState<number>(1);
  const [activeSiteSection, setActiveSiteSection] = useState<string>("services");
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Synchronisation dynamique : le menu horizontal du haut et le dock pilotent directement la vue affichée
  useEffect(() => {
    if (activeNavTab) {
      const normalized = activeNavTab === "expertises" ? "services" : activeNavTab;
      setActiveSiteSection(normalized);
    }
  }, [activeNavTab]);

  // Fonctions de changement d'expertise : Précédent / Suivant
  const handlePrevService = useCallback(() => {
    const currentIndex = AGENCY_SERVICES.findIndex((s) => s.id === activeServiceId);
    const prevIndex = (currentIndex - 1 + AGENCY_SERVICES.length) % AGENCY_SERVICES.length;
    setActiveServiceId(AGENCY_SERVICES[prevIndex].id);
  }, [activeServiceId]);

  const handleNextService = useCallback(() => {
    const currentIndex = AGENCY_SERVICES.findIndex((s) => s.id === activeServiceId);
    const nextIndex = (currentIndex + 1) % AGENCY_SERVICES.length;
    setActiveServiceId(AGENCY_SERVICES[nextIndex].id);
  }, [activeServiceId]);

  // Visibilité basée sur le scroll après la fin du Frame 2 (progress >= 0.64) ou ouverture forcée
  const isVisible = isOpen || progress >= 0.64;

  // Support du clavier (Flèches gauche / droite et Échap)
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrevService();
      } else if (e.key === "ArrowRight") {
        handleNextService();
      } else if (e.key === "Escape" && isPreviewOpen) {
        setIsPreviewOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, isPreviewOpen, handlePrevService, handleNextService]);

  // Gestes tactiles Swipe pour Mobile et Tablette
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    if (Math.abs(diffX) > 45) {
      if (diffX > 0) {
        handleNextService(); // Swipe vers la gauche -> suivant
      } else {
        handlePrevService(); // Swipe vers la droite -> précédent
      }
    }
    setTouchStartX(null);
  };

  // Transition d'opacité et d'animation de glissement
  const opacity = isOpen
    ? 1
    : Math.max(0, Math.min(1, (progress - 0.64) / 0.1));

  const activeService =
    AGENCY_SERVICES.find((s) => s.id === activeServiceId) || AGENCY_SERVICES[0];

  if (!isVisible || opacity <= 0) return null;

  return (
    <div
      className={`fixed lg:absolute left-2 sm:left-4 lg:left-28 xl:left-36 right-2 sm:right-4 lg:right-6 xl:right-8 top-[68px] sm:top-[74px] lg:top-[76px] bottom-2 sm:bottom-3 z-40 rounded-[22px] sm:rounded-[32px] lg:rounded-[36px] bg-white text-[#0f172a] border border-slate-200/90 shadow-[0_25px_80px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col transition-all duration-500 ease-out will-change-transform ${isVisible ? "pointer-events-auto" : "pointer-events-none"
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
      <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth selection:bg-[#b13257]/20 selection:text-[#0f172a] p-3 sm:p-6 lg:p-8">

        {/* ======================================================== */}
        {/* VUE 1 : SECTION EXPERTISES (Charte Skynet & Grand Rectangle) */}
        {/* ======================================================== */}
        {activeSiteSection === "services" && (
          <div className="w-full max-w-[1560px] mx-auto flex flex-col items-center">

            {/* EN-TÊTE OFFICIELLE : CHARTE SKYNET DIGITAL */}
            <div className="flex flex-col items-center text-center mb-6 sm:mb-8 lg:mb-10 px-2">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#b13257]/10 border border-[#b13257]/20 text-[#b13257] text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest mb-2.5 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#b13257] shadow-[0_0_8px_#b13257]" />
                <span>7 PÔLES D&apos;INGÉNIERIE, BUSINESS &amp; PRODUCTION</span>
              </div>

              {/* Titre aux couleurs officielles de la charte Skynet */}
              <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-black text-[#0f172a] tracking-tight leading-[1.08]">
                NOS{" "}
                <span className="bg-gradient-to-r from-[#b13257] via-[#78377e] to-[#3341ab] bg-clip-text text-transparent drop-shadow-xs">
                  EXPERTISES
                </span>
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-[#475569] max-w-3xl mt-2.5 sm:mt-3 font-normal leading-relaxed">
                De la stratégie d&apos;entreprise (business plans, cahiers des charges, propositions techniques et financières) au déploiement technologique et audiovisuel complet.
              </p>
            </div>

            {/* ======================================================== */}
            {/* SPOTLIGHT RECTANGULAIRE AVEC PRÉCÉDENT / SUIVANT & MÉDIA */}
            {/* ======================================================== */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="w-full rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-50/90 via-white to-slate-50/90 border border-slate-200/90 p-4 sm:p-7 lg:p-9 shadow-sm mb-8 sm:mb-10 transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">

                {/* Colonne Gauche : Détails, Titre & Livrables */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-5 sm:gap-6">
                  <div className="flex flex-col gap-3.5 sm:gap-4">

                    {/* BARRE DE CONTRÔLE : BADGE PÔLE + BOUTONS PRÉCÉDENT / SUIVANT */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2 border-b border-slate-200/70">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#b13257] via-[#78377e] to-[#3341ab] text-white shadow-xs">
                          PÔLE {activeService.num} / 07
                        </span>
                        <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#b13257] font-bold">
                          {activeService.tag}
                        </span>
                      </div>

                      {/* Commandes Directes Précédent / Suivant (Accessibles sur mobile et desktop) */}
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <button
                          type="button"
                          onClick={handlePrevService}
                          aria-label="Pôle précédent"
                          className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-white hover:bg-[#0f172a] hover:text-white border border-slate-200 text-[#0f172a] text-xs font-semibold transition-all active:scale-90 cursor-pointer shadow-xs"
                          title="Expertise précédente (Flèche gauche)"
                        >
                          <IconChevronLeft className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Précédent</span>
                        </button>

                        {/* Puces de pagination interactives (1 à 7) */}
                        <div className="flex items-center gap-1 px-1">
                          {AGENCY_SERVICES.map((s) => {
                            const isCurrent = activeServiceId === s.id;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => setActiveServiceId(s.id)}
                                aria-label={`Aller au pôle ${s.num}`}
                                className={`transition-all duration-300 rounded-full cursor-pointer ${isCurrent
                                    ? "w-5 sm:w-6 h-2 bg-gradient-to-r from-[#b13257] to-[#78377e] shadow-xs"
                                    : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
                                  }`}
                                title={`Pôle ${s.num} : ${s.title}`}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={handleNextService}
                          aria-label="Pôle suivant"
                          className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-white hover:bg-[#0f172a] hover:text-white border border-slate-200 text-[#0f172a] text-xs font-semibold transition-all active:scale-90 cursor-pointer shadow-xs"
                          title="Expertise suivante (Flèche droite)"
                        >
                          <span className="hidden sm:inline">Suivant</span>
                          <IconChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-heading text-xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] leading-tight">
                      {activeService.title}
                    </h3>

                    <p className="text-xs sm:text-sm md:text-base text-[#475569] leading-relaxed max-w-2xl">
                      {activeService.description}
                    </p>
                  </div>

                  {/* Livrables & Méthodologie Skynet */}
                  <div className="flex flex-col gap-2.5 sm:gap-3 pt-3 sm:pt-4 border-t border-slate-200">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#64748b] font-bold">
                      Livrables &amp; Méthodologie Skynet :
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                      {activeService.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 sm:gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-white border border-slate-200/80 text-xs sm:text-sm text-[#1e293b] font-medium shadow-xs"
                        >
                          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg bg-[#b13257]/15 text-[#b13257] flex items-center justify-center shrink-0 mt-0.5">
                            <IconCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#b13257]" />
                          </div>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Rapides avec boutons officiels */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2 sm:pt-3">
                    <button
                      type="button"
                      onClick={() => onRequestQuote(activeService.title)}
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#b13257] to-[#78377e] text-white text-xs sm:text-sm font-semibold shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                    >
                      <span>Demander un devis pour ce pôle</span>
                      <IconArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="tel:620121674"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-3.5 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-xs sm:text-sm font-semibold text-[#0f172a] transition-colors shadow-xs"
                    >
                      <IconPhone className="w-4 h-4 text-[#b13257]" />
                      <span>Appel direct : 620 12 16 74</span>
                    </a>
                  </div>
                </div>

                {/* Colonne Droite : Média Visuel (Vidéo Motion Design ou Image) & Équipe Disponible */}
                <div className="lg:col-span-5 flex flex-col justify-between p-3.5 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-sm gap-3.5 sm:gap-4">

                  {/* En-tête de la carte visuelle */}
                  <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#b13257] via-[#78377e] to-[#3341ab] flex items-center justify-center text-white shadow-md shrink-0">
                        {React.createElement(activeService.icon, { className: "w-5 h-5 text-white" })}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-heading text-xs sm:text-sm lg:text-base font-bold text-[#0f172a] leading-tight">
                          {activeService.subtitle}
                        </span>
                        <span className="text-[9px] sm:text-[10px] text-[#64748b] font-mono uppercase tracking-wider">
                          Standard Qualité Skynet
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-[#475569]">
                      {activeService.num}/07
                    </span>
                  </div>

                  {/* ZONE VISUELLE : PRÉVISUALISATION INTERACTIVE (VIDÉO OU IMAGE) */}
                  <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 border border-slate-200/90 shadow-md group select-none">

                    {/* Flèches de navigation directes superposées sur le média */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevService();
                      }}
                      aria-label="Pôle précédent"
                      className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
                      title="Précédent"
                    >
                      <IconChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextService();
                      }}
                      aria-label="Pôle suivant"
                      className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
                      title="Suivant"
                    >
                      <IconChevronRight className="w-4 h-4" />
                    </button>

                    {/* Média Actif (Vidéo Motion Design ou Image Réalisation) */}
                    {activeService.mediaType === "video" && activeService.mediaSrc ? (
                      <div
                        onClick={() => setIsPreviewOpen(true)}
                        className="relative w-full h-full cursor-pointer"
                        title="Cliquer pour prévisualiser en plein écran HD"
                      >
                        <video
                          key={activeService.mediaSrc}
                          src={activeService.mediaSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                        <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                          <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-ping" />
                          <span>
                            {activeService.id === 7
                              ? "Vidéo Community Management"
                              : activeService.id === 3
                              ? "Motion Design 3D"
                              : "Vidéo Réalisation"}
                          </span>
                        </div>

                        {/* Bouton Prévisualiser Plein Écran */}
                        <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/25 hover:bg-white/40 backdrop-blur-md border border-white/30 text-white text-[10px] font-mono font-semibold flex items-center gap-1.5 transition-colors shadow-sm">
                          <IconMaximize className="w-3 h-3" />
                          <span>Aperçu HD</span>
                        </div>
                      </div>
                    ) : activeService.mediaSrc ? (
                      <div
                        onClick={() => setIsPreviewOpen(true)}
                        className="relative w-full h-full overflow-hidden cursor-pointer"
                        title="Cliquer pour agrandir le visuel"
                      >
                        <Image
                          key={activeService.mediaSrc}
                          src={activeService.mediaSrc}
                          alt={activeService.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 450px"
                          className="object-cover transition-all duration-700 ease-out group-hover:scale-105 animate-soft-bounce"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                        <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#0f172a]/70 backdrop-blur-md border border-white/20 text-white text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                          <span>Aperçu Réalisation</span>
                        </div>

                        {/* Bouton Agrandir Image */}
                        <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/30 text-white text-[10px] font-mono font-semibold flex items-center gap-1.5 transition-colors shadow-sm">
                          <IconEye className="w-3 h-3" />
                          <span>Agrandir</span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-mono text-xs">
                        Aperçu du pôle {activeService.num}
                      </div>
                    )}
                  </div>

                  {/* Engagements Clés & Livrables Rapides */}
                  <div className="flex flex-col gap-1.5 py-1 text-xs text-[#334155]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b13257] shrink-0" />
                      <span className="font-medium text-[11px] sm:text-xs">
                        Business plans bancaires, cadrage &amp; devis sous 48h
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#78377e] shrink-0" />
                      <span className="font-medium text-[11px] sm:text-xs">
                        Gestion de projets physiques et organisationnels
                      </span>
                    </div>
                  </div>

                  {/* Badge Équipe Disponible Immédiatement & Délais */}
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-100">
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold justify-center shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Équipe disponible immédiatement</span>
                    </div>
                    <span className="text-[10px] sm:text-[11px] text-center text-[#64748b]">
                      Prise en charge directe sous 24h à 48h
                    </span>
                  </div>

                </div>

              </div>
            </div>

            {/* ======================================================== */}
            {/* GRILLE RECTANGULAIRE ÉTENDUE DES 7 PÔLES                 */}
            {/* ======================================================== */}
            <div className="w-full mb-10">
              <div className="flex items-center justify-between mb-3.5 px-1">
                <span className="text-xs font-mono uppercase tracking-wider text-[#64748b] font-bold">
                  Explorer tous nos pôles d&apos;expertise :
                </span>
                <span className="hidden sm:inline text-xs text-[#64748b]">
                  Cliquez pour charger la vidéo ou le visuel
                </span>
              </div>

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
                {AGENCY_SERVICES.map((s) => {
                  const Icon = s.icon;
                  const isCurrent = activeServiceId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveServiceId(s.id)}
                      className={`p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${isCurrent
                          ? "bg-white border-[#b13257] shadow-md ring-2 ring-[#b13257]/20 scale-[1.01]"
                          : "bg-slate-50/80 hover:bg-white border-slate-200/90 hover:border-slate-300 hover:shadow-xs"
                        }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`font-mono text-xs font-bold ${isCurrent ? "text-[#b13257]" : "text-[#64748b]"
                              }`}
                          >
                            {s.num}
                          </span>
                          <div
                            className={`w-7 h-7 rounded-xl flex items-center justify-center ${isCurrent
                                ? "bg-gradient-to-tr from-[#b13257] to-[#78377e] text-white"
                                : "bg-slate-200/60 text-[#64748b]"
                              }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>

                        <h4 className="font-heading text-sm font-bold text-[#0f172a] mb-1 leading-snug">
                          {s.title}
                        </h4>

                        <p className="text-xs text-[#64748b] line-clamp-2 leading-relaxed">
                          {s.description}
                        </p>
                      </div>

                      <div
                        className={`pt-2.5 border-t flex items-center justify-between text-xs font-semibold ${isCurrent
                            ? "border-slate-100 text-[#b13257]"
                            : "border-slate-200/60 text-[#64748b]"
                          }`}
                      >
                        <span>{isCurrent ? "Pôle sélectionné" : "Consulter ce pôle"}</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* VUE 2 : PORTFOLIO & RÉALISATIONS 3D                      */}
        {/* ======================================================== */}
        {activeSiteSection === "realisations" && (
          <div className="w-full max-w-[1560px] mx-auto px-2 sm:px-4">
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

        {/* FOOTER OFFICIEL DU SITE DANS LE SLIDE */}
        <div className="mt-12 pt-8 border-t border-slate-200 max-w-[1560px] mx-auto">
          <LazyFooter />
        </div>

      </div>

      {/* ======================================================== */}
      {/* 3. MODALE DE PRÉVISUALISATION PLEIN ÉCRAN HD (LIGHTBOX)    */}
      {/* ======================================================== */}
      {isPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-white/20 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header de la modale */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-black/40 border-b border-white/10 text-white">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#b13257] to-[#78377e] text-white">
                  PÔLE {activeService.num}
                </span>
                <span className="font-heading text-sm sm:text-base font-bold truncate max-w-[200px] sm:max-w-md">
                  {activeService.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevService}
                  aria-label="Pôle précédent"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  title="Pôle précédent"
                >
                  <IconChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextService}
                  aria-label="Pôle suivant"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  title="Pôle suivant"
                >
                  <IconChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  aria-label="Fermer la prévisualisation"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500/80 flex items-center justify-center text-white transition-colors cursor-pointer ml-2"
                  title="Fermer (Échap)"
                >
                  <IconClose className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Corps du média plein écran */}
            <div className="relative flex-1 flex items-center justify-center p-3 sm:p-6 bg-black/90 min-h-[300px] sm:min-h-[420px]">
              {activeService.mediaType === "video" && activeService.mediaSrc ? (
                <video
                  key={activeService.mediaSrc}
                  src={activeService.mediaSrc}
                  controls
                  autoPlay
                  playsInline
                  className="max-w-full max-h-[65vh] rounded-xl shadow-2xl object-contain"
                />
              ) : activeService.mediaSrc ? (
                <div className="relative w-full h-[55vh] max-h-[600px]">
                  <Image
                    src={activeService.mediaSrc}
                    alt={activeService.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-contain"
                  />
                </div>
              ) : null}
            </div>

            {/* Footer de la modale avec CTA rapide */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-black/50 border-t border-white/10 text-white text-xs">
              <span className="text-white/70 text-center sm:text-left">
                {activeService.subtitle} · Skynet Digital Excellence
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsPreviewOpen(false);
                  onRequestQuote(activeService.title);
                }}
                className="w-full sm:w-auto px-5 py-2 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#b13257] to-[#78377e] font-semibold hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
              >
                Demander un devis pour ce pôle →
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
