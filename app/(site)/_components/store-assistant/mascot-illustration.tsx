import logoImage from "@/public/brand/logo-info3d.png";
import { cn } from "@/lib/utils";

/** Fundo redondo atrás do mascote; abaixo do centro, o corpo é cortado por ele. */
const BACKDROP = { cx: 60, cy: 80, r: 50 } as const;

/**
 * Cotovelo do braço que acena: o antebraço gira em torno deste ponto.
 * Se mudar, atualize também a classe `origin-[102px_90px]` (o Tailwind só lê classes literais).
 */
const ELBOW = { x: 102, y: 90 } as const;

/** Logo no peito da camiseta, na proporção do arquivo. */
const CHEST_LOGO_WIDTH = 30;
const CHEST_LOGO_HEIGHT = Math.round((logoImage.height * CHEST_LOGO_WIDTH) / logoImage.width);

interface MascotIllustrationProps {
  /** Liga o aceno (três vezes) — usado quando o balão de dicas abre. */
  isWaving: boolean;
  className?: string;
}

/**
 * Atendente da loja com headset e a camiseta verde com a logo.
 * Decorativo: quem dá nome ao botão é o componente que o envolve.
 * A cabeça e a mão passam um pouco da borda do círculo, como um adesivo.
 */
export function MascotIllustration({ isWaving, className }: MascotIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 132"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-full overflow-visible", className)}
    >
      <defs>
        <clipPath id="mascot-clip">
          <rect x={0} y={0} width={120} height={BACKDROP.cy} />
          <circle cx={BACKDROP.cx} cy={BACKDROP.cy} r={BACKDROP.r} />
        </clipPath>
      </defs>

      <circle
        cx={BACKDROP.cx}
        cy={BACKDROP.cy}
        r={BACKDROP.r}
        className="fill-brand-tint stroke-white"
        strokeWidth={3}
      />

      <g clipPath="url(#mascot-clip)">
        <g className="animate-mascot-bob motion-reduce:animate-none">
          {/* Pescoço */}
          <rect x={53} y={72} width={14} height={20} rx={4} className="fill-mascot-skin" />

          {/* Camiseta da loja */}
          <path d="M20 134 C20 102 36 88 60 88 C84 88 100 102 100 134 Z" className="fill-brand-solid" />
          <path
            d="M51 91.5 Q60 98 69 91.5"
            className="fill-none stroke-ink/35"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <image
            href={logoImage.src}
            x={BACKDROP.cx - CHEST_LOGO_WIDTH / 2}
            y={98}
            width={CHEST_LOGO_WIDTH}
            height={CHEST_LOGO_HEIGHT}
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Cabeça */}
          <circle cx={60} cy={56} r={23} className="fill-mascot-skin" />
          <path
            d="M37 55 C35 38 46 30 60 30 C75 30 86 38 83 54 C78 46 70 42 62 43 C54 41 44 46 37 55 Z"
            className="fill-mascot-hair"
          />

          {/* Sobrancelhas */}
          <g className="fill-none stroke-mascot-hair" strokeWidth={2} strokeLinecap="round">
            <path d="M46 49 Q51 46.5 55 48.5" />
            <path d="M65 48.5 Q69 46.5 74 49" />
          </g>

          {/* Olhos: piscam juntos, encolhendo no próprio centro */}
          <g className="origin-center animate-mascot-blink transform-fill motion-reduce:animate-none">
            <ellipse cx={51} cy={56} rx={2.8} ry={3.4} className="fill-ink" />
            <ellipse cx={69} cy={56} rx={2.8} ry={3.4} className="fill-ink" />
            <circle cx={52} cy={54.8} r={0.9} className="fill-white" />
            <circle cx={70} cy={54.8} r={0.9} className="fill-white" />
          </g>

          {/* Bochechas e sorriso */}
          <circle cx={45} cy={63} r={3.5} className="fill-mascot-cheek/50" />
          <circle cx={75} cy={63} r={3.5} className="fill-mascot-cheek/50" />
          <path d="M53.5 65 Q60 73.5 66.5 65 Z" className="fill-mascot-mouth" />

          {/* Headset */}
          <path
            d="M36 58 C34 20 86 20 84 58"
            className="fill-none stroke-ink"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <rect x={31} y={51} width={10} height={15} rx={4} className="fill-ink" />
          <rect x={79} y={51} width={10} height={15} rx={4} className="fill-ink" />
          <rect x={33} y={55} width={6} height={7} rx={2} className="fill-brand-solid" />
          <rect x={81} y={55} width={6} height={7} rx={2} className="fill-brand-solid" />
          <path
            d="M36 65 C37 75 43 79 52 78"
            className="fill-none stroke-ink"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <circle cx={53} cy={78} r={2.8} className="fill-cmyk-m" />

          {/* Braço que acena: braço fixo, antebraço e mão giram no cotovelo */}
          <path
            d={`M88 100 L${ELBOW.x} ${ELBOW.y}`}
            className="fill-none stroke-mascot-skin"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path d="M87 101 L94 94" className="fill-none stroke-brand-solid" strokeWidth={12} strokeLinecap="round" />
          <g
            className={cn(
              "origin-[102px_90px] transform-view motion-reduce:animate-none",
              isWaving && "animate-mascot-wave",
            )}
          >
            <path
              d={`M${ELBOW.x} ${ELBOW.y} L104 68`}
              className="fill-none stroke-mascot-skin"
              strokeWidth={8}
              strokeLinecap="round"
            />
            <circle cx={104} cy={64} r={6.5} className="fill-mascot-skin" />
          </g>
        </g>
      </g>
    </svg>
  );
}
