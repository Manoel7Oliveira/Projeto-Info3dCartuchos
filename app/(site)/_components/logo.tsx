import Image from "next/image";

import logoImage from "@/public/brand/logo-info3d.png";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

interface LogoProps {
  /** true no cabeçalho: carrega a imagem sem esperar a rolagem. */
  isAboveTheFold?: boolean;
  className?: string;
}

/**
 * Altura de exibição da logo, em px; a largura segue a proporção do arquivo.
 * Mantenha igual à classe h-16 abaixo: o reset do Tailwind aplica `height: auto`
 * em <img>, e sem altura explícita no CSS o Chrome acusa imagem lazy sem dimensões.
 */
const LOGO_HEIGHT = 64;
const LOGO_WIDTH = Math.round((logoImage.width * LOGO_HEIGHT) / logoImage.height);

/**
 * Logo da loja (anel colorido + "INFO 3D" em branco).
 * O texto é branco: use sempre sobre fundo escuro ou verde.
 */
export function Logo({ isAboveTheFold = false, className }: LogoProps) {
  return (
    <Image
      src={logoImage}
      alt={siteConfig.name}
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      loading={isAboveTheFold ? "eager" : "lazy"}
      className={cn("block h-16", className)}
    />
  );
}
