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
        /** Ilustração do mascote do canto da tela (pele, cabelo, bochechas, boca). */
        mascot: {
          skin: "#EDB98E",
          hair: "#3B2A20",
          cheek: "#F08A7E",
          mouth: "#5B1F1F",
        },
      },
      keyframes: {
        "print-out": {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(0)" },
        },
        "mascot-bob": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-2.5px)" },
        },
        "mascot-blink": {
          "0%, 92%, 100%": { transform: "scaleY(1)" },
          "96%": { transform: "scaleY(0.1)" },
        },
        "mascot-wave": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(18deg)" },
          "75%": { transform: "rotate(-12deg)" },
        },
      },
      animation: {
        /** A folha sai da impressora em passos, como o avanço de linha real. */
        "print-out": "print-out 2.6s steps(20, end) 0.4s both",
        /** Mascote: respiração leve, sempre ligada. */
        "mascot-bob": "mascot-bob 4s ease-in-out infinite",
        /** Mascote: piscada rápida a cada 5 s. */
        "mascot-blink": "mascot-blink 5s ease-in-out infinite",
        /** Mascote: três acenos quando o balão de dicas abre. */
        "mascot-wave": "mascot-wave 0.7s ease-in-out 3",
      },
    },
  },
} satisfies Config;

export default config;
