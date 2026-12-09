import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

/** Atalho fixo para o WhatsApp, visível em qualquer ponto da página. */
export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppUrl(whatsappMessages.general())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a loja no WhatsApp (abre em uma nova aba)"
      className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-ink/20 ring-4 ring-paper transition-colors outline-none hover:bg-brand-solid focus-visible:ring-brand-solid sm:right-6 sm:bottom-6 sm:size-16"
    >
      <WhatsAppIcon className="size-7 sm:size-8" />
    </a>
  );
}
