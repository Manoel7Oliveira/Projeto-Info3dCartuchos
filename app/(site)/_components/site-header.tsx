import { WhatsAppLink } from "@/components/whatsapp-link";
import { siteConfig } from "@/lib/site-config";
import { whatsappMessages } from "@/lib/whatsapp";

import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

/** Cabeçalho fixo na cor da marca; a transparência de 15% deixa o conteúdo aparecer por trás, desfocado. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-brand text-white backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#inicio"
          className="shrink-0 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-white/60"
        >
          <Logo isAboveTheFold />
          <span className="sr-only"> – voltar ao início</span>
        </a>

        <nav aria-label="Seções do site" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-[0.9375rem] font-medium text-white/90 outline-none hover:bg-white/15 hover:text-white focus-visible:ring-3 focus-visible:ring-white/60"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <WhatsAppLink
            message={whatsappMessages.general()}
            variant="inverse"
            size="lg"
            className="hidden sm:inline-flex"
          >
            Chamar no WhatsApp
          </WhatsAppLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
