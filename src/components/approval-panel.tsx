'use client';

import { Check, CheckCheck, ChevronLeft, ChevronRight, MessageSquare, PartyPopper, X } from 'lucide-react';
import { useState } from 'react';
import { AdjustInput } from '@/components/adjust-input';
import { useApprovals } from '@/components/approval-store';
import { PiecePreview } from '@/components/piece-preview';
import { realPost } from '@/data/instagram';
import { Button, Card } from '@/components/ui/kit';
import { CompanyId, Piece, batchOf, course, looseOf, piecesOf } from '@/data/mock';
import { cn } from '@/lib/cn';
import { copyFor, slidesFor } from '@/lib/piece-content';

/** Aprovação de um perfil: o lote do mês + as avulsas. Usado na tela do perfil e na caixa de aprovação. */
export function ApprovalPanel({ profileId, compact }: { profileId: CompanyId; compact?: boolean }) {
  const { approvedMonths, adjustments, approveMonth, undoMonth, requestAdjustment, keepInBatch } = useApprovals();
  const batch = batchOf(profileId);
  const loose = looseOf(profileId);
  const drafts = piecesOf(profileId).filter((p) => p.inMonthPlan && (p.status === 'rascunho' || p.status === 'ajustar')).length;
  const [open, setOpen] = useState<Piece | null>(null);
  const monthApproved = approvedMonths.has(profileId);
  const adjusted = batch.filter((p) => adjustments[p.id] !== undefined);
  const toApprove = batch.length - adjusted.length;

  return (
    <div className="flex flex-col gap-6">
      {batch.length > 0 && (
        <Card className={cn(monthApproved && 'border-success')}>
          {monthApproved ? (
            <div className="flex flex-wrap items-center gap-3 py-2">
              <PartyPopper size={28} className="ai-pop text-success" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <div className="font-semibold">Plano de dezembro aprovado</div>
                <div className="text-sm text-text-muted">
                  {toApprove === 1 ? '1 peça agendada' : `${toApprove} peças agendadas`} para publicar sozinhas no dia certo
                  {adjusted.length > 0 && ` · ${adjusted.length} voltaram para ajuste com o seu comentário`}.
                </div>
              </div>
              <Button variant="ghost" onClick={() => undoMonth(profileId)}>Desfazer</Button>
              <ul className="flex w-full flex-wrap gap-2 pt-1">
                {batch.filter((p) => adjustments[p.id] === undefined).map((p, i) => (
                  <li key={p.id} className="relative w-14">
                    <div className="text-[5px]">
                      <PiecePreview companyId={p.company} headline={p.title} hue={(p.day * 37) % 360} image={realPost(p.id)?.image} />
                    </div>
                    <span className="ai-pop absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-success text-white shadow" style={{ '--d': `${250 + i * 220}ms` } as React.CSSProperties}>
                      <Check size={12} aria-hidden="true" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <div className="mb-1 flex items-baseline justify-between gap-2">
                <h2 className="text-lg font-semibold">Plano de dezembro</h2>
                <span className="text-sm text-text-muted">{batch.length} {batch.length === 1 ? 'peça pronta' : 'peças prontas'}</span>
              </div>
              <p className="mb-4 text-sm text-text-muted">
                Toque numa peça para ver a arte e a legenda e, se precisar, pedir ajuste. O resto é aprovado junto.
                {drafts > 0 && (drafts === 1 ? ' Outra ainda está em produção e chega no próximo envio.' : ` Outras ${drafts} ainda estão em produção e chegam no próximo envio.`)}
              </p>
              <ul className={cn('grid grid-cols-3 gap-2', compact ? 'sm:grid-cols-6' : 'sm:grid-cols-5')}>
                {batch.map((p) => {
                  const out = adjustments[p.id] !== undefined;
                  return (
                    <li key={p.id}>
                      <button type="button" onClick={() => setOpen(p)} className="lift relative block w-full rounded-md text-left">
                        <div className="relative">
                          <div className={cn('text-[7px] transition', out && 'opacity-30 grayscale')}>
                            <PiecePreview companyId={p.company} headline={p.title} hue={(p.day * 37) % 360} image={realPost(p.id)?.image} />
                          </div>
                          {out && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span className="rounded bg-danger px-1.5 py-0.5 text-[10px] font-medium text-white">ajustar</span>
                            </span>
                          )}
                        </div>
                        <span className="mt-1 block truncate text-[11px]">{p.day}/12 · {p.format}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {adjusted.length > 0 && (
                <ul className="mt-4 flex flex-col gap-1.5 rounded-md bg-surface p-3 text-sm">
                  {adjusted.map((p) => (
                    <li key={p.id} className="flex gap-2">
                      <MessageSquare size={14} className="mt-1 shrink-0 text-danger" aria-hidden="true" />
                      <span><b>{p.title}:</b> <span className="text-text-muted">{adjustments[p.id] || 'sem comentário'}</span></span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Button variant="primary" className="min-h-12 flex-1 text-base" onClick={() => approveMonth(profileId)}>
                  <CheckCheck size={18} aria-hidden="true" /> {toApprove === 1 ? 'Aprovar a peça do mês' : `Aprovar ${toApprove} peças do mês`}
                </Button>
              </div>
            </>
          )}
        </Card>
      )}

      <div>
        <h2 className="mb-1 text-lg font-semibold">Extras</h2>
        <p className="mb-3 text-sm text-text-muted">Peças que surgiram depois do plano do mês. Cada uma precisa de um ok.</p>
        <div className="flex flex-col gap-4">
          {loose.length === 0 && <p className="rounded-lg border border-dashed border-border p-4 text-sm text-text-muted">Nenhum extra esperando.</p>}
          {loose.map((p) => <LooseCard key={p.id} piece={p} />)}
        </div>
      </div>

      {open && (
        <PieceSheet
          piece={open}
          initialComment={adjustments[open.id]}
          onClose={() => setOpen(null)}
          onKeep={() => { keepInBatch(open.id); setOpen(null); }}
          onAdjust={(comment) => { requestAdjustment(open.id, comment); setOpen(null); }}
        />
      )}
    </div>
  );
}

/** A peça inteira (arte, slides e legenda) sem sair da aprovação — pensado para o celular. */
function PieceSheet({ piece, initialComment, onClose, onKeep, onAdjust }: {
  piece: Piece; initialComment?: string; onClose: () => void; onKeep: () => void; onAdjust: (comment: string) => void;
}) {
  const slides = slidesFor(piece);
  const [slide, setSlide] = useState(0);
  const [asking, setAsking] = useState(initialComment !== undefined);
  const [comment, setComment] = useState(initialComment ?? '');
  const current = slides[slide] ?? slides[0]!;
  const c = course(piece.courseSlug ?? '');

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" role="dialog" aria-modal="true" aria-label={piece.title} onClick={onClose}>
      <div className="flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl bg-surface-raised sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-2 border-b border-border px-4 pt-4 pb-3">
          <div>
            <div className="text-xs text-text-muted">{piece.day}/12 · {piece.format} · {piece.channel}</div>
            <div className="font-semibold">{piece.title}</div>
          </div>
          <button type="button" aria-label="Fechar" onClick={onClose} className="touch-target flex items-center justify-center text-text-muted hover:text-text"><X size={18} aria-hidden="true" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
        <div className="text-[16px]">
          <PiecePreview companyId={piece.company} headline={current.headline} body={current.body} kicker={c?.professor} hue={(piece.day * 37) % 360} image={realPost(piece.id)?.image} slide={slides.length > 1 ? `${slide + 1}/${slides.length}` : undefined} />
        </div>
        {slides.length > 1 && (
          <div className="mt-2 flex items-center justify-between">
            <Button variant="ghost" onClick={() => setSlide((s) => Math.max(0, s - 1))}><ChevronLeft size={16} aria-hidden="true" /> Anterior</Button>
            <span className="text-sm text-text-muted">Slide {slide + 1} de {slides.length}</span>
            <Button variant="ghost" onClick={() => setSlide((s) => Math.min(slides.length - 1, s + 1))}>Próximo <ChevronRight size={16} aria-hidden="true" /></Button>
          </div>
        )}
        <div className="mt-3 rounded-md bg-surface p-3 text-sm whitespace-pre-line">{copyFor(piece, piece.channel)}</div>
        </div>

        <div className="border-t border-border bg-surface-raised px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-6px_16px_-10px_rgba(0,0,0,0.35)]">
          {asking ? (
            <div className="flex flex-col gap-2">
              <AdjustInput value={comment} onChange={setComment} autoFocus />
              <div className="flex gap-2">
                <Button variant="primary" className="min-h-11 flex-1" onClick={() => onAdjust(comment)}>Tirar do lote e pedir ajuste</Button>
                <Button className="min-h-11" onClick={() => setAsking(false)}>Cancelar</Button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button variant="primary" className="min-h-11 flex-1" onClick={onKeep}><Check size={16} aria-hidden="true" /> Está ok</Button>
              <Button className="min-h-11 flex-1" onClick={() => setAsking(true)}><MessageSquare size={16} aria-hidden="true" /> Pedir ajuste</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LooseCard({ piece }: { piece: Piece }) {
  const { decisions, decide } = useApprovals();
  const decision = decisions[piece.id];
  const [asking, setAsking] = useState(false);
  const [comment, setComment] = useState('');
  const c = course(piece.courseSlug ?? '');

  return (
    <Card className={cn(decision === 'aprovado' && 'border-success', decision === 'ajuste' && 'border-danger')}>
      <div className="flex gap-4">
        <div className="w-32 shrink-0 text-[8px] sm:w-40 sm:text-[10px]">
          <PiecePreview companyId={piece.company} headline={piece.title} body={c ? `${c.professor} · ${c.dates}` : undefined} hue={(piece.day * 53) % 360} image={realPost(piece.id)?.image} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="text-xs text-text-muted">{piece.format === piece.channel ? piece.format : `${piece.format} · ${piece.channel}`} · {piece.day}/12</span>
          <div className="font-medium">{piece.title}</div>
          <p className="text-sm text-text-muted">
            {piece.channel === 'WhatsApp'
              ? 'Agora também atendemos aos sábados, das 8h às 12h. Agende pelo link 👉 spds.link/w/SAB'
              : piece.company === 'lilibete'
                ? 'O gloss favorito voltou ao estoque! Reposição limitada — garanta o seu pelo link nos stories.'
                : 'Abrimos 1 vaga extra para a imersão de sábado. Quem estava na lista de espera tem prioridade até amanhã às 18h.'}
          </p>
          {decision ? (
            <div className={cn('flex items-center gap-2 text-sm font-medium', decision === 'aprovado' ? 'text-success' : 'text-danger')}>
              {decision === 'aprovado' ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
              {decision === 'aprovado' ? 'Aprovada' : 'Ajuste pedido — a IA já está gerando a v2'}
            </div>
          ) : asking ? (
            <div className="flex flex-col gap-2">
              <AdjustInput value={comment} onChange={setComment} autoFocus />
              <div className="flex gap-2">
                <Button variant="primary" onClick={() => decide(piece.id, 'ajuste')}>Enviar ajuste</Button>
                <Button variant="ghost" onClick={() => setAsking(false)}>Cancelar</Button>
              </div>
            </div>
          ) : (
            <div className="mt-auto flex gap-2">
              <Button variant="primary" className="min-h-11 flex-1" onClick={() => decide(piece.id, 'aprovado')}>
                <Check size={16} aria-hidden="true" /> Aprovar
              </Button>
              <Button className="min-h-11 flex-1" onClick={() => setAsking(true)}>
                <MessageSquare size={16} aria-hidden="true" /> Pedir ajuste
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
