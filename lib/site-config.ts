/**
 * Dados da loja usados em todo o site.
 * EDITE AQUI: número do WhatsApp, endereço e horário de atendimento.
 */
export const siteConfig = {
  name: "Info3D Cartuchos",
  description:
    "Venda, aluguel e conserto de impressoras Epson, HP, Brother, Canon e Kyocera em Piabetá, Magé – RJ. Fale com a Info3D Cartuchos pelo WhatsApp.",

  /**
   * Número do WhatsApp no formato internacional, só dígitos:
   * 55 (Brasil) + DDD + número.
   */
  whatsappNumber: "5521985285092",

  address: {
    street: "Rua Brasil, 196 – Piabetá",
    city: "Magé – RJ, CEP 25931-778",
    /** Busca usada no link "Abrir no Google Maps": abre a ficha da loja. */
    mapsQuery: "Info 3D Cartuchos - Piabetá, R. Brasil, 196 - Piabetá, Magé - RJ",
  },

  /** Conforme a ficha da loja no Google. */
  openingHours: [
    { days: "Segunda a sexta", hours: "9h às 18h" },
    { days: "Sábado", hours: "9h às 17h" },
    { days: "Domingo", hours: "Fechado" },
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

/** Link do Google Maps para a ficha da loja. */
export function getMapsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.mapsQuery)}`;
}
