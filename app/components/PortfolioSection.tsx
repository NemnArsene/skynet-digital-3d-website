"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import Image from "next/image";
import {
  IconChevronLeft,
  IconChevronRight,
  IconArrowRight,
  IconEye,
  IconClose,
  IconCheck,
  IconMaximize,
} from "./Icons";

export interface ProjectScreen {
  title: string;
  image: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  num: string;
  title: string;
  client: string;
  category: "all" | "b2b" | "pwa" | "saas" | "web" | "civic";
  categoryLabel: string;
  tag: string;
  subtitle: string;
  description: string;
  kpis: string[];
  tags: string[];
  mainImage: string;
  gallery: ProjectScreen[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "cadyst",
    num: "01",
    title: "Click Cadyst & Cadyst Logistique",
    client: "GROUPE CADYST (CAMEROUN)",
    category: "b2b",
    categoryLabel: "B2B & Logistique",
    tag: "PLATEFORME B2B & LOGISTIQUE",
    subtitle: "Centrale de commande de farine & pilotage logistique des livraisons",
    description:
      "Plateforme B2B complète développée pour le Groupe Cadyst. Elle permet aux boulangeries et distributeurs de commander leur farine en ligne, et intègre le module Cadyst Logistique pour l'affectation des camions, la gestion de flotte et le suivi des livraisons en temps réel.",
    kpis: ["+10,000 Sacs/jour", "Flotte camions connectée", "Temps de traitement -65%"],
    tags: ["Next.js", "Back-Office B2B", "Dispatch Camions", "API Logistique", "Multi-Filiales"],
    mainImage: "/images/portfolio/cadyst-logistic-acceuil.png",
    gallery: [
      {
        title: "Accueil Cadyst Logistique",
        image: "/images/portfolio/cadyst-logistic-acceuil.png",
        description: "Portail de supervision logistique et affectation des tournées de livraison.",
      },
      {
        title: "Back-Office Click Cadyst",
        image: "/images/portfolio/backoffice-click-cadyst.png",
        description: "Tableau de bord de gestion des commandes de farine et stocks en temps réel.",
      },
      {
        title: "Sélection des Filiales",
        image: "/images/portfolio/click-cadyst-choix-filiale.png",
        description: "Sélection multi-usines et filiales de distribution du Groupe Cadyst.",
      },
      {
        title: "Authentification Sécurisée",
        image: "/images/portfolio/login-backoffice-click-cadyst.png",
        description: "Portail sécurisé d'authentification pour les opérateurs et distributeurs.",
      },
      {
        title: "Marketplace Mobile",
        image: "/images/portfolio/market place-click cadyst-mobile.png",
        description: "Interface mobile responsive permettant la passation rapide de commandes.",
      },
    ],
  },
  {
    id: "cimencam-sfa",
    num: "02",
    title: "SFA Cimencam — Force de Vente",
    client: "GROUPE CIMENCAM (LAFARGEHOLCIM)",
    category: "pwa",
    categoryLabel: "PWA & Force de Vente",
    tag: "PWA MOBILE & SUIVI TERRAIN",
    subtitle: "PWA mobile pour le suivi des activités des commerciaux sur le terrain",
    description:
      "Application Progressive Web App (PWA) de Sales Force Automation conçue pour les équipes commerciales du groupe Cimencam. Permet la géolocalisation des visites clients, la saisie des commandes ciment, la consultation du catalogue produits et le reporting d'activité en mode connecté/déconnecté.",
    kpis: ["100% Offline-First", "Suivi GPS des tournées", "Reporting temps réel"],
    tags: ["PWA Offline", "Tableau de bord Admin", "Catalogue Ciments", "Tournées Commerciales", "GPS Tracking"],
    mainImage: "/images/portfolio/dashbord-admin-sfa.png",
    gallery: [
      {
        title: "Tableau de Bord Administrateur",
        image: "/images/portfolio/dashbord-admin-sfa.png",
        description: "Supervision globale des ventes, performances équipes et volumes de ciment livrés.",
      },
      {
        title: "Accueil Vue Commercial",
        image: "/images/portfolio/sfa-acceuil-vue-commercial.png",
        description: "Interface terrain adaptée aux commerciaux en déplacement.",
      },
      {
        title: "Onboarding & Prise en Main",
        image: "/images/portfolio/sfa-ambording.png",
        description: "Parcours guidé pour faciliter l'adoption rapide par les équipes commerciales.",
      },
      {
        title: "Gestion des Équipes & Secteurs",
        image: "/images/portfolio/gestion-equipe-sfa-vue-admin.png",
        description: "Découpage géographique des zones de prospection et affectation des commerciaux.",
      },
      {
        title: "Répertoire Clients & Quotas",
        image: "/images/portfolio/liste des clients sfa.png",
        description: "Base de données complète des distributeurs, quincailleries et dépôts partenaires.",
      },
      {
        title: "Catalogue Produits & Tarifs",
        image: "/images/portfolio/liste-produit-sfa.png",
        description: "Présentation des gammes de ciment Cimencam avec fiches techniques et stocks.",
      },
      {
        title: "Planning des Visites & Comptes-Rendus",
        image: "/images/portfolio/visite-sfa-web.png",
        description: "Organisation des tournées hebdomadaires et saisie immédiate des comptes-rendus.",
      },
      {
        title: "Interface Mobile Optimisée",
        image: "/images/portfolio/sfa.londo-tech.com_(iPhone 6_7_8) (1).png",
        description: "Affichage PWA fluide et ergonomique sur smartphone pour une utilisation à une main.",
      },
    ],
  },
  {
    id: "amoged",
    num: "03",
    title: "AMOGED — Gestion Urbaine des Déchets",
    client: "COMMUNAUTÉ URBAINE DE DOUALA",
    category: "civic",
    categoryLabel: "Civic Tech & Écologie",
    tag: "CIVIC TECH & SALUBRITÉ URBAINE",
    subtitle: "Suivi de la salubrité & signalement citoyen des dépôts sauvages",
    description:
      "Solution technologique innovante déployée pour la Communauté Urbaine de Douala. Elle combine un portail citoyen pour signaler instantanément les dépôts sauvages d'ordures par géolocalisation et photo, couplé à un tableau de bord municipal pour orchestrer la collecte et le ramassage.",
    kpis: ["Géolocalisation citoyenne", "Alertes instantanées CUD", "Suivi des points noirs"],
    tags: ["Civic Tech", "Cartographie SIG", "Signalement Mobile", "Tableau de bord Mairie", "Environnement"],
    mainImage: "/images/portfolio/dashbord-amoged.png",
    gallery: [
      {
        title: "Supervision Municipale Douala",
        image: "/images/portfolio/dashbord-amoged.png",
        description: "Tableau de bord de suivi cartographique des dépôts d'ordures et statuts de collecte.",
      },
      {
        title: "Signalement Citoyen Mobile",
        image: "/images/portfolio/signalement-citoyen-amoged.png",
        description: "Interface citoyenne pour téléverser une photo et géolocaliser une anomalie de salubrité.",
      },
    ],
  },
  {
    id: "afrism",
    num: "04",
    title: "AFRISM — Formations & Partenariat Russie",
    client: "ASSOCIATION AFRISM",
    category: "web",
    categoryLabel: "Sites Web & Vitrines",
    tag: "PORTAIL WEB ÉDUCATIF & INSTITUTIONNEL",
    subtitle: "Association des formations numériques & techniques en partenariat avec la Russie",
    description:
      "Portail officiel de l'association AFRISM, dédié à la valorisation des parcours d'apprentissage dans les métiers de l'informatique, de la programmation et des hautes technologies, structuré dans le cadre de partenariats bilatéraux avec des académies russes de premier plan.",
    kpis: ["Partenariats certifiés Russie", "Inscription aux filières", "Portail multilingue"],
    tags: ["Site Web", "Portail Formation", "Coopération Internationale", "Next.js", "Design Moderne"],
    mainImage: "/images/portfolio/afrism-site-web.png",
    gallery: [
      {
        title: "Page d'Accueil Officielle AFRISM",
        image: "/images/portfolio/afrism-site-web.png",
        description: "Présentation des formations d'ingénierie numérique et passerelles vers la Russie.",
      },
    ],
  },
  {
    id: "ttc-froid",
    num: "05",
    title: "TTC Froid SARL — Génie Climatique",
    client: "TTC FROID SARL",
    category: "web",
    categoryLabel: "Sites Web & Vitrines",
    tag: "PORTAIL CORPORATIF & CLIMATISATION",
    subtitle: "Société de référence en froid industriel, climatisation et génie frigorifique",
    description:
      "Site institutionnel de prestige conçu pour TTC Froid SARL. Présentation complète des expertises en installation de chambres froides industrielles, systèmes de climatisation tertiaire, audits énergétiques et maintenance préventive pour les professionnels agroalimentaires et médicaux.",
    kpis: ["Catalogue installations", "Demande d'intervention 24/7", "Image de marque pro"],
    tags: ["Site Corporate", "Froid Industriel", "Climatisation", "Formulaire Devis", "Responsive"],
    mainImage: "/images/portfolio/ttcfroidsarl-site-homepage.png",
    gallery: [
      {
        title: "Homepage TTC Froid SARL",
        image: "/images/portfolio/ttcfroidsarl-site-homepage.png",
        description: "Page d'accueil immersive valorisant les capacités techniques et réalisations industrielles.",
      },
      {
        title: "Présentation des Prestations",
        image: "/images/portfolio/ttcfroidsarl-site-web.png",
        description: "Détail des gammes de climatiseurs, chambres froides et contrats de maintenance.",
      },
      {
        title: "Identité Visuelle & Logo TTC",
        image: "/images/portfolio/ttc final logo.png",
        description: "Création de la charte graphique et du logo officiel de la marque.",
      },
    ],
  },
  {
    id: "drivetrack",
    num: "06",
    title: "DriveTrack — SaaS Auto-Écoles",
    client: "DRIVETRACK SAAS",
    category: "saas",
    categoryLabel: "SaaS Métier",
    tag: "SAAS MÉTIER & GESTION AUTOMOBILE",
    subtitle: "Plateforme cloud pour la gestion intégrale des auto-écoles et moniteurs",
    description:
      "Logiciel SaaS métier tout-en-un conçu pour les gérants d'auto-écoles. Centralisation du planning des leçons de conduite, gestion de la flotte de véhicules, suivi de la progression des élèves aux examens du permis de conduire et facturation automatisée.",
    kpis: ["Planning moniteurs en direct", "Suivi permis temps réel", "Facturation automatisée"],
    tags: ["SaaS Multi-Tenant", "Planning Interactif", "Gestion Flotte Auto", "Examens Conduite", "Dashboard"],
    mainImage: "/images/portfolio/acceuil-drivtrack.png",
    gallery: [
      {
        title: "Accueil & Tableau de Bord DriveTrack",
        image: "/images/portfolio/acceuil-drivtrack.png",
        description: "Vue synthétique des réservations du jour, élèves actifs et alertes véhicules.",
      },
      {
        title: "Dashboard Analytique",
        image: "/images/portfolio/dashbord drive track.png",
        description: "Statistiques des taux de réussite aux permis, volume d'heures et rentabilité mensuelle.",
      },
      {
        title: "Paramètres & Configuration",
        image: "/images/portfolio/settings-drivetrack.png",
        description: "Configuration personnalisée des forfaits, tarifs horaires et accès moniteurs.",
      },
      {
        title: "Logo & Marque DriveTrack",
        image: "/images/portfolio/logo drivetrack.png",
        description: "Identité visuelle vectorielle et branding du produit SaaS.",
      },
      {
        title: "Site Web Officiel DriveTrack",
        image: "/images/portfolio/drivetrack web site .png",
        description: "Portail vitrine de présentation de la solution SaaS pour les auto-écoles.",
      },
    ],
  },
  {
    id: "evalpro",
    num: "07",
    title: "EvalPro — SaaS Centres de Formation",
    client: "EVALPRO FORMATION",
    category: "saas",
    categoryLabel: "SaaS Métier",
    tag: "SAAS EDTECH & CERTIFICATIONS",
    subtitle: "Gestion des centres de formation avec suivi pédagogique et évaluations",
    description:
      "Plateforme SaaS d'évaluation et de gestion pédagogique destinée aux instituts de formation supérieure et professionnelle. Permet l'organisation des sessions d'examens, la notation automatisée, la génération de certificats sécurisés et le suivi individuel des apprenants.",
    kpis: ["Grilles d'évaluation sur mesure", "Génération d'attestations PDF", "Suivi d'assiduité"],
    tags: ["EdTech", "Évaluation Étudiants", "Certifications QR-Code", "Dashboard Pédagogique", "SaaS Cloud"],
    mainImage: "/images/portfolio/dashbord-evalpro-formation.png",
    gallery: [
      {
        title: "Dashboard de Supervision EvalPro",
        image: "/images/portfolio/dashbord-evalpro-formation.png",
        description: "Suivi global des promotions, taux d'assiduité, moyennes d'évaluations et délivrance des diplômes.",
      },
      {
        title: "Sélection des Filières de Formation",
        image: "/images/portfolio/evalpro-choixformation-after-login.png",
        description: "Interface post-connexion pour choisir le programme de formation et les modules à évaluer.",
      },
      {
        title: "Grille d'Évaluation Pédagogique",
        image: "/images/portfolio/evalpro-formation-evaluation.png",
        description: "Notation détaillée, critères d'évaluation des compétences et validation académique.",
      },
      {
        title: "Répertoire des Étudiants & Utilisateurs",
        image: "/images/portfolio/evalpro-formation-list-user.png",
        description: "Gestion des listes d'apprenants, promotions, formateurs et statuts d'inscription.",
      },
      {
        title: "Portail d'Authentification Sécurisé",
        image: "/images/portfolio/login-eval-pro.png",
        description: "Page de connexion sécurisée pour les administrateurs, enseignants et apprenants.",
      },
    ],
  },
  {
    id: "autoparts",
    num: "08",
    title: "Autoparts Connect — Marketplace Auto",
    client: "AUTOPARTS CONNECT",
    category: "b2b",
    categoryLabel: "B2B & Logistique",
    tag: "MARKETPLACE PIÈCES DÉTACHÉES",
    subtitle: "Recherche et commande en ligne de pièces automobiles certifiées",
    description:
      "Plateforme e-commerce spécialisée dans les pièces détachées automobiles. Recherche par numéro de châssis (VIN), compatibilité constructeur, stocks en temps réel et livraison rapide pour garagistes et particuliers.",
    kpis: ["Moteur de recherche par VIN", "Catalogue multi-marques", "Paiement en ligne sécurisé"],
    tags: ["E-Commerce Auto", "Moteur Recherche VIN", "Logistique Pièces", "B2B & B2C"],
    mainImage: "/images/portfolio/autoparts-connect-acceuil.png",
    gallery: [
      {
        title: "Accueil Marketplace Autoparts Connect",
        image: "/images/portfolio/autoparts-connect-acceuil.png",
        description: "Portail d'achat avec recherche rapide par catégorie de véhicule et référence constructeur.",
      },
    ],
  },
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);
  const [timerProgress, setTimerProgress] = useState<number>(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  const [galleryScreenIndex, setGalleryScreenIndex] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // File d'attente des petits cadres (les cartes d'attente à droite)
  const [cardQueue, setCardQueue] = useState<PortfolioProject[]>([]);

  // États pour les animations demandées :
  // 1. Transition de luminosité / Whiteout (page toute blanche puis révélation)
  const [isWhiteFlashing, setIsWhiteFlashing] = useState<boolean>(false);
  // 2. Défilement mécanique des images entre les cadres (le second cadre glisse vers le premier)
  const [isCardsSliding, setIsCardsSliding] = useState<boolean>(false);
  // 3. Verrou d'animation évitant toute collision d'états
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  // 4. Projet du premier cadre en cours de projection vers la grande section
  const [projectingProject, setProjectingProject] = useState<PortfolioProject | null>(null);
  // 5. Mode plein écran image (masque le bloc textuel pour contempler l'interface sans aucun texte superposé)
  const [isTextHidden, setIsTextHidden] = useState<boolean>(false);

  // Projets filtrés — mémoïsés pour éviter une nouvelle référence à chaque rendu
  const filteredProjects = useMemo(
    () =>
      activeCategory === "all"
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const totalFiltered = filteredProjects.length;

  // Index sécurisé
  const safeIndex =
    activeProjectIndex >= totalFiltered ? 0 : Math.max(0, activeProjectIndex);
  const currentProject = filteredProjects[safeIndex] || PORTFOLIO_PROJECTS[0];

  // Initialisation et mise à jour stable de la file d'attente des cartes (sans re-render en plein vol)
  useEffect(() => {
    if (isTransitioning) return;
    if (totalFiltered <= 1) {
      setCardQueue([]);
      return;
    }

    // La file d'attente commence TOUJOURS par le projet qui suit le projet actif
    // Card 1 = (safeIndex + 1), Card 2 = (safeIndex + 2), etc.
    const queue = Array.from({ length: Math.min(totalFiltered, 5) }, (_, i) => {
      const pIdx = (safeIndex + 1 + i) % totalFiltered;
      return filteredProjects[pIdx];
    });

    setCardQueue(queue);
  }, [safeIndex, activeCategory, totalFiltered, isTransitioning]);

  // ========================================================
  // ANIMATION EXACTE :
  // LE PREMIER CADRE JETTE SON IMAGE DANS LA GRANDE SECTION
  // LA PAGE DEVIENT TOUTE BLANCHE (FLASH LUMINOSITÉ)
  // LE SECOND CADRE GLISSE PHYSIQUEMENT À LA PLACE DU PREMIER
  // ========================================================
  const triggerProjectTransition = useCallback(
    (targetProject: PortfolioProject) => {
      if (isTransitioning || totalFiltered <= 1) return;
      setIsTransitioning(true);

      // Trouver l'index exact du projet dans filteredProjects
      const targetIndex = filteredProjects.findIndex((p) => p.id === targetProject.id);
      const safeTargetIndex = targetIndex >= 0 ? targetIndex : (safeIndex + 1) % totalFiltered;

      // 1. Le premier cadre jette son image vers la grande section (image 100% identique)
      setProjectingProject(targetProject);

      // 2. La page devient toute blanche (montée en luminosité cinématographique)
      setIsWhiteFlashing(true);

      // 3. Les cadres défilent : le deuxième cadre glisse vers la première position
      setIsCardsSliding(true);

      // 4. Au pic du blanc (320ms) : la grande section affiche la nouvelle image (celle du premier cadre)
      setTimeout(() => {
        setActiveProjectIndex(safeTargetIndex);
        setTimerProgress(0);

        // La luminosité redescend doucement pour révéler la même image nette
        setIsWhiteFlashing(false);
        setProjectingProject(null);
      }, 320);

      // 5. Fin du mouvement de glissement (550ms) : fin du verrouillage
      setTimeout(() => {
        setIsCardsSliding(false);
        setIsTransitioning(false);
      }, 550);
    },
    [isTransitioning, totalFiltered, filteredProjects, safeIndex]
  );

  // Passage automatique ou bouton Suivant -> Projette Card 1 (cardQueue[0])
  const handleNextProject = useCallback(() => {
    if (cardQueue.length > 0) {
      triggerProjectTransition(cardQueue[0]);
    } else {
      const nextIndex = (safeIndex + 1) % totalFiltered;
      triggerProjectTransition(filteredProjects[nextIndex]);
    }
  }, [cardQueue, safeIndex, totalFiltered, filteredProjects, triggerProjectTransition]);

  // Bouton Précédent
  const handlePrevProject = useCallback(() => {
    const prevIndex = (safeIndex - 1 + totalFiltered) % totalFiltered;
    triggerProjectTransition(filteredProjects[prevIndex]);
  }, [safeIndex, totalFiltered, filteredProjects, triggerProjectTransition]);

  // Minuteur automatique de 5 secondes qui projette l'image de Card 1
  useEffect(() => {
    if (!isAutoPlay || isGalleryOpen || totalFiltered <= 1 || isTransitioning) return;

    const intervalTime = 60; // 60ms
    const totalTime = 5000; // 5 secondes
    const step = (intervalTime / totalTime) * 100;

    const timer = setInterval(() => {
      setTimerProgress((prev) => {
        if (prev >= 100) {
          handleNextProject();
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isAutoPlay, isGalleryOpen, totalFiltered, isTransitioning, handleNextProject]);

  // Support des touches directionnelles
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGalleryOpen) {
        if (e.key === "ArrowLeft") {
          setGalleryScreenIndex((prev) =>
            (prev - 1 + currentProject.gallery.length) % currentProject.gallery.length
          );
        } else if (e.key === "ArrowRight") {
          setGalleryScreenIndex((prev) => (prev + 1) % currentProject.gallery.length);
        } else if (e.key === "Escape") {
          setIsGalleryOpen(false);
        }
      } else {
        if (e.key === "ArrowLeft") handlePrevProject();
        if (e.key === "ArrowRight") handleNextProject();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGalleryOpen, currentProject.gallery.length, handlePrevProject, handleNextProject]);

  // Gestes tactiles Swipe pour Mobile & Tablette
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNextProject();
      } else {
        handlePrevProject();
      }
    }
    setTouchStartX(null);
  };

  const categories = [
    { id: "all", label: `Tous (${PORTFOLIO_PROJECTS.length})` },
    { id: "b2b", label: "B2B & Logistique" },
    { id: "pwa", label: "PWA & Force Vente" },
    { id: "saas", label: "SaaS Métier" },
    { id: "web", label: "Sites Web & Vitrines" },
    { id: "civic", label: "Civic Tech" },
  ];

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-full flex-1 min-h-0 overflow-hidden select-none bg-[#07060b] text-white flex flex-col justify-between p-3.5 sm:p-6 lg:p-7 isolate transition-all duration-500 rounded-none"
    >
      {/* ======================================================== */}
      {/* 1. ARRIÈRE-PLAN PLEIN ÉCRAN DU PROJET SÉLECTIONNÉ        */}
      {/* ======================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#07060b]">
        <Image
          key={currentProject.mainImage}
          src={currentProject.mainImage}
          alt={currentProject.title}
          fill
          priority
          unoptimized
          sizes="100vw"
          className={`object-cover ${
            isTextHidden ? "object-center" : "object-right-top sm:object-right"
          } transition-all ${
            isWhiteFlashing
              ? "brightness-[250%] contrast-[70%] scale-105 duration-250 ease-in"
              : "brightness-100 contrast-100 scale-100 duration-700 ease-out"
          }`}
        />

        {/* Dégradé doux inférieur pour les commandes de navigation */}
        <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

        {/* Dégradé doux supérieur pour les filtres */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/75 via-black/20 to-transparent pointer-events-none" />
      </div>

      {/* ======================================================== */}
      {/* TRANSITION CINÉMATIQUE : FLASH DE LUMINOSITÉ BLANCHE     */}
      {/* (La page devient toute blanche puis révèle la nouvelle   */}
      {/*  image, comme quand on monte et descend la luminosité)   */}
      {/* ======================================================== */}
      <div
        className={`absolute inset-0 z-30 pointer-events-none transition-all ${
          isWhiteFlashing
            ? "opacity-95 bg-white backdrop-blur-[3px] duration-250 ease-in"
            : "opacity-0 bg-transparent duration-600 ease-out"
        }`}
      />

      {/* ======================================================== */}
      {/* IMAGE PROJETÉE DU PREMIER CADRE VERS LA GRANDE SECTION   */}
      {/* ======================================================== */}
      {projectingProject && (
        <div
          className={`absolute z-40 pointer-events-none transition-all duration-500 ease-out ${
            isCardsSliding
              ? "scale-150 -translate-x-36 -translate-y-16 opacity-0"
              : "scale-100 translate-x-0 translate-y-0 opacity-100"
          }`}
          style={{
            right: "240px",
            bottom: "120px",
            width: "170px",
            height: "245px",
          }}
        >
          <div className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.8)] border-2 border-[#ff814c]">
            <Image
              src={projectingProject.mainImage}
              alt={projectingProject.title}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. HAUT DU SLIDE : TITRE DE SECTION & FILTRES FLOTTANTS  */}
      {/* ======================================================== */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* En-tête de section discrète */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 shadow-md">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b35] shadow-[0_0_8px_#ff6b35]" />
          <span className="font-heading font-black text-xs sm:text-sm tracking-wider text-white uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            RÉALISATIONS <span className="text-[#ff814c] font-normal">| SKYNET</span>
          </span>
        </div>

        {/* Barre de filtres flottante compacte */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto p-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 shadow-lg scrollbar-none max-w-full">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setActiveProjectIndex(0);
                  setTimerProgress(0);
                }}
                className={`px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#ff6b35] to-[#b13257] text-white shadow-md scale-102"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Actions rapides de visualisation & Compteur */}
        <div className="flex items-center gap-2">
          {/* Bouton de bascule Mode plein écran image / Afficher le descriptif */}
          <button
            type="button"
            onClick={() => setIsTextHidden(!isTextHidden)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 text-white text-[11px] sm:text-xs font-semibold border border-white/20 shadow-md backdrop-blur-md transition-all cursor-pointer"
            title={
              isTextHidden
                ? "Afficher le descriptif du projet"
                : "Masquer le texte pour contempler l'interface sans aucun texte superposé"
            }
          >
            <IconEye className="w-3.5 h-3.5 text-[#ff814c]" />
            <span className="hidden sm:inline">
              {isTextHidden ? "Afficher le descriptif" : "Plein écran image"}
            </span>
            <span className="sm:hidden">{isTextHidden ? "Texte" : "Image seule"}</span>
          </button>

          {/* Indicateur de position */}
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono tracking-wider shadow-md">
            <span className="text-[#ff814c] font-bold">0{safeIndex + 1}</span>
            <span className="text-white/40">/</span>
            <span>0{totalFiltered}</span>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. MILIEU DU SLIDE : TEXTE PROTÉGÉ & PETITS CADRES DYN   */}
      {/* ======================================================== */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-end my-auto py-2 sm:py-3 flex-1 min-h-0">
        
        {/* Colonne Gauche : Panneau Sombre Isolé pour éliminer tout conflit texte-sur-texte */}
        <div
          className={`lg:col-span-6 xl:col-span-5 flex flex-col justify-end transition-all duration-500 ease-out ${
            isTextHidden
              ? "opacity-0 -translate-x-12 pointer-events-none"
              : isWhiteFlashing
              ? "opacity-20 translate-y-2"
              : "opacity-100 translate-x-0 translate-y-0"
          }`}
        >
          {/* PANNEAU DE PROTECTION TEXTUELLE LUXE : Fond sombre opaque pour éliminer tout conflit texte-sur-texte */}
          <div className="bg-[#07060b]/92 backdrop-blur-3xl border border-white/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col gap-2.5 sm:gap-3 max-w-xl">
            {/* L'Organisation / Client avec tiret de couleur & badge officiel */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-8 h-[3px] bg-gradient-to-r from-[#ff6b35] to-[#b13257] rounded-full shrink-0" />
              <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] text-[#ff814c] uppercase">
                {currentProject.client}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-black/70 border border-white/20 text-white/90 text-[10px] font-mono tracking-wider uppercase">
                {currentProject.tag}
              </span>
            </div>

            {/* Grand Titre très visible en grandes lettres */}
            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-white tracking-tight leading-[1.08] uppercase">
              {currentProject.title}
            </h3>

            {/* Sous-titre explicatif métier */}
            <p className="font-sans text-xs sm:text-sm md:text-base font-semibold text-white/95 leading-snug">
              {currentProject.subtitle}
            </p>

            {/* Description complète et claire */}
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-normal">
              {currentProject.description}
            </p>

            {/* KPIs & Résultats clés */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {currentProject.kpis.map((kpi, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/20 text-white text-[11px] font-semibold"
                >
                  <IconCheck className="w-3.5 h-3.5 text-[#ff814c]" />
                  <span>{kpi}</span>
                </div>
              ))}
            </div>

            {/* Boutons d'Action Directs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setGalleryScreenIndex(0);
                  setIsGalleryOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#0f172a] text-xs sm:text-sm font-bold shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <IconEye className="w-4 h-4 text-[#b13257]" />
                <span>Voir les écrans ({currentProject.gallery.length} visuels)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const contactEl = document.getElementById("contact");
                  if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#b13257] to-[#78377e] hover:brightness-110 text-white text-xs sm:text-sm font-semibold shadow-md active:scale-95 transition-all cursor-pointer"
              >
                <span>Démarrer un projet</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* Colonne Droite : CADRES AVEC TOUTES LEURS BORDURES       */}
        {/* AUCUN CADRE COUPÉ : Padding de sécurité sur les bords !  */}
        {/* ======================================================== */}
        <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-end justify-between gap-3 pt-4 lg:pt-0">
          
          {/* Bouton Agrandir l'interface au-dessus de la zone découverte */}
          {!isTextHidden && (
            <button
              type="button"
              onClick={() => {
                setGalleryScreenIndex(0);
                setIsGalleryOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 hover:bg-black/85 text-white/90 hover:text-white border border-white/20 backdrop-blur-md shadow-lg text-[11px] font-mono transition-all cursor-pointer hover:scale-105 active:scale-95 mr-2 sm:mr-4 mb-2"
              title="Agrandir l'interface en plein écran HD sans aucun texte superposé"
            >
              <IconMaximize className="w-3.5 h-3.5 text-[#ff814c]" />
              <span>Agrandir l&apos;interface</span>
            </button>
          )}

          <div className="relative w-full max-w-[560px] p-3 sm:p-4 overflow-hidden rounded-3xl mr-0 sm:mr-2 lg:mr-4">
            
            {/* Piste de défilement mécanique des cartes */}
            <div
              className={`flex items-center gap-3 sm:gap-4 transition-transform ${
                isCardsSliding
                  ? "duration-500 ease-in-out -translate-x-[calc(125px+12px)] sm:-translate-x-[calc(155px+16px)] lg:-translate-x-[calc(170px+16px)]"
                  : "duration-0 translate-x-0"
              }`}
            >
              {cardQueue.map((project, idx) => {
                const isFirst = idx === 0;

                return (
                  <button
                    key={`${project.id}-${idx}`}
                    type="button"
                    onClick={() => {
                      if (isFirst) {
                        handleNextProject();
                      } else {
                        triggerProjectTransition(project);
                      }
                    }}
                    className={`group relative shrink-0 w-[125px] sm:w-[155px] lg:w-[170px] aspect-[9/13] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer shadow-2xl text-left box-border transition-all duration-300 ${
                      isFirst
                        ? "border-2 border-[#ff814c] ring-2 ring-[#ff814c]/50 scale-102 shadow-[0_0_25px_rgba(255,107,53,0.35)]"
                        : "border-2 border-white/35 hover:border-white/70 opacity-90 hover:opacity-100 hover:scale-102"
                    }`}
                    style={{ boxSizing: "border-box" }}
                  >
                    {/* Miniature Haute Définition du Projet */}
                    <Image
                      src={project.mainImage}
                      alt={project.title}
                      fill
                      unoptimized
                      sizes="200px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Dégradé sombre pour lisibilité du titre sur la carte */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                    {/* Contenu textuel dans la carte */}
                    <div className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-white border border-white/20 shadow-xs">
                          {project.num}
                        </span>

                        {isFirst && (
                          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-[#ff814c]/60">
                            <span className="w-2 h-2 rounded-full bg-[#ff814c] animate-ping" />
                            <span className="text-[9px] font-mono font-bold text-[#ff814c] uppercase tracking-wider">
                              SUIVANT
                            </span>
                          </div>
                        )}
                      </div>

                      <div>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-[#ff814c] font-bold block truncate drop-shadow-xs">
                          {project.client.split(" ")[0]}
                        </span>
                        <h4 className="font-heading text-xs sm:text-sm font-bold text-white leading-tight line-clamp-2 drop-shadow-sm">
                          {project.title}
                        </h4>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 4. BAS DU SLIDE : CONTRÔLES, BARRE DE TEMPO & NUMÉRO     */}
      {/* ======================================================== */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2.5 sm:pt-3 border-t border-white/15 shrink-0">
        
        {/* Boutons Précédent & Suivant */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevProject}
            aria-label="Projet précédent"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/25 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
            title="Projet précédent (Flèche gauche)"
          >
            <IconChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            type="button"
            onClick={handleNextProject}
            aria-label="Projet suivant"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/25 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
            title="Projet suivant (Flèche droite)"
          >
            <IconChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Bouton Pause / Lecture du timer */}
          <button
            type="button"
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-mono transition-colors border border-white/15 cursor-pointer"
          >
            {isAutoPlay ? "⏸ Pause" : "▶ Défilement"}
          </button>
        </div>

        {/* Barre de progression du timer auto */}
        <div className="flex-1 max-w-xs mx-4 hidden sm:flex flex-col gap-1">
          <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#ff6b35] via-[#b13257] to-[#78377e] transition-all duration-75"
              style={{ width: `${timerProgress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-white/70">
            <span>PROJECTION AUTO (5s)</span>
            <span>{Math.round((timerProgress / 100) * 5)}s / 5s</span>
          </div>
        </div>

        {/* Numéro géant du projet comme sur le modèle */}
        <div className="flex items-baseline gap-2 font-mono">
          <span className="text-3xl sm:text-5xl font-black text-white/90 tracking-tighter drop-shadow-md">
            {currentProject.num}
          </span>
          <span className="text-sm sm:text-lg text-white/40 font-bold">
            / 0{totalFiltered}
          </span>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 5. MODALE LIGHTBOX : DÉCOUVERTE DE TOUS LES ÉCRANS       */}
      {/* ======================================================== */}
      {isGalleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setIsGalleryOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] bg-slate-900 border border-white/20 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header de la Galerie */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-black/50 border-b border-white/10 text-white">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#b13257] to-[#78377e] text-white">
                  ÉCRAN {galleryScreenIndex + 1} / {currentProject.gallery.length}
                </span>
                <span className="font-heading text-sm sm:text-base font-bold truncate max-w-xs sm:max-w-md">
                  {currentProject.gallery[galleryScreenIndex]?.title || currentProject.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setGalleryScreenIndex((prev) =>
                      (prev - 1 + currentProject.gallery.length) % currentProject.gallery.length
                    )
                  }
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  title="Écran précédent"
                >
                  <IconChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryScreenIndex((prev) => (prev + 1) % currentProject.gallery.length)
                  }
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  title="Écran suivant"
                >
                  <IconChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsGalleryOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500/80 flex items-center justify-center text-white transition-colors cursor-pointer ml-2"
                  title="Fermer (Échap)"
                >
                  <IconClose className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Affichage de l'Écran Haute Résolution */}
            <div className="relative flex-1 flex items-center justify-center p-3 sm:p-6 bg-black/95 min-h-[350px] sm:min-h-[480px]">
              <div className="relative w-full h-[55vh] max-h-[620px]">
                <Image
                  src={
                    currentProject.gallery[galleryScreenIndex]?.image ||
                    currentProject.mainImage
                  }
                  alt={
                    currentProject.gallery[galleryScreenIndex]?.title ||
                    currentProject.title
                  }
                  fill
                  unoptimized
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Footer de la Galerie : Description & Sélecteur d'écrans */}
            <div className="p-4 sm:p-5 bg-slate-950 border-t border-white/10 flex flex-col gap-3">
              <p className="text-xs sm:text-sm text-slate-300">
                {currentProject.gallery[galleryScreenIndex]?.description ||
                  currentProject.description}
              </p>

              {/* Miniatures des différents écrans du projet */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                {currentProject.gallery.map((screen, sIdx) => {
                  const isSelected = sIdx === galleryScreenIndex;
                  return (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => setGalleryScreenIndex(sIdx)}
                      className={`relative shrink-0 w-16 sm:w-20 aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#ff814c] ring-2 ring-[#ff814c]/50 scale-105"
                          : "border-white/20 hover:border-white/50 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={screen.image}
                        alt={screen.title}
                        fill
                        unoptimized
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
