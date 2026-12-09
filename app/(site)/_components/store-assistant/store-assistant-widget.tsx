"use client";

import { useId, useRef, type KeyboardEvent } from "react";

import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import type { AssistantTips } from "@/lib/assistant-tips";

import { MascotIllustration } from "./mascot-illustration";
import { SpeechBubble } from "./speech-bubble";
import { useActiveSection } from "./use-active-section";
import { useAssistantBubble } from "./use-assistant-bubble";

interface StoreAssistantWidgetProps {
  /** Dicas por seção; a primeira é a de abertura. */
  tips: AssistantTips;
  /** Link do WhatsApp com a mensagem geral de atendimento. */
  whatsappUrl: string;
}

/**
 * Canto inferior direito: mascote da loja com balão de dicas e o atalho do WhatsApp.
 * A dica acompanha a seção que está no meio da tela.
 */
export function StoreAssistantWidget({ tips, whatsappUrl }: StoreAssistantWidgetProps) {
  const bubbleId = useId();
  const mascotButtonRef = useRef<HTMLButtonElement>(null);
  const { isBubbleOpen, openBubble, closeBubble } = useAssistantBubble();

  const [openingTip] = tips;
  const activeSectionId = useActiveSection(
    tips.map((tip) => tip.sectionId),
    openingTip.sectionId,
  );
  const activeTip = tips.find((tip) => tip.sectionId === activeSectionId) ?? openingTip;

  function handleCloseBubble() {
    closeBubble();
    // O balão some com o foco dentro dele: devolve o foco ao mascote.
    mascotButtonRef.current?.focus();
  }

  function handleToggleBubble() {
    if (isBubbleOpen) {
      closeBubble();
    } else {
      openBubble();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && isBubbleOpen) handleCloseBubble();
  }

  return (
    <div
      onKeyDown={handleKeyDown}
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      <SpeechBubble
        id={bubbleId}
        tip={activeTip}
        isOpen={isBubbleOpen}
        onClose={handleCloseBubble}
      />

      <div className="flex items-end gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar com a loja no WhatsApp (abre em uma nova aba)"
          className="mb-1 flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 shadow-ink/20 ring-paper transition-colors outline-none hover:bg-brand-solid focus-visible:ring-brand-solid sm:size-14"
        >
          <WhatsAppIcon className="size-6 sm:size-7" />
        </a>

        <button
          ref={mascotButtonRef}
          type="button"
          onClick={handleToggleBubble}
          aria-label="Dicas da loja"
          aria-expanded={isBubbleOpen}
          aria-controls={bubbleId}
          className="w-20 rounded-full drop-shadow-md transition-transform outline-none hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:w-24"
        >
          <MascotIllustration isWaving={isBubbleOpen} />
        </button>
      </div>
    </div>
  );
}
