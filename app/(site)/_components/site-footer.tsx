import { WhatsAppLink } from "@/components/whatsapp-link";
import { formatBrazilianPhone, siteConfig } from "@/lib/site-config";
import { whatsappMessages } from "@/lib/whatsapp";

import { getCurrentYear } from "../_data-access/get-current-year";
import { Logo } from "./logo";

export async function SiteFooter() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[0.9375rem] leading-snug text-white/85">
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
                  className="rounded-sm text-[0.9375rem] text-white/85 outline-none hover:text-white hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-white/60"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">Atendimento</p>
          <p className="mt-3 text-[0.9375rem] text-white/85">
            WhatsApp {formatBrazilianPhone(siteConfig.whatsappNumber)}
          </p>
          <p className="mt-1 text-[0.9375rem] leading-snug text-white/85">
            {siteConfig.address.street}
            <br />
            <span className="whitespace-nowrap">{siteConfig.address.city}</span>
          </p>
          <WhatsAppLink
            message={whatsappMessages.general()}
            variant="inverse"
            size="lg"
            className="mt-4 h-11"
          >
            Chamar no WhatsApp
          </WhatsAppLink>
        </div>
      </div>

      <div className="border-t border-white/20">
        <p className="mx-auto max-w-6xl px-4 py-6 pr-40 text-xs leading-relaxed text-white/85 sm:px-6 sm:pr-48">
          © {currentYear} {siteConfig.name}. Epson, HP, Brother, Canon e Kyocera são marcas
          registradas de seus respectivos fabricantes.
        </p>
      </div>
    </footer>
  );
}
