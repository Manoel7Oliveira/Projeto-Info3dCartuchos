import { PrinterIcon, ShoppingBagIcon, WrenchIcon, type LucideIcon } from "lucide-react";

interface Service {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const SERVICES: Service[] = [
  {
    title: "Aluguel",
    description: "Impressoras laser e tanque de tinta para escritórios, clínicas e escolas.",
    href: "#aluguel",
    icon: PrinterIcon,
  },
  {
    title: "Conserto",
    description: "Manutenção de jato de tinta, tanque de tinta e laser das principais marcas.",
    href: "#conserto",
    icon: WrenchIcon,
  },
  {
    title: "Venda",
    description: "Impressoras novas, cartuchos, toners e tintas para tanque.",
    href: "#venda",
    icon: ShoppingBagIcon,
  },
];

/** Atalhos para os três serviços, logo abaixo do hero. */
export function ServicesSection() {
  return (
    <nav aria-label="Serviços da loja" className="border-y border-border bg-white">
      <ul className="mx-auto grid max-w-6xl divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {SERVICES.map((service) => (
          <li key={service.href}>
            <a
              href={service.href}
              className="flex h-full gap-4 px-4 py-6 outline-none hover:bg-brand-tint focus-visible:bg-brand-tint focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:px-6 md:py-8"
            >
              <service.icon aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-brand-solid" />
              <span>
                <span className="block font-heading text-xl font-bold tracking-tight font-stretch-expanded">
                  {service.title}
                </span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-muted-foreground">
                  {service.description}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
