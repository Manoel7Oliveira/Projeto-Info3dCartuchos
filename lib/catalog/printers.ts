import type { Brand, Printer, PrinterFunction, PrinterTechnology } from "@/types/printer";

/** Ordem em que as marcas aparecem no site. */
export const BRANDS: readonly Brand[] = ["Epson", "HP", "Brother", "Canon", "Kyocera"];

/**
 * CATÁLOGO EDITÁVEL de impressoras para aluguel e venda.
 *
 * - Para tirar um modelo do site, apague o bloco dele.
 * - Para adicionar, copie um bloco e troque os dados (o `id` não pode repetir).
 * - `offers`: ["aluguel"], ["venda"] ou ["aluguel", "venda"].
 * - Para usar foto real, coloque o arquivo em /public/impressoras e preencha `imageSrc`.
 *
 * Os modelos abaixo são exemplos: confira as especificações e a disponibilidade.
 */
export const PRINTERS: Printer[] = [
  {
    id: "epson-ecotank-l3250",
    brand: "Epson",
    model: "EcoTank L3250",
    technology: "tanque-de-tinta",
    functions: ["imprime", "copia", "digitaliza"],
    connectivity: ["Wi-Fi", "Wi-Fi Direct", "USB"],
    hasAutoDuplex: false,
    idealFor: "Casa e pequenos escritórios que imprimem em cores.",
    offers: ["aluguel", "venda"],
  },
  {
    id: "epson-ecotank-l6270",
    brand: "Epson",
    model: "EcoTank L6270",
    technology: "tanque-de-tinta",
    functions: ["imprime", "copia", "digitaliza"],
    connectivity: ["Wi-Fi", "Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Escritórios com volume médio e alimentador automático de folhas.",
    offers: ["aluguel", "venda"],
  },
  {
    id: "hp-laserjet-pro-m428fdw",
    brand: "HP",
    model: "LaserJet Pro MFP M428fdw",
    technology: "laser-mono",
    functions: ["imprime", "copia", "digitaliza", "fax"],
    connectivity: ["Wi-Fi", "Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Escritórios que imprimem muitos documentos em preto e branco.",
    offers: ["aluguel"],
  },
  {
    id: "hp-color-laserjet-pro-m479fdw",
    brand: "HP",
    model: "Color LaserJet Pro MFP M479fdw",
    technology: "laser-color",
    functions: ["imprime", "copia", "digitaliza", "fax"],
    connectivity: ["Wi-Fi", "Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Empresas que precisam de impressão colorida com rapidez.",
    offers: ["aluguel"],
  },
  {
    id: "hp-smart-tank-584",
    brand: "HP",
    model: "Smart Tank 584",
    technology: "tanque-de-tinta",
    functions: ["imprime", "copia", "digitaliza"],
    connectivity: ["Wi-Fi", "Bluetooth", "USB"],
    hasAutoDuplex: false,
    idealFor: "Casa e home office com baixo custo por página.",
    offers: ["aluguel", "venda"],
  },
  {
    id: "brother-dcp-l5652dn",
    brand: "Brother",
    model: "DCP-L5652DN",
    technology: "laser-mono",
    functions: ["imprime", "copia", "digitaliza"],
    connectivity: ["Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Alto volume em escritórios, escolas e clínicas.",
    offers: ["aluguel"],
  },
  {
    id: "brother-mfc-l2750dw",
    brand: "Brother",
    model: "MFC-L2750DW",
    technology: "laser-mono",
    functions: ["imprime", "copia", "digitaliza", "fax"],
    connectivity: ["Wi-Fi", "Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Pequenas empresas que imprimem em preto e branco todo dia.",
    offers: ["aluguel", "venda"],
  },
  {
    id: "canon-megatank-g4111",
    brand: "Canon",
    model: "MegaTank G4111",
    technology: "tanque-de-tinta",
    functions: ["imprime", "copia", "digitaliza", "fax"],
    connectivity: ["Wi-Fi", "USB"],
    hasAutoDuplex: false,
    idealFor: "Pequenos escritórios que ainda usam fax.",
    offers: ["aluguel", "venda"],
  },
  {
    id: "canon-imageclass-mf445dw",
    brand: "Canon",
    model: "imageCLASS MF445dw",
    technology: "laser-mono",
    functions: ["imprime", "copia", "digitaliza", "fax"],
    connectivity: ["Wi-Fi", "Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Escritórios com várias pessoas imprimindo pela rede.",
    offers: ["aluguel"],
  },
  {
    id: "kyocera-ecosys-m2040dn",
    brand: "Kyocera",
    model: "ECOSYS M2040dn",
    technology: "laser-mono",
    functions: ["imprime", "copia", "digitaliza"],
    connectivity: ["Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Escritórios e escolas que imprimem muito em preto e branco.",
    offers: ["aluguel"],
  },
  {
    id: "kyocera-ecosys-m3655idn",
    brand: "Kyocera",
    model: "ECOSYS M3655idn",
    technology: "laser-mono",
    functions: ["imprime", "copia", "digitaliza"],
    connectivity: ["Ethernet", "USB"],
    hasAutoDuplex: true,
    idealFor: "Empresas com alto volume de impressão e digitalização.",
    offers: ["aluguel"],
  },
];

export const TECHNOLOGY_LABELS: Record<PrinterTechnology, string> = {
  "tanque-de-tinta": "Tanque de tinta colorido",
  "laser-mono": "Laser preto e branco",
  "laser-color": "Laser colorida",
};

export const FUNCTION_LABELS: Record<PrinterFunction, string> = {
  imprime: "imprime",
  copia: "copia",
  digitaliza: "digitaliza",
  fax: "envia fax",
};
