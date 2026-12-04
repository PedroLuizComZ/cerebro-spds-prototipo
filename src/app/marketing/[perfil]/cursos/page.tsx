import { notFound } from 'next/navigation';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { Button, Card, PageHeader, Progress } from '@/components/ui/kit';
import { CADENCE_TARGET, COURSES, cadenceDone } from '@/data/mock';

export default async function CoursesPage({ params }: { params: Promise<{ perfil: string }> }) {
  if ((await params).perfil !== 'instituto') notFound();
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow="Instituto São Paulo Dental Studio"
        title="Cursos presenciais"
        subtitle="Cada curso tem um plano de divulgação: 10 divulgações, por canais diferentes, até a data do curso."
        actions={
          <Button variant="primary">
            <Plus size={16} aria-hidden="true" /> Cadastrar curso
          </Button>
        }
      />
      <div className="grid gap-3">
        {COURSES.map((c) => (
          <Link key={c.slug} href={`/marketing/instituto/cursos/${c.slug}`}>
            <Card className="hover:border-accent">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{c.title}</div>
                  <div className="text-sm text-text-muted">
                    {c.professor} · {c.dates} · {c.price}
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="font-medium">
                    {c.enrolled}/{c.seats} inscritos
                  </div>
                  <div className="text-text-muted">tráfego {c.trafficBudget}</div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Progress value={cadenceDone(c.slug)} max={CADENCE_TARGET} tone={cadenceDone(c.slug) / CADENCE_TARGET < 0.5 ? 'warn' : 'accent'} />
                <span className="shrink-0 text-xs text-text-muted">
                  {cadenceDone(c.slug)} de {CADENCE_TARGET} divulgações prontas
                </span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
