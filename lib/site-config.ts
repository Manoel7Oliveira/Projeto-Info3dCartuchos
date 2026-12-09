/**
 * Dados da loja usados em todo o site.
 * EDITE AQUI: número do WhatsApp, endereço e horário de atendimento.
 */
export const siteConfig = {
  name: "Info3D Cartuchos",
  description:
    "Venda, aluguel e conserto de impressoras Epson, HP, Brother, Canon e Kyocera. Fale com a Info3D Cartuchos pelo WhatsApp.",

  /**
   * Número do WhatsApp no formato internacional, só dígitos:
   * 55 (Brasil) + DDD + número. Ex.: "5511987654321".
   * TODO: trocar pelo número real da loja.
   */
  whatsappNumber: "5511999999999",

  /** TODO: trocar pelo endereço real da loja. */
  address: {
    street: "Rua Exemplo, 123 – Centro",
    city: "Sua Cidade – UF",
  },

  /** TODO: conferir o horário de atendimento. */
  openingHours: [
    { days: "Segunda a sexta", hours: "8h às 18h" },
    { days: "Sábado", hours: "8h às 12h" },
  ],

  navigation: [
    { label: "Aluguel", href: "#aluguel" },
    { label: "Conserto", href: "#conserto" },
    { label: "Venda", href: "#venda" },
    { label: "Contato", href: "#contato" },
  ],
} as const;

/** "5511999999999" → "(11) 99999-9999". */
export function formatBrazilianPhone(internationalNumber: string): string {
  const digits = internationalNumber.replace(/\D/g, "").replace(/^55/, "");
  const areaCode = digits.slice(0, 2);
  const localNumber = digits.slice(2);
  const splitAt = localNumber.length - 4;

  return `(${areaCode}) ${localNumber.slice(0, splitAt)}-${localNumber.slice(splitAt)}`;
}

/** Link do Google Maps para o endereço da loja. */
export function getMapsUrl(): string {
  const query = `${siteConfig.address.street}, ${siteConfig.address.city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
