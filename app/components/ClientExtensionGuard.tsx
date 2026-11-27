"use client";

import { useEffect } from "react";

/**
 * ClientExtensionGuard
 * 
 * Intercepte et neutralise les erreurs non gérées générées par des extensions
 * de navigateur tierces (ex: Bitdefender Anti-Tracker, IDM, adblockers, gestionnaires de mots de passe)
 * qui injectent des scripts tiers dans la page (ex: TypeError: Cannot read properties of undefined reading 'M_ID').
 * Empêche ces erreurs externes de polluer la console de développement Next.js.
 */
export default function ClientExtensionGuard() {
  useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      try {
        const reason = event.reason;
        const stack = typeof reason === "object" && reason !== null ? String(reason.stack || "") : "";
        const message = typeof reason === "object" && reason !== null ? String(reason.message || "") : String(reason || "");

        // Filtre les erreurs provenant d'extensions de navigateur Chrome / Edge / Firefox
        const isExtensionError =
          stack.includes("chrome-extension://") ||
          stack.includes("moz-extension://") ||
          stack.includes("safari-extension://") ||
          message.includes("M_ID") ||
          message.includes("bis_skin_checked");

        if (isExtensionError) {
          event.preventDefault();
          // Silencieux : l'erreur provient d'une extension cliente et non de l'application
        }
      } catch {
        // Ignorer les erreurs d'inspection
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  return null;
}
