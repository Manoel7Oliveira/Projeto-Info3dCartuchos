import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Id do título, usado no aria-labelledby da seção. */
  id: string;
  title: string;
  description?: string;
  /** "inverse" para seções com fundo verde. */
  tone?: "default" | "inverse";
  className?: string;
}

/** Título (h2) + texto de apoio, padrão de todas as seções. */
export function SectionHeading({
  id,
  title,
  description,
  tone = "default",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className="font-heading text-3xl leading-[1.1] font-bold tracking-tight text-balance font-stretch-expanded sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed text-pretty",
            tone === "inverse" ? "text-white/90" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
