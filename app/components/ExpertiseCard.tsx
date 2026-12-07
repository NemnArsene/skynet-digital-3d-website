"use client";

import React from "react";
import Image from "next/image";
import { IconArrowUpRight } from "./Icons";

export interface ExpertiseItem {
  id: number;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  mediaType: "image" | "video";
  mediaSrc: string;
}

interface ExpertiseCardProps {
  service: ExpertiseItem;
  isActive?: boolean;
  isHovered?: boolean;
  badgeText?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Composant Carte d'Expertise découpé en 2 zones :
 * 1. Zone supérieure (~60%) : Visuel / Image / Vidéo du pôle + numéro filigrane + badge
 * 2. Zone inférieure (~40%) : Bande blanche épurée avec titre, sous-titre et lien détail
 */
export default function ExpertiseCard({
  service,
  isActive = false,
  isHovered = false,
  badgeText,
  onClick,
  onMouseEnter,
  onMouseLeave,
  className = "",
  style,
}: ExpertiseCardProps) {
  const Icon = service.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={style}
      aria-label={`Découvrir l'expertise ${service.num} : ${service.title}`}
      className={`group relative text-left flex flex-col overflow-hidden rounded-[22px] sm:rounded-[26px] lg:rounded-[28px] bg-white border transition-all duration-300 ease-out cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b13257] ${
        isActive || isHovered
          ? "border-white ring-2 ring-[#b13257]/35 shadow-[0_32px_75px_-16px_rgba(177,50,87,0.34)]"
          : "border-white/90 ring-1 ring-slate-200/80 shadow-[0_24px_60px_-14px_rgba(15,23,42,0.24)]"
      } ${className}`}
    >
      {/* ============================================================ */}
      {/* PARTIE HAUTE : VISUEL IMAGE / VIDÉO DU PÔLE D'EXPERTISE      */}
      {/* ============================================================ */}
      <div className="relative w-full h-[60%] overflow-hidden bg-slate-900 shrink-0">
        {service.mediaType === "video" ? (
          <video
            src={service.mediaSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Image
            src={service.mediaSrc}
            alt={service.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 300px, 480px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Voile coloré subtil aux couleurs Skynet + reflet vitré supérieur */}
        <div
          className={`absolute inset-0 bg-gradient-to-tr ${service.gradient} opacity-20 mix-blend-multiply pointer-events-none`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-white/15 pointer-events-none" />

        {/* Badge haut gauche : Numéro + Icône (ou label spécifique) */}
        <div className="absolute top-3 left-3.5 flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-white/80">
          <span className="text-[11px] font-mono font-extrabold text-[#b13257]">
            {service.num}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <Icon className="w-3.5 h-3.5 text-[#0f172a]" />
          {badgeText && (
            <>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0f172a]">
                {badgeText}
              </span>
            </>
          )}
        </div>

        {/* Numéro géant en filigrane contour façon carte du visuel de référence */}
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 right-4 font-heading font-black text-5xl sm:text-6xl lg:text-7xl leading-none tracking-tighter select-none pointer-events-none"
          style={{
            WebkitTextStroke: "1.25px rgba(255,255,255,0.72)",
            color: "transparent",
          }}
        >
          {service.num}
        </span>

        {/* Découpe courbe blanche nette vers la zone texte */}
        <div className="absolute -bottom-px left-0 right-0 h-3.5 bg-white rounded-tl-[20px] pointer-events-none" />
      </div>

      {/* ============================================================ */}
      {/* PARTIE BASSE : BANDE BLANCHE ÉPURÉE (TITRE & CATÉGORIE)      */}
      {/* ============================================================ */}
      <div className="relative flex-1 w-full bg-white px-4 sm:px-5 pt-1 pb-3.5 flex flex-col justify-between">
        <div>
          <span className="block text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#b13257] truncate">
            {service.tag}
          </span>
          <h3 className="font-heading text-sm sm:text-base lg:text-[17px] font-extrabold text-[#0f172a] leading-snug line-clamp-2 mt-0.5">
            {service.title}
          </h3>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-1.5">
          <span className="text-[11px] sm:text-xs text-[#64748b] font-medium truncate max-w-[78%]">
            {service.subtitle}
          </span>
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 group-hover:bg-[#0f172a] text-[#0f172a] group-hover:text-white transition-colors shrink-0">
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
