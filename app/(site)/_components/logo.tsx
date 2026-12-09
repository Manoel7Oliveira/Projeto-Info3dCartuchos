import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

interface LogoProps {
  /** "onBrand" sobre o fundo verde do cabeçalho; "onPaper" sobre fundo claro. */
  tone?: "onBrand" | "onPaper";
  className?: string;
}

/** Marca da loja: quatro quadrados CMYK + nome. */
export function Logo({ tone = "onPaper", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span aria-hidden="true" className="grid size-6 shrink-0 grid-cols-2 gap-0.5">
        <span className="rounded-[2px] bg-cmyk-c" />
        <span className="rounded-[2px] bg-cmyk-m" />
        <span className="rounded-[2px] bg-cmyk-y" />
        <span className={cn("rounded-[2px]", tone === "onBrand" ? "bg-white" : "bg-ink")} />
      </span>
      <span className="font-heading text-lg leading-none font-bold tracking-tight whitespace-nowrap font-stretch-expanded">
        {siteConfig.name}
      </span>
    </span>
  );
}
