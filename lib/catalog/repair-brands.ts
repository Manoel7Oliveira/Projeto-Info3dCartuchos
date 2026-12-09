import type { RepairBrand } from "@/types/printer";

/**
 * EDITÁVEL: marcas e linhas de impressoras que a loja conserta.
 */
export const REPAIR_BRANDS: RepairBrand[] = [
  { brand: "Epson", lines: ["EcoTank (série L)", "WorkForce", "Matriciais LX e FX"] },
  { brand: "HP", lines: ["DeskJet", "Smart Tank", "OfficeJet", "LaserJet"] },
  { brand: "Brother", lines: ["DCP", "MFC", "HL"] },
  { brand: "Canon", lines: ["PIXMA", "MegaTank (série G)", "imageCLASS"] },
  { brand: "Kyocera", lines: ["ECOSYS", "TASKalfa"] },
];

/**
 * EDITÁVEL: problemas mais comuns que a loja resolve.
 */
export const REPAIR_PROBLEMS: string[] = [
  "Não puxa o papel ou puxa várias folhas juntas",
  "Papel atolando",
  "Impressão falhando, com listras ou cores trocadas",
  "Cabeçote entupido: limpeza e desentupimento",
  "Aviso de almofadas cheias: troca e reset",
  "Troca de rolete, fusor e cilindro",
  "Não conecta no Wi-Fi ou na rede",
  "Liga, mas não imprime",
];
