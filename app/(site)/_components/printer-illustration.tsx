import { cn } from "@/lib/utils";
import type { PrinterTechnology } from "@/types/printer";

interface PrinterIllustrationProps {
  technology: PrinterTechnology;
  className?: string;
}

/** Multifuncional tanque de tinta: corpo baixo e tanques coloridos na frente. */
function InkTankPrinter() {
  return (
    <>
      <rect x={24} y={40} width={152} height={14} rx={4} className="fill-paper stroke-ink" strokeWidth={2} />
      <rect x={18} y={52} width={164} height={66} rx={8} className="fill-white stroke-ink" strokeWidth={2} />
      <rect x={28} y={60} width={26} height={10} rx={2} className="fill-ink" />
      <circle cx={62} cy={65} r={2.5} className="fill-brand" />
      <rect x={46} y={80} width={96} height={5} rx={2} className="fill-ink" />
      <path d="M54 118 H134 L140 132 H48 Z" className="fill-paper stroke-ink/40" strokeWidth={1.5} />
      <rect x={150} y={64} width={26} height={44} rx={3} className="fill-white stroke-ink" strokeWidth={1.5} />
      <rect x={154} y={72} width={3.5} height={30} rx={1} className="fill-cmyk-c" />
      <rect x={159.5} y={72} width={3.5} height={30} rx={1} className="fill-cmyk-m" />
      <rect x={165} y={72} width={3.5} height={30} rx={1} className="fill-cmyk-y" />
      <rect x={170.5} y={72} width={3.5} height={30} rx={1} className="fill-ink" />
    </>
  );
}

/** Multifuncional laser: corpo alto, alimentador de originais e gaveta de papel. */
function LaserPrinter({ isColor }: { isColor: boolean }) {
  return (
    <>
      <rect x={52} y={14} width={70} height={8} className="fill-white stroke-ink/40" strokeWidth={1.5} />
      <rect x={36} y={20} width={118} height={18} rx={4} className="fill-paper stroke-ink" strokeWidth={2} />
      <rect x={28} y={36} width={144} height={94} rx={7} className="fill-white stroke-ink" strokeWidth={2} />
      <rect x={42} y={48} width={84} height={14} rx={3} className="fill-ink/10" />
      <rect x={52} y={53} width={64} height={4} className="fill-white" />
      <rect x={134} y={46} width={28} height={18} rx={3} className="fill-ink" />
      <rect x={138} y={50} width={14} height={10} rx={1} className="fill-brand" />
      {isColor ? (
        <>
          <circle cx={138} cy={74} r={2.5} className="fill-cmyk-c" />
          <circle cx={145} cy={74} r={2.5} className="fill-cmyk-m" />
          <circle cx={152} cy={74} r={2.5} className="fill-cmyk-y" />
          <circle cx={159} cy={74} r={2.5} className="fill-ink" />
        </>
      ) : null}
      <line x1={28} y1={92} x2={172} y2={92} className="stroke-ink/30" strokeWidth={1.5} />
      <rect x={86} y={104} width={28} height={5} rx={2.5} className="fill-ink/25" />
    </>
  );
}

/** Ilustração genérica por tipo, usada enquanto não houver foto real do modelo. */
export function PrinterIllustration({ technology, className }: PrinterIllustrationProps) {
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" className={cn("h-auto w-full", className)}>
      <ellipse cx={100} cy={140} rx={80} ry={5} className="fill-ink/10" />
      {technology === "tanque-de-tinta" ? (
        <InkTankPrinter />
      ) : (
        <LaserPrinter isColor={technology === "laser-color"} />
      )}
    </svg>
  );
}
