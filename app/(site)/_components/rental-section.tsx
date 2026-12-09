import { WhatsAppLink } from "@/components/whatsapp-link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BRANDS } from "@/lib/catalog/printers";
import { whatsappMessages } from "@/lib/whatsapp";
import type { Printer } from "@/types/printer";

import { PrinterSheet } from "./printer-sheet";
import { SectionHeading } from "./section-heading";

const ALL_BRANDS_TAB = "todas";

interface PrinterGroup {
  value: string;
  label: string;
  printers: Printer[];
}

/** Agrupa o catálogo por marca, na ordem de BRANDS, pulando marcas sem impressoras. */
function groupByBrand(printers: Printer[]): PrinterGroup[] {
  const brandGroups = BRANDS.map((brand) => ({
    value: brand.toLowerCase(),
    label: brand,
    printers: printers.filter((printer) => printer.brand === brand),
  })).filter((group) => group.printers.length > 0);

  return [{ value: ALL_BRANDS_TAB, label: "Todas", printers }, ...brandGroups];
}

/** Catálogo de impressoras para alugar (e comprar), com filtro por marca. */
export function RentalSection({ printers }: { printers: Printer[] }) {
  const groups = groupByBrand(printers);

  return (
    <section id="aluguel" aria-labelledby="aluguel-title" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="aluguel-title"
            title="Impressoras para alugar"
            description="Modelos para casa, escritório e empresa. Vários também estão à venda. Escolha a marca e peça o valor pelo WhatsApp."
          />
          <WhatsAppLink
            variant="outline"
            size="lg"
            message={whatsappMessages.rentalGeneral()}
            className="h-11 self-start lg:self-auto"
          >
            Ajuda para escolher
          </WhatsAppLink>
        </div>

        <Tabs defaultValue={ALL_BRANDS_TAB} className="mt-10 gap-8">
          <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <TabsList
              aria-label="Filtrar impressoras por marca"
              className="gap-1 rounded-lg border border-border bg-white p-1 group-data-horizontal/tabs:h-auto"
            >
              {groups.map((group) => (
                <TabsTrigger
                  key={group.value}
                  value={group.value}
                  className="h-10 flex-none px-4 text-[0.9375rem] text-ink/75 hover:text-ink data-active:bg-brand data-active:text-white data-active:shadow-none"
                >
                  {group.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {groups.map((group) => (
            <TabsContent key={group.value} value={group.value}>
              <p className="mb-4 text-sm text-muted-foreground sm:hidden">
                {group.printers.length} {group.printers.length === 1 ? "modelo" : "modelos"}.
                Deslize para o lado para ver todos.
              </p>
              {/* No celular, as fichas rolam na horizontal; a partir de sm viram grade.
                  `relative` mantém os textos sr-only (absolutos) dentro da área de rolagem. */}
              <ul className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
                {group.printers.map((printer) => (
                  <li key={printer.id} className="w-[85%] shrink-0 snap-start sm:w-auto">
                    <PrinterSheet printer={printer} />
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
