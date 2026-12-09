import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type WhatsAppLinkProps = Omit<ComponentProps<"a">, "href" | "target" | "rel"> &
  VariantProps<typeof buttonVariants> & {
    /** Mensagem que chega já digitada na conversa. */
    message?: string;
    /** Mostra o glifo do WhatsApp antes do texto. */
    hasIcon?: boolean;
    children: ReactNode;
  };

/**
 * Botão/link que abre a conversa com a loja no WhatsApp, em nova aba.
 * Use em qualquer ponto de contato do site.
 */
export function WhatsAppLink({
  message,
  hasIcon = true,
  variant = "default",
  size = "xl",
  className,
  children,
  ...props
}: WhatsAppLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" {...props}>
        {hasIcon ? <WhatsAppIcon data-icon="inline-start" /> : null}
        {children}
        <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
      </a>
    </Button>
  );
}
