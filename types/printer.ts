/** Marcas atendidas pela loja. */
export type Brand = "Epson" | "HP" | "Brother" | "Canon" | "Kyocera";

/** Tecnologia de impressão: define a ilustração e o rótulo da ficha. */
export type PrinterTechnology = "tanque-de-tinta" | "laser-mono" | "laser-color";

export type PrinterFunction = "imprime" | "copia" | "digitaliza" | "fax";

/** Como a impressora está disponível na loja. */
export type PrinterOffer = "aluguel" | "venda";

export interface Printer {
  /** Identificador único, em kebab-case. */
  id: string;
  brand: Brand;
  /** Nome do modelo sem a marca, ex.: "EcoTank L3250". */
  model: string;
  technology: PrinterTechnology;
  functions: PrinterFunction[];
  /** Ex.: ["Wi-Fi", "USB"]. */
  connectivity: string[];
  /** true quando imprime frente e verso automaticamente. */
  hasAutoDuplex: boolean;
  /** Para quem a impressora é indicada, em uma frase curta. */
  idealFor: string;
  offers: PrinterOffer[];
  /** Foto real em /public (ex.: "/impressoras/epson-l3250.jpg"). Sem foto, usa a ilustração. */
  imageSrc?: string;
}

export interface RepairBrand {
  brand: Brand;
  /** Linhas/séries de impressoras que a loja conserta. */
  lines: string[];
}

export interface RepairInfo {
  brands: RepairBrand[];
  problems: string[];
}
