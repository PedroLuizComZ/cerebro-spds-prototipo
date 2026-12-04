'use client';

import { Check, MessageSquare, PartyPopper, X } from 'lucide-react';
import { PointerEvent, useEffect, useRef, useState } from 'react';
import { useApprovals } from '@/components/approval-store';
import { PiecePreview } from '@/components/piece-preview';
import { Button } from '@/components/ui/kit';
import { realPost } from '@/data/instagram';
import { CompanyId, Piece, batchOf, company, looseOf } from '@/data/mock';
import { cn } from '@/lib/cn';
import { copyFor } from '@/lib/piece-content';

/**
 * Modo rápido: uma peça por vez, como no celular. Arrastar para a direita aprova, para a
 * esquerda pede ajuste. No fim, os lotes inteiramente aprovados viram "mês aprovado".
 */
const REASONS = ['Trocar a foto', 'Texto longo', 'Tom não combina', 'Informação errada', 'Não é o momento'] as const;

export function QuickReview({ profiles, onClose }: { profiles: readonly CompanyId[]; onClose: () => void }) {
  const { approvedMonths, adjustments, decisions, approveMonth, requestAdjustment, decide } = useApprovals();
  const [queue] = useState<Piece[]>(() =>
    profiles.flatMap((id) => [
      ...(approvedMonths.has(id) ? [] : batchOf(id).filter((p) => adjustments[p.id] === undefined)),
      ...looseOf(id).filter((p) => decisions[p.id] === undefined),
    ]),
  );
  const [index, setIndex] = useState(0);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<'ok' | 'ajuste' | null>(null);
  const [tally, setTally] = useState({ ok: 0, ajuste: 0 });
  const [asking, setAsking] = useState(false);
  const [reasons, setReasons] = useState<readonly string[]>([]);
  const [note, setNote] = useState('');
  const feedback = [...reasons, note.trim()].filter(Boolean).join(' · ');
  const adjustedNow = useRef(new Set<string>());
  const start = useRef<number | null>(null);
  const piece = queue[index];
  const finished = index >= queue.length;

  const commit = (choice: 'ok' | 'ajuste', comment = '') => {
    if (!piece || leaving) return;
    setAsking(false);
    setLeaving(choice);
    setTimeout(() => {
      if (piece.inMonthPlan) {
        if (choice === 'ajuste') {
          requestAdjustment(piece.id, comment);
          adjustedNow.current.add(piece.id);
        }
      } else {
        decide(piece.id, choice === 'ok' ? 'aprovado' : 'ajuste');
      }
      setTally((t) => ({ ...t, [choice]: t[choice] + 1 }));
      setLeaving(null);
      setDx(0);
      setReasons([]);
      setNote('');
      setIndex((i) => i + 1);
    }, 260);
  };

  /** Ajustar pede o porquê em um toque (motivos rápidos) antes de a peça sair da fila. */
  const ask = () => {
    if (!piece || leaving) return;
    setAsking(true);
    setDx(-48);
  };
  const cancelAsk = () => {
    setAsking(false);
    setDx(0);
  };
  const sendAdjust = () => {
    if (feedback) commit('ajuste', feedback);
  };

  // No fim, aprova o lote de cada marca (as peças com ajuste já saíram dele).
  useEffect(() => {
    if (!finished) return;
    profiles.forEach((id) => {
      if (!approvedMonths.has(id) && batchOf(id).length > 0) approveMonth(id);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (asking) {
        if (e.key === 'Escape') cancelAsk();
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAdjust(); }
        return;
      }
      if (e.key === 'ArrowRight') commit('ok');
      if (e.key === 'ArrowLeft') ask();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onDown = (e: PointerEvent) => {
    if (asking) return;
    start.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (start.current !== null) setDx(e.clientX - start.current);
  };
  const onUp = (e: PointerEvent) => {
    const moved = start.current === null ? dx : e.clientX - start.current;
    start.current = null;
    if (moved > 110) commit('ok');
    else if (moved < -110) ask();
    else setDx(0);
  };

  const offset = leaving === 'ok' ? 600 : leaving === 'ajuste' ? -600 : dx;
  const hint = offset > 40 ? 'ok' : offset < -40 || asking ? 'ajuste' : null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Aprovação rápida">
      <button type="button" onClick={onClose} aria-label="Fechar" className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><X size={20} aria-hidden="true" /></button>

      {!finished && piece && (
        <div className="m-auto flex w-full flex-col items-center gap-4 py-6">
          <div className="text-center text-sm text-white/80">
            {index + 1} de {queue.length} · <span className="font-medium text-white">{company(piece.company).short}</span> · {piece.inMonthPlan ? 'plano do mês' : 'extra'}
          </div>
          <div className={cn('flex w-full flex-col items-center gap-4', asking && 'md:flex-row md:items-start md:justify-center')}>
          <div
            key={piece.id}
            className={cn('ai-reveal relative w-full cursor-grab touch-none select-none transition-[max-width] duration-300 active:cursor-grabbing', asking ? 'max-w-[240px]' : 'max-w-[340px]')}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <div
              className="overflow-hidden rounded-2xl bg-surface-raised shadow-2xl"
              style={{ transform: `translateX(${offset}px) rotate(${offset / 18}deg)`, transition: start.current === null ? 'transform 0.26s ease-out' : 'none' }}
            >
              <div className="pointer-events-none relative text-[15px]">
                <PiecePreview companyId={piece.company} headline={piece.title} hue={(piece.day * 37) % 360} image={realPost(piece.id)?.image} className="rounded-none shadow-none" />
                {hint && (
                  <span className={cn('absolute top-5 rounded-lg border-4 px-3 py-1 text-xl font-black tracking-wider uppercase', hint === 'ok' ? 'left-5 -rotate-12 border-emerald-400 text-emerald-400' : 'right-5 rotate-12 border-rose-400 text-rose-400')}>
                    {hint === 'ok' ? 'Aprovar' : 'Ajustar'}
                  </span>
                )}
              </div>
              <div className="pointer-events-none p-3">
                <div className="text-xs text-text-muted">{piece.day}/12 · {piece.format}</div>
                <div className="font-semibold">{piece.title}</div>
                <p className="mt-1 line-clamp-3 text-sm text-text-muted">{copyFor(piece, piece.channel === 'E-mail' ? 'E-mail' : 'Instagram')}</p>
              </div>
            </div>
          </div>
          {asking ? (
            <div className="ai-reveal w-full max-w-[340px] rounded-2xl bg-surface-raised p-4 shadow-2xl">
              <div className="mb-2 text-sm font-semibold">O que precisa mudar?</div>
              <div className="flex flex-wrap gap-1.5">
                {REASONS.map((r) => {
                  const on = reasons.includes(r);
                  return (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setReasons((prev) => (on ? prev.filter((x) => x !== r) : [...prev, r]))}
                      className={cn('rounded-full border px-3 py-1.5 text-sm transition', on ? 'border-rose-500 bg-rose-500 text-white' : 'border-border hover:border-text-muted')}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder="Quer detalhar? (opcional)"
                className="mt-2.5 w-full rounded-md border border-border bg-surface p-2 text-sm"
              />
              <div className="mt-2 flex gap-2">
                <Button className="flex-1" onClick={cancelAsk}>Voltar</Button>
                <Button variant="primary" className="flex-1" disabled={!feedback} onClick={sendAdjust}>
                  <MessageSquare size={16} aria-hidden="true" /> Enviar ajuste
                </Button>
              </div>
              <p className="mt-2 text-center text-[11px] text-text-muted">A IA refaz a peça com esse pedido.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-6">
                <button type="button" onClick={ask} aria-label="Pedir ajuste" className="flex size-14 items-center justify-center rounded-full bg-white text-rose-500 shadow-lg transition hover:scale-110"><MessageSquare size={24} aria-hidden="true" /></button>
                <button type="button" onClick={() => commit('ok')} aria-label="Aprovar" className="flex size-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:scale-110"><Check size={30} aria-hidden="true" /></button>
              </div>
              <p className="text-xs text-white/60">Arraste para o lado ou use as setas ← →</p>
            </>
          )}
          </div>
        </div>
      )}

      {finished && (
        <div className="ai-reveal m-auto flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl bg-surface-raised p-6 text-center shadow-2xl">
          <PartyPopper size={36} className="ai-pop text-success" aria-hidden="true" />
          <div className="text-lg font-semibold">{queue.length === 0 ? 'Nada esperando aprovação' : 'Pronto!'}</div>
          {queue.length > 0 && (
            <p className="text-sm text-text-muted">
              {tally.ok} {tally.ok === 1 ? 'peça aprovada e agendada' : 'peças aprovadas e agendadas'}
              {tally.ajuste > 0 && ` · ${tally.ajuste} voltaram para ajuste`}.
            </p>
          )}
          <Button variant="primary" className="mt-1 w-full" onClick={onClose}>Concluir</Button>
        </div>
      )}
    </div>
  );
}
