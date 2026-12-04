'use client';

import { FileText, Plus, ShieldAlert, Upload, X } from 'lucide-react';
import { PiecePreview } from '@/components/piece-preview';

/** Exemplo real de arte da marca (Instagram), para os perfis com posts reais no protótipo. */
const TEMPLATE_EXAMPLE: Partial<Record<string, string>> = {
  instituto: '/instagram/instituto/estomatologia-pratica.jpg',
  clinica: '/instagram/clinica/cinco-coisas.jpg',
  edu: '/instagram/edu/hora-extra.jpg',
};
import { Button, Card, CardTitle, PageHeader, Tag } from '@/components/ui/kit';
import { Channel, PROFILE_SETTINGS } from '@/data/mock';
import { useProfile } from '@/lib/use-profile';

const ALL_CHANNELS: readonly Channel[] = ['Instagram', 'TikTok', 'LinkedIn', 'YouTube', 'WhatsApp', 'E-mail'];

/** Tudo que muda o comportamento da IA neste perfil fica aqui — e só vale para ele. */
export default function ProfileSettingsPage() {
  const c = useProfile();
  const s = PROFILE_SETTINGS[c.id];
  const palette = [
    { label: 'Fundo', value: c.palette.bg },
    { label: 'Texto', value: c.palette.fg },
    { label: 'Destaque', value: c.palette.accent },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow={c.handle}
        title="Configurações da marca"
        subtitle={`O que a IA sabe sobre ${c.short}. Mudar algo aqui afeta só esta marca.`}
        actions={<Button variant="primary">Salvar alterações</Button>}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-4">
          <Card>
            <CardTitle>Identidade</CardTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nome">{c.name}</Field>
              <Field label="Instagram">{c.handle}</Field>
            </div>
            <div className="mt-4">
              <div className="mb-1.5 text-xs text-text-muted">Paleta (do brandbook)</div>
              <div className="flex flex-wrap gap-3">
                {palette.map((p) => (
                  <div key={p.label} className="flex items-center gap-2 text-sm">
                    <span className="size-8 rounded-md border border-border" style={{ background: p.value }} />
                    <span>
                      {p.label}
                      <span className="block text-xs text-text-muted">{p.value}</span>
                    </span>
                  </div>
                ))}
                <div className="flex items-center gap-2 text-sm">
                  <span className="flex size-8 items-center justify-center rounded-md border border-border text-xs">{c.palette.serif ? 'Aa' : 'AA'}</span>
                  <span>Tipografia<span className="block text-xs text-text-muted">{c.palette.serif ? 'serifada itálica' : 'sem serifa, caixa alta'}</span></span>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardTitle>Voz e linguagem</CardTitle>
            <label className="block">
              <span className="mb-1 block text-xs text-text-muted">Como esta marca fala</span>
              <textarea defaultValue={c.tone} rows={3} className="w-full rounded-md border border-border bg-surface p-3 text-sm" />
            </label>
            <div className="mt-3">
              <div className="mb-1.5 text-xs text-text-muted">Termos proibidos</div>
              <div className="flex flex-wrap gap-1.5">
                {s.bannedTerms.length === 0 && <span className="text-sm text-text-muted">Nenhum.</span>}
                {s.bannedTerms.map((t) => (
                  <Tag key={t} tone="danger">{t} <X size={12} aria-hidden="true" /></Tag>
                ))}
                <button type="button" className="rounded-md border border-dashed border-border px-2 text-xs text-text-muted">+ termo</button>
              </div>
            </div>
            {(s.compliance || s.cfo) && (
              <div className="mt-3 flex items-center gap-2 rounded-md bg-[var(--color-warning-bg)] px-3 py-2 text-sm text-[var(--color-warning)]">
                <ShieldAlert size={16} aria-hidden="true" /> Verificação automática em toda peça: {s.compliance ?? 'Publicidade odontológica — normas do CFO'}
              </div>
            )}
            <div className="mt-3">
              <div className="mb-1.5 text-xs text-text-muted">Documentos que a IA consulta</div>
              <ul className="flex flex-col gap-1.5 text-sm">
                {['Brandbook.pdf', 'Guia de linguagem.pdf', 'Peças aprovadas (referência) — 48'].map((d) => (
                  <li key={d} className="flex items-center gap-2"><FileText size={14} className="text-text-muted" aria-hidden="true" /> {d}</li>
                ))}
              </ul>
              <Button className="mt-2"><Upload size={16} aria-hidden="true" /> Adicionar do Google Drive</Button>
            </div>
          </Card>

          <Card>
            <CardTitle>Canais</CardTitle>
            <div className="flex flex-wrap gap-2">
              {ALL_CHANNELS.map((ch) => (
                <label key={ch} className="flex min-h-10 items-center gap-2 rounded-md border border-border px-3 text-sm">
                  <input type="checkbox" defaultChecked={c.channels.includes(ch)} /> {ch}
                </label>
              ))}
            </div>
          </Card>

          {s.cadence && (
            <Card>
              <CardTitle>Plano de divulgação dos cursos</CardTitle>
              <p className="text-sm">{s.cadence}</p>
              <Button className="mt-3">Editar plano</Button>
            </Card>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <Card>
            <CardTitle aside={<button type="button" className="text-sm text-accent">+ novo</button>}>Templates</CardTitle>
            <div className="mb-3 text-[9px]">
              <PiecePreview companyId={c.id} headline={s.templates[0] ?? c.short} body="Exemplo de template da marca" image={TEMPLATE_EXAMPLE[c.id]} />
            </div>
            <ul className="flex flex-col gap-1 text-sm">
              {s.templates.map((t) => (
                <li key={t} className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-surface">
                  {t} <span className="text-xs text-text-muted">editar</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <CardTitle>Quem aprova</CardTitle>
            <ul className="flex flex-col gap-1.5 text-sm">
              {s.approvers.map((a) => <li key={a}>{a}</li>)}
            </ul>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked /> Aprovar o mês em lote
            </label>
          </Card>
          <Card>
            <CardTitle aside={<button type="button" className="text-sm text-accent"><Plus size={14} className="inline" aria-hidden="true" /> convidar</button>}>Quem tem acesso</CardTitle>
            <ul className="flex flex-col gap-1.5 text-sm">
              <li className="flex justify-between">Operação Marketing <span className="text-xs text-text-muted">edita</span></li>
              {s.approvers.map((a) => <li key={a} className="flex justify-between">{a} <span className="text-xs text-text-muted">aprova</span></li>)}
              {c.id === 'clinica' && <li className="flex justify-between">Recepção da Clínica <span className="text-xs text-text-muted">vê</span></li>}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-text-muted">{label}</span>
      <input defaultValue={String(children)} className="min-h-10 w-full rounded-md border border-border bg-surface px-3 text-sm" />
    </label>
  );
}
