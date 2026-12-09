import { getMapsUrl, siteConfig } from "./site-config";
import { buildWhatsAppUrl, whatsappMessages } from "./whatsapp";

/** O que o botão do balão faz: rola até uma seção, abre o WhatsApp ou abre o mapa. */
export type AssistantActionKind = "section" | "whatsapp" | "map";

export interface AssistantTip {
  /** id da seção da página em que a dica aparece. */
  sectionId: string;
  title: string;
  message: string;
  action: {
    kind: AssistantActionKind;
    label: string;
    href: string;
  };
}

/** Lista com pelo menos uma dica: a primeira é a de abertura. */
export type AssistantTips = [AssistantTip, ...AssistantTip[]];

/** "segunda a sexta, 9h às 18h; sábado, 9h às 17h" (sem os dias fechados). */
function formatOpeningHours(): string {
  return siteConfig.openingHours
    .filter((entry) => entry.hours !== "Fechado")
    .map((entry) => `${entry.days.toLowerCase()}, ${entry.hours}`)
    .join("; ");
}

/**
 * Dicas do mascote, uma por seção, na ordem da página.
 * EDITE AQUI os textos do balão. A primeira dica é a de abertura.
 */
export function getAssistantTips(): AssistantTips {
  return [
    {
      sectionId: "inicio",
      title: "Oi! Posso ajudar?",
      message: "Aqui você aluga, compra ou conserta sua impressora. Comece pelo catálogo.",
      action: { kind: "section", label: "Ver impressoras", href: "#aluguel" },
    },
    {
      sectionId: "aluguel",
      title: "Como usar o catálogo",
      message:
        "Filtre pela marca nas abas. Em cada modelo, toque em Consultar aluguel ou Consultar compra: a mensagem já chega pronta no WhatsApp.",
      action: {
        kind: "whatsapp",
        label: "Ajuda para escolher",
        href: buildWhatsAppUrl(whatsappMessages.rentalGeneral()),
      },
    },
    {
      sectionId: "conserto",
      title: "Impressora com defeito?",
      message:
        "Escolha a marca para pedir orçamento. Se o problema não estiver na lista, descreva pelo WhatsApp.",
      action: {
        kind: "whatsapp",
        label: "Descrever o problema",
        href: buildWhatsAppUrl(whatsappMessages.repairOtherProblem()),
      },
    },
    {
      sectionId: "venda",
      title: "Quer comprar?",
      message: "Temos impressoras e suprimentos à venda. Pergunte o que está disponível hoje.",
      action: {
        kind: "whatsapp",
        label: "Ver o que tem à venda",
        href: buildWhatsAppUrl(whatsappMessages.sales()),
      },
    },
    {
      sectionId: "contato",
      title: "Venha até a loja",
      message: `Estamos na ${siteConfig.address.street}. Horário: ${formatOpeningHours()}.`,
      action: { kind: "map", label: "Abrir no mapa", href: getMapsUrl() },
    },
  ];
}
