import type { Metadata } from "next";
import "./tailwind-compiled.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://skynet-digital-3d-website.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SKYNET DIGITAL | Agence Digitale & Stratégique — Donnez vie à vos idées",
    template: "%s | SKYNET DIGITAL",
  },
  description:
    "Agence créative et technologique de référence : montage de Business Plans, cahiers des charges, création de sites web sur mesure, applications mobiles, production vidéo, motion design 3D et formations en IA.",
  keywords: [
    "Skynet Digital",
    "agence digitale",
    "création site web",
    "business plan",
    "cahier des charges",
    "propositions techniques et financières",
    "applications mobiles",
    "motion design 3D",
    "production audiovisuelle",
    "formation intelligence artificielle",
    "community management",
    "agence web Cameroun",
    "Next.js",
  ],
  authors: [{ name: "SKYNET DIGITAL", url: siteUrl }],
  creator: "SKYNET DIGITAL",
  publisher: "SKYNET DIGITAL",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "SKYNET DIGITAL | Agence Digitale & Stratégique",
    description:
      "De la stratégie d'entreprise (business plans, cahiers des charges) au déploiement technologique (web, apps, motion 3D, IA). Donnez vie à vos idées.",
    url: siteUrl,
    siteName: "SKYNET DIGITAL",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/brand/logo skynet principal rectangulaire.png",
        width: 1200,
        height: 630,
        alt: "SKYNET DIGITAL - Donnez vie à vos idées",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SKYNET DIGITAL | Agence Digitale & Stratégique",
    description:
      "Conception web, applications mobiles, Business Plans, cahiers des charges, motion design 3D et formation en IA.",
    images: ["/brand/logo skynet principal rectangulaire.png"],
  },
  icons: {
    icon: [
      { url: "/brand/logo-s-ribbon.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/logo-s-ribbon.png",
  },
};

import ClientExtensionGuard from "./components/ClientExtensionGuard";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="h-full antialiased dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/brand/logo-s-ribbon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/brand/logo-s-ribbon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#07060b] text-[#f1f3f9] selection:bg-[#b13257]/40 selection:text-white"
        suppressHydrationWarning
      >
        <ClientExtensionGuard />
        {children}
      </body>
    </html>
  );
}
