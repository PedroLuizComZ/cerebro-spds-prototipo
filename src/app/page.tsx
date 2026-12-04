'use client';

import { CountUp } from '@/components/fx/motion';
import { ArrowRight, CheckCheck, Megaphone, Sparkles, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';
import { usePendingCounter } from '@/components/approval-store';
import { ButtonLink, Card, CardTitle, PageHeader, Progress } from '@/components/ui/kit';
import { useViewer } from '@/components/viewer';
import { BUDGETS, FUTURE_MODULES, TODAY, company } from '@/data/mock';
import { inboxProfiles } from '@/lib/inbox';

/** Início da central: o que a pessoa precisa fazer hoje e, abaixo, os módulos. */
export default function CentralHomePage() {
  const { viewer } = useViewer();
  const pending = usePendingCounter();
  const approvable = inboxProfiles(viewer.profiles, viewer.approverName);
  const toApprove = approvable.reduce((s, id) => s + pending(id), 0);
  const profilesWaiting = approvable.filter((id) => pending(id) > 0);
  const spent = BUDGETS.reduce((s, b) => s + b.spent, 0);
  const budget = BUDGETS.reduce((s, b) => s + b.budget, 0);
  const marketingHref = viewer.overview ? '/marketing' : `/marketing/${viewer.profiles[0]}`;
  const isOperator = viewer.id === 'operadora';

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow={TODAY.label}
        title={`Olá, ${viewer.name.split(' ')[0]}`}
        subtitle="O Cérebro SPDS: um cérebro por área, todos conectados. O de Marketing é o primeiro."
      />

      <Card className="mb-6">
        <CardTitle>O que você precisa fazer hoje</CardTitle>
        <ul className="flex flex-col divide-y divide-border">
          {toApprove > 0 && (
            <Todo
              href="/aprovacoes"
              icon={<CheckCheck size={18} className="text-[var(--color-warning)]" aria-hidden="true" />}
              title={viewer.approverName ? `Aprovar ${toApprove} peças` : `${toApprove} peças esperando os aprovadores`}
              detail={profilesWaiting.map((id) => company(id).short).join(', ')}
            />
          )}
          {isOperator && (
            <Todo
              href={`/marketing/${viewer.profiles[0]}/planejar`}
              icon={<Wand2 size={18} className="text-accent" aria-hidden="true" />}
              title="Planejar janeiro com IA"
              detail="Dezembro já está em aprovação."
            />
          )}
          {toApprove === 0 && !isOperator && (
            <li className="py-3 text-sm text-text-muted">Nada pendente. Bom trabalho!</li>
          )}
        </ul>
      </Card>

      <h2 className="mb-3 text-sm font-semibold">Módulos</h2>
      <Link href={marketingHref} className="lift mb-3 block rounded-lg border-2 border-accent bg-surface-raised p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-medium"><Megaphone size={18} aria-hidden="true" /> Cérebro de Marketing</span>
          <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-accent-contrast">ativo</span>
        </div>
        <p className="mt-1 text-sm text-text-muted">Agência interna: perfis de redes sociais, calendário, acervo, peças e aprovação.</p>
        <div className="mt-2 flex items-center justify-end text-sm text-text-muted">Abrir <ArrowRight size={16} className="ml-1" aria-hidden="true" /></div>
      </Link>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {FUTURE_MODULES.map((m) => (
          <Link key={m.slug} href={`/modulos/${m.slug}`} className="lift rounded-lg border border-dashed border-border p-3 hover:bg-surface-raised">
            <span className="block text-sm font-medium">{m.name}</span>
            <span className="text-xs text-text-muted">em breve</span>
          </Link>
        ))}
      </div>

      {viewer.platform && (
        <Card className="mt-6">
          <CardTitle aside={<span className="text-sm font-medium tabular-nums">US$ <CountUp value={spent} /> / {budget}</span>}>
            <span className="flex items-center gap-2"><Sparkles size={16} aria-hidden="true" /> IA do Cérebro em novembro</span>
          </CardTitle>
          <Progress value={spent} max={budget} />
          <p className="mt-2 text-xs text-text-muted">Uma conta só para todos os módulos, com orçamento e reserva por provedor.</p>
          <div className="mt-3"><ButtonLink href="/plataforma/ia">Abrir Gestão de IA</ButtonLink></div>
        </Card>
      )}
    </div>
  );
}

function Todo({ href, icon, title, detail }: { href: string; icon: ReactNode; title: string; detail: string }) {
  return (
    <li>
      <Link href={href} className="flex items-center gap-3 py-3 hover:text-accent">
        {icon}
        <span className="min-w-0 flex-1">
          <span className="block font-medium">{title}</span>
          <span className="block truncate text-sm text-text-muted">{detail}</span>
        </span>
        <ArrowRight size={16} className="text-text-muted" aria-hidden="true" />
      </Link>
    </li>
  );
}
