import Image from "next/image";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { Badge } from "@/components/ui/badge";
import { FUNCTION_LABELS, TECHNOLOGY_LABELS } from "@/lib/catalog/printers";
import { capitalizeFirst, formatList } from "@/lib/format";
import { whatsappMessages } from "@/lib/whatsapp";
import type { Printer, PrinterOffer } from "@/types/printer";

import { PrinterIllustration } from "./printer-illustration";

const OFFER_LABELS: Record<PrinterOffer, string> = {
  aluguel: "Aluguel",
  venda: "Venda",
};

interface SpecRowProps {
  term: string;
  value: string;
}

function SpecRow({ term, value }: SpecRowProps) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-3 py-2">
      <dt className="text-muted-foreground">{term}</dt>
      <dd>{value}</dd>
    </div>
  );
}

/** Ficha técnica de uma impressora do catálogo, com os botões de WhatsApp. */
export function PrinterSheet({ printer }: { printer: Printer }) {
  const fullName = `${printer.brand} ${printer.model}`;
  const isForRent = printer.offers.includes("aluguel");
  const isForSale = printer.offers.includes("venda");
  const functionsText = capitalizeFirst(
    formatList(printer.functions.map((printerFunction) => FUNCTION_LABELS[printerFunction])),
  );

  return (
    <article
      aria-labelledby={`${printer.id}-title`}
      className="flex h-full flex-col overflow-hidden rounded-[3px] border border-border bg-white"
    >
      <div className="relative flex aspect-[16/10] items-center justify-center bg-brand-tint/60 px-10">
        {printer.imageSrc ? (
          <Image
            src={printer.imageSrc}
            alt={fullName}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-6"
          />
        ) : (
          <PrinterIllustration technology={printer.technology} className="max-w-[230px]" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-brand-solid">{printer.brand}</p>
          <ul aria-label="Disponível para" className="flex gap-1.5">
            {printer.offers.map((offer) => (
              <li key={offer}>
                <Badge variant="secondary">{OFFER_LABELS[offer]}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <h3
          id={`${printer.id}-title`}
          className="mt-1 font-heading text-xl leading-tight font-bold tracking-tight font-stretch-expanded"
        >
          {printer.model}
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-snug text-muted-foreground">{printer.idealFor}</p>

        <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
          <SpecRow term="Tipo" value={TECHNOLOGY_LABELS[printer.technology]} />
          <SpecRow term="Funções" value={functionsText} />
          <SpecRow term="Frente e verso" value={printer.hasAutoDuplex ? "Automático" : "Manual"} />
          <SpecRow term="Conexão" value={formatList(printer.connectivity)} />
          <SpecRow term="Valor" value="Sob consulta" />
        </dl>

        <div className="mt-auto flex flex-col gap-2 pt-5">
          {isForRent ? (
            <WhatsAppLink size="lg" message={whatsappMessages.rental(fullName)} className="h-11">
              Consultar aluguel
            </WhatsAppLink>
          ) : null}
          {isForSale ? (
            <WhatsAppLink
              size="lg"
              variant={isForRent ? "outline" : "default"}
              hasIcon={!isForRent}
              message={whatsappMessages.purchase(fullName)}
              className="h-11"
            >
              Consultar compra
            </WhatsAppLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}
