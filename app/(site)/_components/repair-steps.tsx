interface RepairStep {
  title: string;
  description: string;
}

const REPAIR_STEPS: RepairStep[] = [
  {
    title: "Chame no WhatsApp",
    description: "Conte a marca, o modelo e o que está acontecendo. Se puder, mande uma foto ou vídeo.",
  },
  {
    title: "Diagnóstico e orçamento",
    description: "Avaliamos a impressora e passamos o valor e o prazo antes de começar.",
  },
  {
    title: "Conserto e teste",
    description: "Fazemos o reparo e imprimimos uma página de teste para conferir.",
  },
  {
    title: "Retirada",
    description: "Avisamos pelo WhatsApp quando a impressora estiver pronta para buscar.",
  },
];

/** As quatro etapas do conserto, em ordem. */
export function RepairSteps() {
  return (
    <div>
      <h3 className="font-heading text-xl font-bold tracking-tight font-stretch-expanded">
        Como funciona o conserto
      </h3>
      <ol className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {REPAIR_STEPS.map((step, index) => (
          <li key={step.title} className="border-t-2 border-brand-solid pt-4">
            <span
              aria-hidden="true"
              className="font-heading text-4xl leading-none font-extrabold text-brand-solid font-stretch-expanded"
            >
              {index + 1}
            </span>
            <p className="mt-3 font-semibold">{step.title}</p>
            <p className="mt-1 text-[0.9375rem] leading-snug text-ink/75">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
