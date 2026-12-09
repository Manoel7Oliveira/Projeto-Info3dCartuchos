import { PRINTERS } from "@/lib/catalog/printers";
import type { Printer } from "@/types/printer";

/**
 * Impressoras exibidas no catálogo (aluguel e venda).
 * Hoje lê o arquivo de catálogo; pode passar a ler de um banco sem mudar a página.
 */
export async function getRentalPrinters(): Promise<Printer[]> {
  return PRINTERS;
}
