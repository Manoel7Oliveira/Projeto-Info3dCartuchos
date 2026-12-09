import { WhatsAppLink } from "@/components/whatsapp-link";
import { whatsappMessages } from "@/lib/whatsapp";

import { SectionHeading } from "./section-heading";

interface ProductLine {
  title: string;
  description: string;
}

/** EDITÁVEL: linhas de produtos à venda. */
const PRODUCT_LINES: ProductLine[] = [
  { title: "Impressoras", description: "Tanque de tinta e laser, para casa e empresa." },
  { title: "Cartuchos", description: "Para as principais impressoras jato de tinta." },
  { title: "Toners", description: "Para impressoras laser preto e branco e coloridas." },
  { title: "Tintas para tanque", description: "Refis para EcoTank, Smart Tank e MegaTank." },
];

/** Venda de impressoras e suprimentos, em faixa na cor da marca. */
export function SalesSection() {
  return (
    <section
      id="venda"
      aria-labelledby="venda-title"
      className="scroll-mt-20 bg-brand py-16 text-white md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            tone="inverse"
            id="venda-title"
            title="Impressoras e suprimentos à venda"
            description="Impressoras novas e os suprimentos das marcas que atendemos. Diga qual impressora você usa e a gente confere o que serve nela."
          />
          <WhatsAppLink variant="inverse" message={whatsappMessages.sales()} className="mt-8">
            Consultar produtos no WhatsApp
          </WhatsAppLink>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-[3px] border border-white/25 bg-white/25 sm:grid-cols-2">
          {PRODUCT_LINES.map((product) => (
            <li key={product.title} className="bg-brand-solid p-5 sm:p-6">
              <p className="font-heading text-lg font-bold tracking-tight font-stretch-expanded">
                {product.title}
              </p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-white/85">{product.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
