'use client';

import { Lock } from 'lucide-react';
import { notFound, useParams } from 'next/navigation';
import { ReactNode } from 'react';
import { useViewer } from '@/components/viewer';
import { company, isCompanyId } from '@/data/mock';

/** Cada perfil é um espaço próprio; quem não tem acesso a ele não vê nada (requisito N1.2). */
export default function ProfileLayout({ children }: { children: ReactNode }) {
  const { perfil } = useParams<{ perfil: string }>();
  const { viewer } = useViewer();
  if (!isCompanyId(perfil)) notFound();
  if (!viewer.profiles.includes(perfil)) {
    return (
      <div className="mx-auto mt-16 max-w-md text-center">
        <Lock size={32} className="mx-auto mb-3 text-text-muted" aria-hidden="true" />
        <h1 className="text-lg font-semibold">Sem acesso a {company(perfil).short}</h1>
        <p className="mt-1 text-sm text-text-muted">{viewer.name} só enxerga os perfis liberados pelo administrador.</p>
      </div>
    );
  }
  return <>{children}</>;
}
