'use client';

import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { ProfileMark } from '@/components/layout/app-shell';
import { PageHeader, Progress } from '@/components/ui/kit';
import { usePendingCounter } from '@/components/approval-store';
import { useViewer } from '@/components/viewer';
import { COMPANIES, piecesOf } from '@/data/mock';

/** Visão macro dos 7 perfis do Marketing — só para donos/admin. O dia a dia acontece dentro de cada perfil. */
export default function OverviewPage() {
  const { viewer } = useViewer();
  const router = useRouter();
  const pending = usePendingCounter();
  useEffect(() => {
    if (!viewer.overview) router.replace(`/marketing/${viewer.profiles[0]}`);
  }, [viewer, router]);
  if (!viewer.overview) return null;


  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Marketing" title="Todas as marcas" subtitle="Como está o plano de dezembro de cada marca. Clique em uma para entrar nela." />

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {COMPANIES.map((c) => {
          const pieces = piecesOf(c.id);
          const waiting = pending(c.id);
          const done = pieces.filter((p) => p.status === 'publicado' || p.status === 'aprovado').length;
          return (
            <li key={c.id}>
              <Link href={`/marketing/${c.id}`} className="lift block h-full rounded-lg border border-border bg-surface-raised p-4 hover:border-accent">
                <div className="flex items-center gap-3">
                  <ProfileMark id={c.id} />
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="truncate font-medium">{c.short}</div>
                    <div className="truncate text-xs text-text-muted">{c.handle}</div>
                  </div>
                  <ArrowRight size={16} className="text-text-muted" aria-hidden="true" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <Stat label="peças em dez." value={pieces.length} />
                  <Stat label="aprovar" value={waiting} highlight={waiting > 0} />
                  <Stat label="prontas" value={done} />
                </div>
                <div className="mt-3"><Progress value={done} max={Math.max(1, pieces.length)} /></div>
              </Link>
            </li>
          );
        })}
      </ul>

    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className="rounded-md bg-surface py-2">
      <div className={highlight ? 'text-xl font-semibold text-[var(--color-warning)]' : 'text-xl font-semibold'}>{value}</div>
      <div className="text-[11px] text-text-muted">{label}</div>
    </div>
  );
}
