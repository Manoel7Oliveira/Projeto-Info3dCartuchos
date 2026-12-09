import { WhatsAppLink } from "@/components/whatsapp-link";
import { formatBrazilianPhone, siteConfig } from "@/lib/site-config";
import { whatsappMessages } from "@/lib/whatsapp";

import { getCurrentYear } from "../_data-access/get-current-year";
import { Logo } from "./logo";

export async function SiteFooter() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[0.9375rem] leading-snug text-muted-foreground">
            Venda, aluguel e conserto de impressoras Epson, HP, Brother, Canon e Kyocera.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <p className="text-sm font-semibold">Seções</p>
          <ul className="mt-3 space-y-2">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-sm text-[0.9375rem] text-muted-foreground outline-none hover:text-brand-solid focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">Atendimento</p>
          <p className="mt-3 text-[0.9375rem] text-muted-foreground">
            WhatsApp {formatBrazilianPhone(siteConfig.whatsappNumber)}
          </p>
          <p className="mt-1 text-[0.9375rem] text-muted-foreground">
            {siteConfig.address.street}, {siteConfig.address.city}
          </p>
          <WhatsAppLink
            message={whatsappMessages.general()}
            variant="outline"
            size="lg"
            className="mt-4 h-11"
          >
            Chamar no WhatsApp
          </WhatsAppLink>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-6 pr-24 text-xs leading-relaxed text-muted-foreground sm:px-6 sm:pr-28">
          © {currentYear} {siteConfig.name}. Epson, HP, Brother, Canon e Kyocera são marcas
          registradas de seus respectivos fabricantes.
        </p>
      </div>
    </footer>
  );
}
