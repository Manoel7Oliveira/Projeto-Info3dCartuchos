import type { Config } from "tailwindcss";

/**
 * Design tokens da marca Info3D Cartuchos.
 * Carregado pelo `app/globals.css` com `@config`.
 * As variáveis semânticas do shadcn (`--primary`, `--ring`…) no globals.css
 * repetem estes mesmos valores: ao mudar uma cor aqui, atualize lá também.
 */
const config = {
  theme: {
    extend: {
      colors: {
        brand: {
          /** Cor principal pedida pela loja. */
          DEFAULT: "rgba(1, 81, 33, 0.85)",
          /** Mesma cor, 100% opaca: hover, links e anel de foco. */
          solid: "#015121",
          /** Verde bem claro para fundos de seção e selos. */
          tint: "#E3EEE7",
        },
        /** Fundo: branco-papel levemente frio. */
        paper: "#F7F9F7",
        /** Texto principal: escuro esverdeado. */
        ink: "#17221B",
        /** Cores de impressão, só para detalhes decorativos (página de teste, logo). */
        cmyk: {
          c: "#00A0DC",
          m: "#D4127F",
          y: "#F7C600",
        },
      },
      keyframes: {
        "print-out": {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(0)" },
        },
      },
      animation: {
        /** A folha sai da impressora em passos, como o avanço de linha real. */
        "print-out": "print-out 2.6s steps(20, end) 0.4s both",
      },
    },
  },
} satisfies Config;

export default config;
