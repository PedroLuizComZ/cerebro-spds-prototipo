import { Check, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Card, PageHeader } from '@/components/ui/kit';
import { FUTURE_MODULES } from '@/data/mock';

export function generateStaticParams() {
  return FUTURE_MODULES.map((m) => ({ slug: m.slug }));
}

export default async function FutureModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = FUTURE_MODULES.find((m) => m.slug === slug);
  if (!module) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Próximo módulo" title={module.name} subtitle={module.summary} />
      <Card>
        <div className="mb-3 flex items-center gap-2 text-sm text-[var(--color-warning)]">
          <Clock size={16} aria-hidden="true" /> Em breve — depois que o Marketing estiver rodando
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          {module.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      </Card>
      <p className="mt-4 text-sm text-text-muted">
        Vai usar o mesmo núcleo do Cérebro SPDS: o mesmo login e permissões, o mesmo gerenciador de IA (modelos e
        orçamento) e o mesmo &quot;cérebro&quot; do grupo. Cada módulo novo sai mais barato que o anterior.
      </p>
    </div>
  );
}
