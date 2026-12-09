# Info3D Cartuchos

Site da loja Info3D Cartuchos: venda, aluguel e conserto de impressoras Epson, HP, Brother, Canon e Kyocera.
Todos os botões de contato abrem o WhatsApp da loja com uma mensagem já preenchida.

## Como rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run type-check && npm run lint
```

## O que editar

| Arquivo | O que muda |
|---|---|
| `lib/site-config.ts` | Número do WhatsApp, endereço, horário e menu |
| `lib/catalog/printers.ts` | Impressoras do catálogo (aluguel/venda) e fotos |
| `lib/catalog/repair-brands.ts` | Marcas e linhas que a loja conserta e problemas comuns |
| `lib/whatsapp.ts` | Textos das mensagens enviadas pelo WhatsApp |
| `tailwind.config.ts` | Cores da marca (cor principal `rgba(1, 81, 33, 0.85)`) |
| `public/brand/logo-info3d.png` | Logo do cabeçalho e do rodapé (texto branco: usar sobre fundo verde ou escuro) |
| `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` | Ícones da aba e da tela inicial, gerados a partir da logo |

Os arquivos originais da logo e do ícone enviados pela loja ficam em `assets/brand/` (não são publicados no site).

Fotos reais das impressoras: coloque em `public/impressoras/` e preencha `imageSrc` no catálogo.
Sem foto, a ficha usa uma ilustração por tipo de impressora.

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4 e shadcn/ui (Radix).
