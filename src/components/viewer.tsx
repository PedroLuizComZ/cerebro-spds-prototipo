'use client';

import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { COMPANIES, CompanyId } from '@/data/mock';

/**
 * Quem está usando — só para demonstrar permissões no protótipo. Na versão real vem do login
 * (requisito N1.2: permissão por perfil e por módulo).
 */
export interface Viewer {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly initials: string;
  readonly profiles: readonly CompanyId[];
  readonly overview: boolean;
  /** Vê a Central de IA (modelos, orçamento em US$). Só admin. */
  readonly platform: boolean;
  /** Nome como aparece em "Quem aprova" — define a caixa de aprovação dessa pessoa. */
  readonly approverName?: string;
  /** Menu enxuto: só o que essa pessoa usa no dia a dia (aprovar). O marketing completo fica recolhido. */
  readonly simple?: boolean;
}

const ALL = COMPANIES.map((c) => c.id);

export const VIEWERS: readonly Viewer[] = [
  { id: 'operadora', name: 'Operação Marketing', role: 'Operadora · todos os perfis', initials: 'MK', profiles: ALL, overview: false, platform: false },
  { id: 'dono', name: 'Eduardo', role: 'Dono · visão geral', initials: 'ED', profiles: ALL, overview: true, platform: true, approverName: 'Edu', simple: true },
  { id: 'aprovadora', name: 'Cissa', role: 'Aprovadora · 5 perfis', initials: 'CA', profiles: ['instituto', 'care360', 'lilibete', 'cissa', 'grupo'], overview: false, platform: false, approverName: 'Cissa', simple: true },
  { id: 'clinica', name: 'Recepção da Clínica', role: 'Equipe · só Clínica', initials: 'RC', profiles: ['clinica'], overview: false, platform: false },
];

const STORAGE_KEY = 'spds-viewer';

const ViewerContext = createContext<{ viewer: Viewer; setViewer: (id: string) => void } | null>(null);

export function ViewerProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState('operadora');

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && VIEWERS.some((v) => v.id === stored)) setId(stored);
    } catch {
      /* sem storage: fica a operadora */
    }
  }, []);

  const setViewer = (next: string) => {
    setId(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignora */
    }
  };

  const viewer = VIEWERS.find((v) => v.id === id) ?? VIEWERS[0]!;
  return <ViewerContext.Provider value={{ viewer, setViewer }}>{children}</ViewerContext.Provider>;
}

export function useViewer() {
  const ctx = useContext(ViewerContext);
  if (!ctx) throw new Error('useViewer fora do ViewerProvider');
  return ctx;
}
