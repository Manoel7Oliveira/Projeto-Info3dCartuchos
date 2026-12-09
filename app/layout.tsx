import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import { siteConfig } from "@/lib/site-config";

import "./globals.css";

/** Archivo variável: largura expandida nos títulos, normal no corpo. */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} | Venda, aluguel e conserto de impressoras`;

export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "conserto de impressora",
    "aluguel de impressora",
    "venda de impressora",
    "manutenção de impressora",
    "Epson",
    "HP",
    "Brother",
    "Canon",
    "Kyocera",
    "cartuchos",
    "toner",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#015121",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      {/* Extensões do navegador (ex.: ColorZilla) injetam atributos no <body> antes da hidratação.
          suppressHydrationWarning vale só para os atributos do próprio body; os filhos seguem validados. */}
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}
