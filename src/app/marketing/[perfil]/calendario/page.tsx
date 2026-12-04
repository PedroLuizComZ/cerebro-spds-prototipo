'use client';

import { ChevronLeft, ChevronRight, Sparkles, TriangleAlert, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Button, ButtonLink, Card, CardTitle, PageHeader, StatusBadge } from '@/components/ui/kit';
import { Channel, PieceStatus, STATUS_LABEL, TODAY, company, piecesOf } from '@/data/mock';
import { useProfile } from '@/lib/use-profile';
import { cn } from '@/lib/cn';

const WEEKDAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const FIRST_WEEKDAY_OFFSET = 1; // 1º de dezembro de 2026 é terça
const DAYS = 31;

const GAPS: Readonly<Record<string, readonly string[]>> = {
  instituto: ['Estomatologia (19/12): só 3 de 10 divulgações prontas. Faltam a lista VIP e o pós-curso.', 'Dias 23 a 31: só 1 peça — recesso planejado?'],
  clinica: ['Nenhum post entre 23 e 31/12.', 'Sem conteúdo de equipe desde o dia 4.'],
  default: ['Menos de 1 post por semana neste mês.', 'Nenhum vídeo planejado.'],
};

export default function CalendarPage() {
  const profile = useProfile();
  const all = piecesOf(profile.id);
  const base = `/marketing/${profile.id}`;
  const [selected, setSelected] = useState<Channel | 'todos'>('todos');
  const [view, setView] = useState<'mes' | 'lista'>('mes');

  const pieces = useMemo(() => all.filter((p) => selected === 'todos' || p.channel === selected), [all, selected]);

  const counts = all.reduce<Record<PieceStatus, number>>(
    (acc, p) => ({ ...acc, [p.status]: (acc[p.status] ?? 0) + 1 }),
    { rascunho: 0, 'em aprovação': 0, aprovado: 0, publicado: 0, ajustar: 0 },
  );

  const cells = Array.from({ length: FIRST_WEEKDAY_OFFSET + DAYS }, (_, i) =>
    i < FIRST_WEEKDAY_OFFSET ? null : i - FIRST_WEEKDAY_OFFSET + 1,
  );

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow={profile.name}
        title="Calendário editorial"
        subtitle="O plano do mês é aprovado de uma vez; peças extras vão para aprovação uma a uma."
        actions={
          <>
            <ButtonLink href={`${base}/planejar`}>
              <Wand2 size={16} aria-hidden="true" /> Planejar janeiro com IA
            </ButtonLink>
            <ButtonLink href={`${base}/pecas/nova`} variant="primary">
              <Sparkles size={16} aria-hidden="true" /> Nova peça
            </ButtonLink>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Mês anterior" className="touch-target flex items-center justify-center rounded-md border border-border">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className="min-w-36 text-center leading-tight">
            <span className="block font-medium">Dezembro 2026</span>
            <span className="block text-xs text-text-muted">próximo mês · hoje é {TODAY.short}</span>
          </span>
          <button type="button" aria-label="Próximo mês" className="touch-target flex items-center justify-center rounded-md border border-border">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por canal">
          <FilterPill active={selected === 'todos'} onClick={() => setSelected('todos')}>
            Todos os canais
          </FilterPill>
          {profile.channels.map((ch) => (
            <FilterPill key={ch} active={selected === ch} onClick={() => setSelected(ch)}>
              {ch}
            </FilterPill>
          ))}
        </div>
        <div className="flex rounded-md border border-border p-0.5 text-sm">
          {(['mes', 'lista'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={cn('rounded px-3 py-1.5', view === v ? 'bg-accent text-accent-contrast' : 'text-text-muted')}
            >
              {v === 'mes' ? 'Mês' : 'Lista'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_280px]">
        {view === 'mes' ? (
          <div className="overflow-x-auto">
            <div className="grid min-w-[760px] grid-cols-7 overflow-hidden rounded-lg border border-border">
              {WEEKDAYS.map((d) => (
                <div key={d} className="border-b border-border bg-surface-raised px-2 py-1.5 text-xs font-medium text-text-muted">
                  {d}
                </div>
              ))}
              {cells.map((day, i) => (
                <div key={i} className={cn('min-h-28 border-r border-b border-border p-1.5', (i + 1) % 7 === 0 && 'border-r-0', !day && 'bg-surface-raised/50')}>
                  {day && (
                    <>
                      <div className="mb-1 text-xs text-text-muted">{day}</div>
                      <div className="flex flex-col gap-1">
                        {pieces
                          .filter((p) => p.day === day)
                          .map((p) => {
                            const c = company(p.company);
                            return (
                              <Link
                                key={p.id}
                                href={`${base}/pecas/${p.id}`}
                                title={`${c.short} · ${p.format} · ${STATUS_LABEL[p.status]}`}
                                className="block rounded px-1.5 py-1 text-[11px] leading-tight hover:ring-1 hover:ring-accent"
                                style={{ background: `color-mix(in srgb, ${c.color} 18%, transparent)`, borderLeft: `3px solid ${c.color}` }}
                              >
                                <span className="block truncate font-medium">{p.title}</span>
                                <span className="flex items-center gap-1 text-text-muted">
                                  {p.format}
                                  <StatusDot status={p.status} />
                                  {!p.inMonthPlan && <span className="text-[var(--color-warning)]">extra</span>}
                                </span>
                              </Link>
                            );
                          })}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Card className="p-0">
            <ul className="divide-y divide-border">
              {[...pieces].sort((a, b) => a.day - b.day).map((p) => (
                <li key={p.id}>
                  <Link href={`${base}/pecas/${p.id}`} className="flex flex-wrap items-center gap-3 px-4 py-3 hover:bg-surface">
                    <span className="w-12 text-sm text-text-muted">{String(p.day).padStart(2, '0')}/12</span>
                    <span className="min-w-48 flex-1 text-sm font-medium">{p.title}</span>
                    <span className="text-xs text-text-muted">{p.format} · {p.channel}</span>
                    <StatusBadge status={p.status} />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <div className="flex flex-col gap-4">
          <Card>
            <CardTitle aside={<span className="text-sm font-medium">{all.length} peças</span>}>Dezembro em números</CardTitle>
            <ul className="flex flex-col gap-2 text-sm">
              {(Object.keys(counts) as PieceStatus[]).filter((s) => counts[s] > 0).map((s) => (
                <li key={s} className="flex items-center justify-between">
                  <StatusBadge status={s} />
                  <span className="font-medium">{counts[s]}</span>
                </li>
              ))}
            </ul>
            {all.some((p) => !p.inMonthPlan) && (
              <p className="mt-2 text-xs text-text-muted">Inclui {all.filter((p) => !p.inMonthPlan).length} peça(s) extra(s), fora do plano.</p>
            )}
            <div className="mt-4">
              <ButtonLink href={`/aprovacoes?marca=${profile.id}`} variant="primary">Ver aprovação do mês</ButtonLink>
            </div>
          </Card>
          <Card>
            <CardTitle>O que está faltando</CardTitle>
            <ul className="flex flex-col gap-3 text-sm">
              {(GAPS[profile.id] ?? GAPS.default)!.map((g) => <Gap key={g}>{g}</Gap>)}
            </ul>
            <div className="mt-3">
              <Button>
                <Wand2 size={16} aria-hidden="true" /> Sugerir peças para completar
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function FilterPill({ active, onClick, children, color }: { active: boolean; onClick: () => void; children: React.ReactNode; color?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs',
        active ? 'border-accent bg-accent text-accent-contrast' : 'border-border text-text-muted hover:text-text',
      )}
    >
      {color && <span className="size-2 rounded-full" style={{ background: color }} aria-hidden="true" />}
      {children}
    </button>
  );
}

const DOT: Readonly<Record<PieceStatus, string>> = {
  rascunho: 'bg-text-muted',
  'em aprovação': 'bg-[var(--color-warning)]',
  aprovado: 'bg-accent',
  publicado: 'bg-success',
  ajustar: 'bg-danger',
};

function StatusDot({ status }: { status: PieceStatus }) {
  return <span className={cn('inline-block size-1.5 rounded-full', DOT[status])} aria-label={STATUS_LABEL[status]} />;
}

function Gap({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <TriangleAlert size={16} className="mt-0.5 shrink-0 text-[var(--color-warning)]" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}
