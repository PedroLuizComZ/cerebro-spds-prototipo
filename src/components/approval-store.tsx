'use client';

import { ReactNode, createContext, useContext, useState } from 'react';
import { CompanyId, batchOf, looseOf } from '@/data/mock';

export type Decision = 'aprovado' | 'ajuste';

interface ApprovalState {
  /** Perfis com o lote do mês aprovado nesta sessão. */
  readonly approvedMonths: ReadonlySet<CompanyId>;
  /** Peças tiradas do lote com o pedido de ajuste (id → comentário). */
  readonly adjustments: Readonly<Record<string, string>>;
  /** Decisões sobre as peças avulsas. */
  readonly decisions: Readonly<Record<string, Decision>>;
  approveMonth: (id: CompanyId) => void;
  undoMonth: (id: CompanyId) => void;
  requestAdjustment: (pieceId: string, comment: string) => void;
  keepInBatch: (pieceId: string) => void;
  decide: (pieceId: string, d: Decision) => void;
}

const Ctx = createContext<ApprovalState | null>(null);

/** Estado da aprovação compartilhado entre o menu, a home e as telas de aprovação (nada é salvo). */
export function ApprovalProvider({ children }: { children: ReactNode }) {
  const [approvedMonths, setApproved] = useState<ReadonlySet<CompanyId>>(new Set());
  const [adjustments, setAdjustments] = useState<Readonly<Record<string, string>>>({});
  const [decisions, setDecisions] = useState<Readonly<Record<string, Decision>>>({});

  const value: ApprovalState = {
    approvedMonths,
    adjustments,
    decisions,
    approveMonth: (id) => setApproved((prev) => new Set(prev).add(id)),
    undoMonth: (id) =>
      setApproved((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      }),
    requestAdjustment: (pieceId, comment) => setAdjustments((prev) => ({ ...prev, [pieceId]: comment })),
    keepInBatch: (pieceId) =>
      setAdjustments((prev) => {
        const { [pieceId]: _removed, ...rest } = prev;
        return rest;
      }),
    decide: (pieceId, d) => setDecisions((prev) => ({ ...prev, [pieceId]: d })),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApprovals() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApprovals fora do ApprovalProvider');
  return ctx;
}

/** Quantas peças ainda esperam um ok neste perfil: o lote do mês (se não aprovado) + as avulsas sem decisão. */
export function usePending(id: CompanyId): number {
  const { approvedMonths, decisions } = useApprovals();
  const batch = approvedMonths.has(id) ? 0 : batchOf(id).length;
  const loose = looseOf(id).filter((p) => !decisions[p.id]).length;
  return batch + loose;
}

export function usePendingCounter(): (id: CompanyId) => number {
  const { approvedMonths, decisions } = useApprovals();
  return (id) => (approvedMonths.has(id) ? 0 : batchOf(id).length) + looseOf(id).filter((p) => !decisions[p.id]).length;
}
