import { cacheLife } from "next/cache";

/**
 * Ano atual para o rodapé.
 * Com Cache Components, ler a data direto no componente quebra o prerender;
 * aqui o valor fica em cache e é renovado diariamente.
 */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
