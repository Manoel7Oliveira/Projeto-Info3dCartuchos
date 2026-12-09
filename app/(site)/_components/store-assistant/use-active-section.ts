import { useEffect, useState } from "react";

/**
 * Faixa fina no meio da tela: a seção que a cruza é a "ativa".
 * Margens negativas encolhem a área observada para 5% da altura da janela.
 */
const CENTER_BAND_ROOT_MARGIN = "-45% 0px -50% 0px";

/**
 * Devolve o id da seção que está no meio da tela.
 * Em trechos sem id (como o menu de serviços), mantém a última seção vista.
 */
export function useActiveSection(sectionIds: readonly string[], fallbackId: string): string {
  const [activeSectionId, setActiveSectionId] = useState(fallbackId);
  // Chave em texto: o efeito não reinicia só porque o array chegou com outra referência.
  const sectionIdsKey = sectionIds.join(",");

  useEffect(() => {
    const sections = sectionIdsKey
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const enteringEntry = entries.find((entry) => entry.isIntersecting);
        if (enteringEntry) setActiveSectionId(enteringEntry.target.id);
      },
      { rootMargin: CENTER_BAND_ROOT_MARGIN },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionIdsKey]);

  return activeSectionId;
}
