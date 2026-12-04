'use client';

import { CheckCheck, Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import { QuickReview } from '@/components/quick-review';
import { ProfileMark } from '@/components/layout/app-shell';
import { ApprovalPanel } from '@/components/approval-panel';
import { usePendingCounter } from '@/components/approval-store';
import { Button, PageHeader } from '@/components/ui/kit';
import { useViewer } from '@/components/viewer';
import { CompanyId, batchOf, company, isCompanyId, looseOf } from '@/data/mock';
import { cn } from '@/lib/cn';
import { inboxProfiles } from '@/lib/inbox';

/** Caixa de aprovação única: tudo que espera um ok, de todos os perfis, numa tela só. */
export default function InboxPage() {
  const { viewer } = useViewer();
  const pending = usePendingCounter();
  const profiles = inboxProfiles(viewer.profiles, viewer.approverName);
  // Mantém na tela o que já foi aprovado nesta visita (com o "Desfazer"); some só o que nunca teve pendência.
  const withItems = profiles.filter((id) => batchOf(id).length + looseOf(id).length > 0);
  const [brand, setBrand] = useState<CompanyId | null>(null);
  const [quick, setQuick] = useState(false);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('marca');
    if (id && isCompanyId(id)) setBrand(id);
  }, []);
  const waiting = brand && withItems.includes(brand) ? [brand] : withItems;
  const total = waiting.reduce((s, id) => s + pending(id), 0);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow={viewer.approverName ? `Marcas que ${viewer.name} aprova` : 'Todas as marcas'}
        title="Caixa de aprovação"
        subtitle={total > 0 ? `${total} ${total === 1 ? 'peça esperando' : 'peças esperando'} um ok, de todas as marcas, num lugar só.` : 'Tudo aprovado por aqui.'}
        actions={total > 0 ? <Button variant="primary" onClick={() => setQuick(true)}><Layers size={16} aria-hidden="true" /> Modo rápido</Button> : undefined}
      />
      {withItems.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filtrar por marca">
          {[null, ...withItems].map((id) => (
            <button
              key={id ?? 'todas'}
              type="button"
              role="tab"
              aria-selected={brand === id}
              onClick={() => setBrand(id)}
              className={cn('flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-sm', brand === id ? 'border-accent bg-accent text-accent-contrast' : 'border-border hover:bg-surface-raised')}
            >
              {id ? <><ProfileMark id={id} size="sm" /> {company(id).short} <span className="opacity-70">{pending(id)}</span></> : 'Todas as marcas'}
            </button>
          ))}
        </div>
      )}
      {quick && <QuickReview profiles={waiting} onClose={() => setQuick(false)} />}
      {waiting.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border p-10 text-center text-sm text-text-muted">
          <CheckCheck size={28} className="text-success" aria-hidden="true" />
          Nada esperando aprovação.
        </div>
      )}
      <div className="flex flex-col gap-10">
        {waiting.map((id) => (
          <section key={id}>
            <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
              <ProfileMark id={id} size="sm" /> {company(id).short}
              <span className="text-sm font-normal text-text-muted">· {pending(id)} esperando</span>
            </h2>
            <ApprovalPanel profileId={id} compact />
          </section>
        ))}
      </div>
    </div>
  );
}
