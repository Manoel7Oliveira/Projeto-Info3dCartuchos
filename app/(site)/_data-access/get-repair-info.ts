import { REPAIR_BRANDS, REPAIR_PROBLEMS } from "@/lib/catalog/repair-brands";
import type { RepairInfo } from "@/types/printer";

/** Marcas, linhas atendidas e problemas comuns da seção de conserto. */
export async function getRepairInfo(): Promise<RepairInfo> {
  return { brands: REPAIR_BRANDS, problems: REPAIR_PROBLEMS };
}
