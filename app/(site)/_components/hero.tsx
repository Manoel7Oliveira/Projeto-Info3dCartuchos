import { WhatsAppLink } from "@/components/whatsapp-link";
import { Button } from "@/components/ui/button";
import { BRANDS } from "@/lib/catalog/printers";
import { whatsappMessages } from "@/lib/whatsapp";

import { HeroPrinterArt } from "./hero-printer-art";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 md:pt-20 md:pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          <h1
            id="hero-title"
            className="font-heading text-[2.5rem] leading-[1.02] font-extrabold tracking-tight text-balance font-stretch-expanded sm:text-5xl lg:text-[3.75rem]"
          >
            Venda, aluguel e conserto de impressoras
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-pretty text-muted-foreground">
            Impressora parada, precisando de uma para o escritório ou querendo trocar a sua? Fale
            com a gente pelo WhatsApp e receba as opções e os valores.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink message={whatsappMessages.general()}>Chamar no WhatsApp</WhatsAppLink>
            <Button asChild variant="outline" size="xl">
              <a href="#aluguel">Ver impressoras para alugar</a>
            </Button>
          </div>

          <div className="mt-10">
            <p className="text-sm text-muted-foreground">Marcas que atendemos</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 font-heading text-xl font-bold tracking-tight text-ink/75 font-stretch-expanded">
              {BRANDS.map((brand) => (
                <li key={brand}>{brand}</li>
              ))}
            </ul>
          </div>
        </div>

        <HeroPrinterArt className="mx-auto max-w-xs sm:max-w-md lg:max-w-none" />
      </div>
    </section>
  );
}
