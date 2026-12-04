'use client';

import { ArrowRight, Calculator, Eye, KeyRound, Plus, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { CountUp } from '@/components/fx/motion';
import { useViewer } from '@/components/viewer';
import { Button, Card, CardTitle, PageHeader, Progress, Tag } from '@/components/ui/kit';
import { AI_CAPABILITIES, BUDGETS, COST_BY_MODULE, COST_BY_PERSON, USD_BRL } from '@/data/mock';
import { cn } from '@/lib/cn';

type Split = 'tipo' | 'cerebro' | 'pessoa';

const brl = (usd: number) => `R$ ${Math.round(usd * USD_BRL).toLocaleString('pt-BR')}`;

export default function AiSettingsPage() {
  const { viewer } = useViewer();
  const canEdit = viewer.platform;
  const spent = BUDGETS.reduce((s, b) => s + b.spent, 0);
  const budget = BUDGETS.reduce((s, b) => s + b.budget, 0);
  const [split, setSplit] = useState<Split>('tipo');
  const rows =
    split === 'tipo'
      ? AI_CAPABILITIES.map((c) => ({ label: c.name, value: c.spent }))
      : split === 'cerebro'
        ? COST_BY_MODULE.map((m) => ({ label: m.soon ? `${m.label} (em breve)` : m.label, value: m.value }))
        : COST_BY_PERSON;
  const max = Math.max(1, ...rows.map((r) => r.value));

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Plataforma · vale para todos os cérebros"
        title="Gestão de IA"
        subtitle="Uma conta só para o grupo. Cada tipo de trabalho tem um modelo principal e reservas; cada provedor tem um teto no mês."
        actions={
          canEdit ? (
            <Button variant="primary">
              <Plus size={16} aria-hidden="true" /> Conectar provedor
            </Button>
          ) : undefined
        }
      />
      {!canEdit && (
        <div className="mb-4 flex items-center gap-2 rounded-md border border-border bg-surface-raised px-3 py-2 text-sm text-text-muted">
          <Eye size={16} aria-hidden="true" /> Somente leitura. Só administradores trocam modelos e orçamentos.
        </div>
      )}

      {/* Números do mês */}
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Gasto em novembro" value={<>US$ <CountUp value={spent} /></>} sub={`≈ ${brl(spent)} · teto US$ ${budget}`} />
        <Stat label="Previsão para o mês" value={<>US$ <CountUp value={148} /></>} sub="no ritmo atual, dentro do teto" />
        <Stat label="Custo médio por peça" value={<>US$ <CountUp value={0.31} format={(n) => n.toFixed(2).replace('.', ',')} /></>} sub="arte + texto + verificação" />
        <Stat label="Tarefas feitas pela IA" value={<CountUp value={1284} />} sub="planos, peças, etiquetas, revisões" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <Card>
          <CardTitle aside={<span className="text-xs text-text-muted">modelo principal → reservas</span>}>Tipos de trabalho</CardTitle>
          <ul className="divide-y divide-border">
            {AI_CAPABILITIES.map((c) => (
              <li key={c.id} className="py-4 first:pt-1">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="text-sm font-semibold">{c.name}</div>
                  <span className="shrink-0 text-xs text-text-muted tabular-nums">US$ {c.spent} no mês</span>
                </div>
                <p className="mt-0.5 text-sm text-text-muted">{c.what}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {c.chain.map((m, i) => (
                    <span key={m} className="flex items-center gap-1.5">
                      <span className={i === 0 ? 'rounded-md bg-accent px-2 py-1 text-xs text-accent-contrast' : 'rounded-md border border-border px-2 py-1 text-xs'}>{m}</span>
                      {i < c.chain.length - 1 && <ArrowRight size={14} className="text-text-muted" aria-hidden="true" />}
                    </span>
                  ))}
                </div>
                {c.note && <p className="mt-1.5 text-xs text-text-muted">{c.note}</p>}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {c.usedBy.map((u) => (
                    <span
                      key={u.name}
                      className={cn('rounded-full px-2 py-0.5 text-[11px]', u.active ? 'bg-surface text-text ring-1 ring-border' : 'border border-dashed border-border text-text-muted')}
                    >
                      {u.name}{!u.active && ' · em breve'}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardTitle aside={<span className="text-sm font-medium tabular-nums">US$ <CountUp value={spent} /> / {budget}</span>}>Teto por provedor</CardTitle>
            <ul className="flex flex-col gap-3">
              {BUDGETS.map((b) => {
                const pct = b.spent / b.budget;
                return (
                  <li key={b.provider} className="text-sm">
                    <div className="mb-1 flex justify-between gap-2">
                      <span className="flex items-center gap-1.5">
                        <KeyRound size={14} className="text-text-muted" aria-hidden="true" />
                        {b.provider}
                      </span>
                      <span className="text-text-muted tabular-nums">US$ <CountUp value={b.spent} /> / {b.budget}</span>
                    </div>
                    <Progress value={b.spent} max={b.budget} tone={pct >= 0.9 ? 'danger' : pct >= 0.75 ? 'warn' : 'accent'} />
                    {pct >= 0.9 && <p className="mt-1 text-xs text-danger">Quase no limite: as próximas tarefas vão para o modelo reserva.</p>}
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <Tag>Aviso em 80%</Tag>
              <Tag>Em 100%: usa a reserva</Tag>
              <Tag>Teto geral: US$ {budget}/mês</Tag>
            </div>
          </Card>

          <Card>
            <CardTitle>Para onde foi o gasto</CardTitle>
            <div className="mb-3 flex gap-1 rounded-md border border-border p-0.5 text-xs" role="tablist" aria-label="Dividir o gasto por">
              {([['tipo', 'Tipo de trabalho'], ['cerebro', 'Cérebro'], ['pessoa', 'Pessoa']] as const).map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={split === id} onClick={() => setSplit(id)} className={cn('flex-1 rounded px-2 py-1', split === id ? 'bg-accent text-accent-contrast' : 'text-text-muted hover:text-text')}>
                  {label}
                </button>
              ))}
            </div>
            <ul key={split} className="flex flex-col gap-2.5 text-sm">
              {rows.map((r, i) => (
                <li key={r.label} className={r.value === 0 ? 'text-text-muted' : undefined}>
                  <div className="flex justify-between gap-2"><span>{r.label}</span><span className="tabular-nums">US$ {r.value}</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-border">
                    <div className="ai-grow h-full rounded-full bg-accent" style={{ width: `${(r.value / max) * 100}%`, '--d': `${i * 80}ms` } as React.CSSProperties} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="flex gap-3 text-sm">
            <Calculator size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div className="text-text-muted">
              <p className="font-medium text-text">Como o custo é medido</p>
              <p className="mt-1">
                Cada resposta da IA informa quanto ela usou. O sistema multiplica pela tabela de preço do modelo e registra o custo na hora, já separado por
                tipo de trabalho, cérebro e pessoa. Uma vez por mês, o total é conferido com a fatura de cada provedor.
              </p>
            </div>
          </Card>

          <Card className="flex gap-3 text-sm">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-text-muted">As chaves ficam só no servidor do grupo. Ninguém precisa de assinatura individual: a conta é uma só.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-raised p-4">
      <div className="text-xs text-text-muted">{label}</div>
      <div className="mt-1 font-display text-2xl tabular-nums">{value}</div>
      <div className="mt-0.5 text-xs text-text-muted">{sub}</div>
    </div>
  );
}
