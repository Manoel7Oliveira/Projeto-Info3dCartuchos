import { cn } from "@/lib/utils";

/** Cores das quatro linhas do teste de bico, na ordem C, M, Y, K. */
const NOZZLE_ROWS = ["fill-cmyk-c", "fill-cmyk-m", "fill-cmyk-y", "fill-ink"] as const;
const NOZZLE_BAR_COUNT = 15;
const NOZZLE_BAR_STEP = 12;
const NOZZLE_ROW_STEP = 18;

const PAPER = { x: 130, y: 206, width: 220, height: 210 } as const;

interface RegistrationMarkProps {
  cx: number;
  cy: number;
}

/** Marca de registro (círculo + cruz), usada pelas gráficas para alinhar a impressão. */
function RegistrationMark({ cx, cy }: RegistrationMarkProps) {
  return (
    <g className="fill-none stroke-ink" strokeWidth={1.25}>
      <circle cx={cx} cy={cy} r={6} />
      <line x1={cx - 11} y1={cy} x2={cx + 11} y2={cy} />
      <line x1={cx} y1={cy - 11} x2={cx} y2={cy + 11} />
    </g>
  );
}

/**
 * Impressora imprimindo uma página de teste.
 * A folha sai uma única vez, ao carregar; com movimento reduzido, já aparece impressa.
 */
export function HeroPrinterArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 440"
      role="img"
      aria-label="Ilustração de uma impressora imprimindo uma página de teste colorida"
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <clipPath id="hero-paper-exit">
          <rect x={0} y={PAPER.y} width={480} height={240} />
        </clipPath>
      </defs>

      {/* Sombra no chão */}
      <ellipse cx={240} cy={428} rx={210} ry={9} className="fill-ink/10" />

      {/* Bandeja de saída */}
      <path
        d="M104 268 H376 L400 424 H80 Z"
        className="fill-brand-tint stroke-ink/30"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Tampa do scanner */}
      <rect x={60} y={68} width={360} height={38} rx={10} className="fill-paper stroke-ink" strokeWidth={3} />
      <rect x={82} y={80} width={210} height={6} rx={3} className="fill-ink/10" />

      {/* Corpo */}
      <rect x={40} y={100} width={400} height={170} rx={16} className="fill-white stroke-ink" strokeWidth={3} />

      {/* Painel */}
      <rect x={322} y={122} width={92} height={44} rx={8} className="fill-ink" />
      <rect x={332} y={131} width={50} height={26} rx={4} className="fill-brand" />
      <circle cx={398} cy={136} r={4.5} className="fill-white/70" />
      <circle cx={398} cy={152} r={4.5} className="fill-white/70" />

      {/* Fenda de saída do papel */}
      <rect x={110} y={200} width={260} height={12} rx={5} className="fill-ink" />

      {/* Folha impressa: recortada na fenda, desliza para fora */}
      <g clipPath="url(#hero-paper-exit)">
        <g className="animate-print-out transform-fill motion-reduce:animate-none">
          <rect
            x={PAPER.x}
            y={PAPER.y}
            width={PAPER.width}
            height={PAPER.height}
            className="fill-white stroke-ink/25"
            strokeWidth={1.5}
          />

          <RegistrationMark cx={150} cy={226} />
          <RegistrationMark cx={330} cy={226} />

          <rect x={170} y={238} width={96} height={8} rx={4} className="fill-ink" />
          <rect x={170} y={252} width={60} height={5} rx={2.5} className="fill-ink/30" />

          {/* Teste de bico: barras em degrau, uma linha por cor */}
          {NOZZLE_ROWS.map((fillClass, rowIndex) => (
            <g key={fillClass} className={fillClass}>
              {Array.from({ length: NOZZLE_BAR_COUNT }, (_, barIndex) => (
                <rect
                  key={barIndex}
                  x={152 + barIndex * NOZZLE_BAR_STEP}
                  y={270 + rowIndex * NOZZLE_ROW_STEP + (barIndex % 2) * 3}
                  width={5}
                  height={10}
                  rx={1}
                />
              ))}
            </g>
          ))}

          {/* Amostras de cor */}
          <rect x={150} y={348} width={22} height={22} className="fill-cmyk-c" />
          <rect x={178} y={348} width={22} height={22} className="fill-cmyk-m" />
          <rect x={206} y={348} width={22} height={22} className="fill-cmyk-y" />
          <rect x={234} y={348} width={22} height={22} className="fill-ink" />

          <rect x={270} y={350} width={60} height={4} rx={2} className="fill-ink/20" />
          <rect x={270} y={359} width={46} height={4} rx={2} className="fill-ink/20" />
          <rect x={270} y={368} width={54} height={4} rx={2} className="fill-ink/20" />

          <RegistrationMark cx={150} cy={396} />
          <RegistrationMark cx={330} cy={396} />
        </g>
      </g>
    </svg>
  );
}
