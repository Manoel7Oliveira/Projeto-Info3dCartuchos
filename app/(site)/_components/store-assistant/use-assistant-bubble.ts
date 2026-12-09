import { useCallback, useEffect, useState } from "react";

/** Marca, na sessão do navegador, que o visitante fechou o balão. */
const DISMISSED_STORAGE_KEY = "info3d-assistant-dismissed";
/** Tempo até o balão abrir sozinho na primeira visita da sessão. */
const AUTO_OPEN_DELAY_MS = 4000;

/** O sessionStorage pode falhar (modo privado, cookies bloqueados): nesse caso, não lembra. */
function readIsDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISSED_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function saveIsDismissed(): void {
  try {
    window.sessionStorage.setItem(DISMISSED_STORAGE_KEY, "1");
  } catch {
    // Sem storage, o balão só volta a abrir sozinho na próxima visita.
  }
}

/**
 * Estado do balão de dicas do mascote.
 * Abre sozinho uma vez por sessão; depois que o visitante fecha, só abre com um clique.
 */
export function useAssistantBubble() {
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);

  useEffect(() => {
    // O storage só é lido aqui, no navegador: o HTML do servidor sempre sai com o balão fechado.
    if (readIsDismissed()) return;

    const timeoutId = window.setTimeout(() => {
      // Se o visitante abriu e fechou antes do tempo, respeita a escolha.
      if (!readIsDismissed()) setIsBubbleOpen(true);
    }, AUTO_OPEN_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const openBubble = useCallback(() => setIsBubbleOpen(true), []);

  const closeBubble = useCallback(() => {
    setIsBubbleOpen(false);
    saveIsDismissed();
  }, []);

  return { isBubbleOpen, openBubble, closeBubble };
}
