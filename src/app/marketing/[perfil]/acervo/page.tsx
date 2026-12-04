'use client';

import { Film, Image as ImageIcon, Search, Sparkles, Upload, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button, Card, CompanyChip, PageHeader, Tag } from '@/components/ui/kit';
import { ASSETS, AssetType, course } from '@/data/mock';
import { useProfile } from '@/lib/use-profile';
import { cn } from '@/lib/cn';

const TYPES: readonly AssetType[] = ['Depoimento', 'Aula', 'Bastidor', 'Procedimento', 'Estrutura', 'Retrato de professor', 'Produto'];

export default function AssetsPage() {
  const [query, setQuery] = useState('');
  const profile = useProfile();
  const [scope, setScope] = useState<'perfil' | 'grupo'>('perfil');
  const [typeFilter, setTypeFilter] = useState<AssetType | ''>('');
  const [unusedOnly, setUnusedOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const assets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ASSETS.filter(
      (a) =>
        (scope === 'grupo' || a.companies.includes(profile.id)) &&
        (!typeFilter || a.type === typeFilter) &&
        (!unusedOnly || a.usedIn === 0) &&
        (!q || [a.name, a.type, ...a.themes, ...a.people, course(a.courseSlug ?? '')?.title ?? ''].join(' ').toLowerCase().includes(q)),
    );
  }, [query, scope, profile.id, typeFilter, unusedOnly]);

  const selected = ASSETS.find((a) => a.id === selectedId);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow={profile.name}
        title="Acervo"
        subtitle="Fotos e vídeos marcados para esta marca. O acervo é um só para o grupo — com etiquetas, não pastas — então dá para buscar material das outras marcas sem duplicar."
        actions={
          <Button variant="primary">
            <Upload size={16} aria-hidden="true" /> Importar (HD, Drive, iPhone)
          </Button>
        }
      />

      <Card className="mb-4 flex flex-wrap items-center gap-3 py-3">
        <Sparkles size={18} className="text-accent" aria-hidden="true" />
        <div className="min-w-60 flex-1 text-sm">
          <b>Importação do iPhone do marketing</b> (2.318 arquivos do grupo) — 2.104 etiquetados pela IA; em 214 ela ficou na dúvida e pede uma conferida.
          <div className="mt-1.5 h-1.5 rounded-full bg-border">
            <div className="h-full w-[91%] rounded-full bg-accent" />
          </div>
        </div>
        <Button>Conferir 214 etiquetas</Button>
      </Card>

      <div className="mb-4 flex flex-wrap gap-2">
        <label className="flex min-w-64 flex-1 items-center gap-2 rounded-md border border-border bg-surface px-3">
          <Search size={16} className="text-text-muted" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Buscar: "depoimento laser", "Fabiano", "auditório"…'
            className="min-h-10 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <div className="flex rounded-md border border-border p-0.5 text-sm" role="group" aria-label="Escopo do acervo">
          {(['perfil', 'grupo'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={scope === v}
              onClick={() => setScope(v)}
              className={cn('rounded px-3', scope === v ? 'bg-accent text-accent-contrast' : 'text-text-muted')}
            >
              {v === 'perfil' ? `Só ${profile.short}` : 'Todo o grupo'}
            </button>
          ))}
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as AssetType | '')} className="min-h-10 rounded-md border border-border bg-surface px-2 text-sm">
          <option value="">Todos os tipos</option>
          {TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <label className="flex min-h-10 items-center gap-2 rounded-md border border-border px-3 text-sm">
          <input type="checkbox" checked={unusedOnly} onChange={(e) => setUnusedOnly(e.target.checked)} />
          Nunca usados
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {assets.map((a, idx) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => setSelectedId(a.id)}
                className={cn(
                  'lift w-full overflow-hidden rounded-lg border text-left',
                  selectedId === a.id ? 'border-accent ring-2 ring-accent' : 'border-border hover:border-text-muted',
                )}
              >
                <div className="relative flex aspect-square items-center justify-center overflow-hidden" style={{ background: `linear-gradient(135deg, hsl(${a.hue} 30% 58%), hsl(${a.hue} 25% 28%))` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {a.image && <img src={a.image} alt={a.name} className="absolute inset-0 h-full w-full object-cover" />}
                  {!a.image && (a.kind === 'vídeo' ? <Film size={28} className="text-white/80" aria-hidden="true" /> : <ImageIcon size={28} className="text-white/80" aria-hidden="true" />)}
                  <span className="ai-scan" style={{ '--d': `${idx * 140}ms` } as React.CSSProperties} aria-hidden="true" />
                  {a.duration && <span className="absolute right-1.5 bottom-1.5 rounded bg-black/60 px-1 text-[10px] text-white">{a.duration}</span>}
                  {a.aiConfidence < 0.8 && (
                    <span className="absolute top-1.5 right-1.5 rounded bg-[var(--color-warning-bg)] px-1.5 py-0.5 text-[10px] text-[var(--color-warning)]">conferir etiquetas</span>
                  )}
                </div>
                <div className="flex flex-col gap-1 p-2">
                  <span className="ai-pop text-xs font-medium" style={{ '--d': `${idx * 140 + 700}ms` } as React.CSSProperties}>{a.type}</span>
                  <span className="flex flex-wrap gap-1">
                    {a.companies.map((id, k) => (
                      <span key={id} className="ai-pop" style={{ '--d': `${idx * 140 + 800 + k * 90}ms` } as React.CSSProperties}>
                        <CompanyChip id={id} className="px-1.5 text-[10px]" />
                      </span>
                    ))}
                  </span>
                </div>
              </button>
            </li>
          ))}
          {assets.length === 0 && <li className="col-span-full py-10 text-center text-sm text-text-muted">Nada encontrado com esses filtros.</li>}
        </ul>

        {selected && (
          <Card className="h-fit lg:sticky lg:top-4">
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <div className="font-medium">{selected.name}</div>
                <div className="text-xs text-text-muted">
                  {selected.kind} · {selected.date}
                  {selected.duration && ` · ${selected.duration}`}
                </div>
              </div>
              <button type="button" aria-label="Fechar" onClick={() => setSelectedId(null)} className="text-text-muted hover:text-text">
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="relative mb-3 flex aspect-video items-center justify-center overflow-hidden rounded-md" style={{ background: `linear-gradient(135deg, hsl(${selected.hue} 30% 58%), hsl(${selected.hue} 25% 28%))` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {selected.image && <img src={selected.image} alt={selected.name} className="absolute inset-0 h-full w-full object-cover" />}
              {!selected.image && (selected.kind === 'vídeo' ? <Film size={32} className="text-white/80" aria-hidden="true" /> : <ImageIcon size={32} className="text-white/80" aria-hidden="true" />)}
            </div>

            <dl className="flex flex-col gap-3 text-sm">
              <Row label="Marcas">
                <span className="flex flex-wrap gap-1">
                  {selected.companies.map((id) => <CompanyChip key={id} id={id} />)}
                  <button type="button" className="rounded-full border border-dashed border-border px-2 text-xs text-text-muted">+ marca</button>
                </span>
              </Row>
              <Row label="Tipo"><Tag>{selected.type}</Tag></Row>
              <Row label="Temas">
                <span className="flex flex-wrap gap-1">{selected.themes.map((t) => <Tag key={t}>{t}</Tag>)}</span>
              </Row>
              {selected.courseSlug && (
                <Row label="Curso">
                  <span>{course(selected.courseSlug)?.title} <span className="text-xs text-text-muted">(pela data + agenda)</span></span>
                </Row>
              )}
              {selected.people.length > 0 && <Row label="Pessoas">{selected.people.join(', ')}</Row>}
              <Row label="Uso">{selected.usedIn === 0 ? 'Nunca usado' : `Usado em ${selected.usedIn} peça(s)`}</Row>
              <Row label="Confiança da IA">{Math.round(selected.aiConfidence * 100)}%</Row>
            </dl>
            <div className="mt-4 flex gap-2">
              <Button variant="primary" className="flex-1">Usar em peça</Button>
              <Button>Editar etiquetas</Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-0.5 text-xs text-text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
