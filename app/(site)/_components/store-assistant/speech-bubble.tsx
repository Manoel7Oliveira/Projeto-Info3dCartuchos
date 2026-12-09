import type { ComponentProps, ComponentType } from "react";
import { ArrowDownIcon, MapPinIcon, XIcon } from "lucide-react";

import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import type { AssistantActionKind, AssistantTip } from "@/lib/assistant-tips";

/** Ícone e aviso para leitor de tela de cada tipo de ação. */
const ACTION_DETAILS: Record<
  AssistantActionKind,
  { Icon: ComponentType<ComponentProps<"svg">>; newTabNotice?: string }
> = {
  section: { Icon: ArrowDownIcon },
  whatsapp: { Icon: WhatsAppIcon, newTabNotice: " (abre o WhatsApp em uma nova aba)" },
  map: { Icon: MapPinIcon, newTabNotice: " (abre o Google Maps em uma nova aba)" },
};

function TipActionLink({ action }: { action: AssistantTip["action"] }) {
  const { Icon, newTabNotice } = ACTION_DETAILS[action.kind];
  const isExternal = newTabNotice !== undefined;

  return (
    <Button asChild size="lg" className="mt-3 h-10">
      <a
        href={action.href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        <Icon data-icon="inline-start" aria-hidden="true" />
        {action.label}
        {newTabNotice ? <span className="sr-only">{newTabNotice}</span> : null}
      </a>
    </Button>
  );
}

interface SpeechBubbleProps {
  /** id usado pelo `aria-controls` do botão do mascote. */
  id: string;
  tip: AssistantTip;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Balão de fala do mascote, com uma dica e uma ação.
 * Fica sempre no HTML (escondido quando fechado) para o `aria-controls` apontar para ele.
 * Não é região "live": a dica muda com a rolagem e não deve interromper o leitor de tela.
 */
export function SpeechBubble({ id, tip, isOpen, onClose }: SpeechBubbleProps) {
  return (
    <section
      id={id}
      aria-label="Dicas da loja"
      hidden={!isOpen}
      className="relative w-[min(18rem,calc(100vw-2rem))] origin-bottom-right animate-in rounded-xl border border-border bg-white p-4 pr-11 shadow-lg shadow-ink/15 duration-200 fade-in zoom-in-95 slide-in-from-bottom-2 motion-reduce:animate-none"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar dicas"
        className="absolute top-2 right-2 grid size-8 place-items-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-ink focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <XIcon className="size-4" aria-hidden="true" />
      </button>

      {/* A key reinicia o fade quando a dica muda com a rolagem. */}
      <div key={tip.sectionId} className="animate-in duration-300 fade-in motion-reduce:animate-none">
        <p className="font-heading text-[0.9375rem] font-bold text-ink">{tip.title}</p>
        <p className="mt-1 text-sm leading-snug text-ink/80">{tip.message}</p>
        <TipActionLink action={tip.action} />
      </div>

      {/* Ponta do balão, apontando para o centro do mascote. */}
      <span
        aria-hidden="true"
        className="absolute right-8 -bottom-2 size-4 rotate-45 border-r border-b border-border bg-white sm:right-10"
      />
    </section>
  );
}
