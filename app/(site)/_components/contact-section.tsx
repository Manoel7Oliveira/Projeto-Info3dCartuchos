import { ClockIcon, MapPinIcon } from "lucide-react";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { formatBrazilianPhone, getMapsUrl, siteConfig } from "@/lib/site-config";
import { whatsappMessages } from "@/lib/whatsapp";

import { SectionHeading } from "./section-heading";

/** Contato: WhatsApp em destaque, endereço e horário. */
export function ContactSection() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <SectionHeading
            id="contato-title"
            title="Fale com a gente"
            description="O jeito mais rápido de falar com a loja é pelo WhatsApp. Respondemos no horário de atendimento."
          />
          <p className="mt-8 text-sm text-muted-foreground">WhatsApp da loja</p>
          <p className="mt-1 font-heading text-3xl font-extrabold tracking-tight tabular-nums font-stretch-expanded sm:text-4xl">
            {formatBrazilianPhone(siteConfig.whatsappNumber)}
          </p>
          <WhatsAppLink message={whatsappMessages.general()} className="mt-6">
            Chamar no WhatsApp
          </WhatsAppLink>
        </div>

        <dl className="space-y-8 border-t border-border pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
          <div>
            <dt className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPinIcon aria-hidden="true" className="size-4" />
              Endereço
            </dt>
            <dd className="mt-2 text-lg leading-snug">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}
            </dd>
            <dd className="mt-2">
              <a
                href={getMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm text-[0.9375rem] font-semibold text-brand-solid underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Abrir no Google Maps
                <span className="sr-only"> (abre em uma nova aba)</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-sm text-muted-foreground">
              <ClockIcon aria-hidden="true" className="size-4" />
              Horário de atendimento
            </dt>
            {siteConfig.openingHours.map((slot) => (
              <dd key={slot.days} className="mt-2 flex justify-between gap-4 text-lg leading-snug">
                <span>{slot.days}</span>
                <span className="tabular-nums">{slot.hours}</span>
              </dd>
            ))}
          </div>
        </dl>
      </div>
    </section>
  );
}
