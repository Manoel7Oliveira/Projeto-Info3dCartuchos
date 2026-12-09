import type { Brand } from "@/types/printer";

import { siteConfig } from "./site-config";

/**
 * Monta o link "clique para conversar" do WhatsApp.
 * A mensagem chega já digitada na conversa com a loja.
 */
export function buildWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}

/** Mensagens prontas, uma para cada ponto de contato do site. */
export const whatsappMessages = {
  general: () => `Olá! Vim pelo site da ${siteConfig.name} e gostaria de atendimento.`,
  rentalGeneral: () => "Olá! Quero saber sobre aluguel de impressoras.",
  rental: (printerName: string) => `Olá! Quero saber sobre o aluguel da ${printerName}.`,
  purchase: (printerName: string) => `Olá! Quero saber sobre a compra da ${printerName}.`,
  repair: (brand?: Brand) =>
    brand
      ? `Olá! Preciso de conserto para minha impressora ${brand}.`
      : "Olá! Minha impressora precisa de conserto.",
  repairOtherProblem: () =>
    "Olá! Minha impressora está com um problema e quero um orçamento. O problema é: ",
  sales: () => "Olá! Quero saber quais impressoras e suprimentos vocês têm à venda.",
} as const;
