const listFormatter = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" });

/** ["Wi-Fi", "USB", "Ethernet"] → "Wi-Fi, USB e Ethernet". */
export function formatList(items: readonly string[]): string {
  return listFormatter.format(items);
}

/** "imprime e copia" → "Imprime e copia". */
export function capitalizeFirst(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
