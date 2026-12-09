import { MenuIcon } from "lucide-react";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site-config";
import { whatsappMessages } from "@/lib/whatsapp";

/** Menu do celular: abre um painel lateral com as seções e o WhatsApp. */
export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          className="text-white hover:bg-white/15 hover:text-white lg:hidden"
        >
          <MenuIcon className="size-6" />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85%] max-w-sm bg-paper">
        <SheetHeader className="border-b border-border pt-5">
          <SheetTitle className="text-lg font-bold">Menu</SheetTitle>
          <SheetDescription className="sr-only">Seções do site e contato pelo WhatsApp</SheetDescription>
        </SheetHeader>
        <nav aria-label="Seções do site" className="px-2">
          <ul>
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <SheetClose asChild>
                  <a
                    href={item.href}
                    className="block rounded-md px-3 py-3 font-heading text-xl font-bold font-stretch-expanded outline-none hover:bg-brand-tint focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {item.label}
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto p-4">
          <WhatsAppLink message={whatsappMessages.general()} className="w-full">
            Chamar no WhatsApp
          </WhatsAppLink>
        </div>
      </SheetContent>
    </Sheet>
  );
}
