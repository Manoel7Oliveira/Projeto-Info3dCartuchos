import { getAssistantTips } from "@/lib/assistant-tips";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

import { StoreAssistantWidget } from "./store-assistant-widget";

/**
 * Mascote fixo no canto da tela. Os textos e links são montados aqui, no servidor,
 * e chegam prontos ao componente interativo.
 */
export function StoreAssistant() {
  return (
    <StoreAssistantWidget
      tips={getAssistantTips()}
      whatsappUrl={buildWhatsAppUrl(whatsappMessages.general())}
    />
  );
}
