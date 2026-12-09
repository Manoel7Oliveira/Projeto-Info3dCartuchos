import { CheckIcon } from "lucide-react";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { formatList } from "@/lib/format";
import { whatsappMessages } from "@/lib/whatsapp";
import type { RepairInfo } from "@/types/printer";

import { RepairSteps } from "./repair-steps";
import { SectionHeading } from "./section-heading";

/** Marcas e linhas que a loja conserta, problemas comuns e as etapas do serviço. */
export function RepairSection({ brands, problems }: RepairInfo) {
  return (
    <section
      id="conserto"
      aria-labelledby="conserto-title"
      className="scroll-mt-20 bg-brand-tint py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="conserto-title"
            title="Conserto e manutenção"
            description="Consertamos impressoras jato de tinta, tanque de tinta e laser. Primeiro avaliamos e passamos o orçamento; o conserto só começa depois que você aprovar."
          />
          <WhatsAppLink message={whatsappMessages.repair()} className="self-start lg:self-auto">
            Pedir orçamento de conserto
          </WhatsAppLink>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h3 className="font-heading text-xl font-bold tracking-tight font-stretch-expanded">
              Marcas e linhas que consertamos
            </h3>
            <ul className="mt-4 divide-y divide-brand-solid/15 border-y border-brand-solid/15">
              {brands.map(({ brand, lines }) => (
                <li
                  key={brand}
                  className="grid gap-1 py-4 sm:grid-cols-[7.5rem_1fr_auto] sm:items-center sm:gap-6"
                >
                  <span className="font-heading text-xl font-bold tracking-tight font-stretch-expanded">
                    {brand}
                  </span>
                  <span className="text-[0.9375rem] text-ink/80">{formatList(lines)}</span>
                  <WhatsAppLink
                    variant="link"
                    size="sm"
                    hasIcon={false}
                    message={whatsappMessages.repair(brand)}
                    className="h-auto justify-start px-0 text-sm font-semibold text-brand-solid underline underline-offset-4 sm:justify-end"
                  >
                    Orçamento para {brand}
                  </WhatsAppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold tracking-tight font-stretch-expanded">
              Problemas que resolvemos
            </h3>
            <ul className="mt-5 space-y-3">
              {problems.map((problem) => (
                <li key={problem} className="flex gap-3 text-[0.9375rem]">
                  <CheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-solid" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem]">
              Não achou o seu problema?{" "}
              <WhatsAppLink
                variant="link"
                size="sm"
                hasIcon={false}
                message={whatsappMessages.repairOtherProblem()}
                className="h-auto px-0 text-[0.9375rem] font-semibold text-brand-solid underline underline-offset-4"
              >
                Descreva no WhatsApp
              </WhatsAppLink>
            </p>
          </div>
        </div>

        <div className="mt-16">
          <RepairSteps />
        </div>
      </div>
    </section>
  );
}
