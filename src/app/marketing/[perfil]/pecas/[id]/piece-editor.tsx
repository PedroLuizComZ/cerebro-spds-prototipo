'use client';

import {
  ArrowLeft,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  History,
  Lock,
  Pencil,
  Link2,
  RefreshCw,
  Send,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { PiecePreview } from '@/components/piece-preview';
import { PhonePreview } from '@/components/fx/phone-preview';
import { realPost } from '@/data/instagram';
import { Button, Card, CardTitle, CompanyChip, StatusBadge, Tag } from '@/components/ui/kit';
import { ASSETS, Channel, PROFILE_SETTINGS, Piece, PieceFormat, company, course } from '@/data/mock';
import { cn } from '@/lib/cn';
import { copyFor, slidesFor } from '@/lib/piece-content';

const FORMATS: readonly PieceFormat[] = ['Estático', 'Carrossel', 'Stories', 'Reels', 'E-mail', 'WhatsApp'];

export function PieceEditor({ piece: initial, isNew }: { piece: Piece; isNew?: boolean }) {
  const brand = company(initial.company);
  const settings = PROFILE_SETTINGS[initial.company];
  const [title, setTitle] = useState(initial.title);
  const [format, setFormat] = useState<PieceFormat>(initial.format);
  const piece: Piece = { ...initial, title: title || 'Nova peça', format };
  const slides = slidesFor(piece);
  // Só os canais ativos do perfil (YouTube não tem legenda de post aqui).
  const channels: Channel[] = brand.channels.filter((c) => c !== 'YouTube');
  const [slide, setSlide] = useState(0);
  const [channel, setChannel] = useState<Channel>(channels.includes(piece.channel) ? piece.channel : channels[0]!);
  const [assetId, setAssetId] = useState(ASSETS.find((a) => a.courseSlug === piece.courseSlug)?.id ?? 'a6');
  const [sent, setSent] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [view, setView] = useState<'arte' | 'celular'>('arte');
  const [typed, setTyped] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const [variant, setVariant] = useState(0);
  const generateVariation = () => {
    const target = variationFor(copyFor(piece, channel), variant, brand.short);
    setVariant((n) => n + 1);
    setTyping(true);
    let i = 0;
    const step = Math.max(2, Math.round(target.length / 120));
    const t = setInterval(() => {
      i += step;
      setTyped(target.slice(0, i));
      if (i >= target.length) {
        clearInterval(t);
        setTyping(false);
      }
    }, 18);
  };
  const [scheduled, setScheduled] = useState<string | null>(null);
  const status = sent ? 'em aprovação' : unlocked ? 'rascunho' : piece.status;
  const locked = status === 'em aprovação' || status === 'aprovado' || status === 'publicado';
  const asset = ASSETS.find((a) => a.id === assetId);
  const current = slides[slide] ?? slides[0]!;
  const candidates = ASSETS.filter((a) => a.companies.includes(piece.company))
    .sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)))
    .slice(0, realPost(piece.id) ? 5 : 6);

  return (
    <div className="mx-auto max-w-7xl">
      <Link href={`/marketing/${piece.company}/calendario`} className="mb-3 inline-flex items-center gap-1 text-sm text-text-muted hover:text-text">
        <ArrowLeft size={16} aria-hidden="true" /> Calendário
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <CompanyChip id={piece.company} />
            <span className="text-xs text-text-muted">{brand.handle} · {piece.format} · {isNew ? 'nova' : `${piece.day}/12`}</span>
            <StatusBadge status={status} />
            {!piece.inMonthPlan && <Tag tone="warn">extra</Tag>}
          </div>
          {isNew ? (
            <div className="flex flex-wrap gap-2">
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Sobre o que é a peça? Ex.: vaga extra no curso de sábado"
                className="min-h-10 w-[min(32rem,80vw)] rounded-md border border-border bg-surface px-3 text-lg font-semibold"
              />
              <select value={format} onChange={(e) => setFormat(e.target.value as PieceFormat)} className="min-h-10 rounded-md border border-border bg-surface px-2 text-sm">
                {FORMATS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
          ) : (
            <h1 className="text-2xl font-semibold tracking-tight">{piece.title}</h1>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button>
            <Download size={16} aria-hidden="true" /> Exportar pacote
          </Button>
          <PrimaryAction status={status} piece={piece} scheduled={scheduled} onSchedule={() => { setScheduleOpen((o) => !o); setView('celular'); }} onSend={() => setSent(true)} onUnlock={() => { setUnlocked(true); setScheduled(null); }} />
        </div>
      </div>
      {isNew && (
        <p className="mb-4 rounded-md bg-surface-raised p-3 text-sm text-text-muted">
          Peça extra, fora do plano do mês: escreva o assunto, a IA monta a arte e o texto no template de {brand.short}. Depois ela vai para aprovação individual.
        </p>
      )}

      {scheduleOpen && status === 'aprovado' && !scheduled && (
        <SchedulePanel
          piece={piece}
          handle={brand.handle}
          onCancel={() => setScheduleOpen(false)}
          onConfirm={(label) => { setScheduled(label); setScheduleOpen(false); }}
        />
      )}

      <div className="grid gap-4 lg:grid-cols-[minmax(280px,420px)_1fr]">
        <div className="flex flex-col gap-3">
          {piece.format !== 'E-mail' && piece.format !== 'WhatsApp' && (
            <div className="flex gap-1 self-start rounded-md border border-border p-0.5 text-xs" role="tablist" aria-label="Como ver a peça">
              {(['arte', 'celular'] as const).map((v) => (
                <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => setView(v)} className={cn('rounded px-2.5 py-1', view === v ? 'bg-accent text-accent-contrast' : 'text-text-muted hover:text-text')}>
                  {v === 'arte' ? 'Arte' : 'No Instagram'}
                </button>
              ))}
            </div>
          )}
          {view === 'celular' && piece.format !== 'E-mail' && piece.format !== 'WhatsApp' ? (
            <PhonePreview companyId={piece.company} caption={copyFor(piece, 'Instagram')} scheduled={scheduled}>
              <PiecePreview companyId={piece.company} headline={current.headline} body={current.body} kicker={course(piece.courseSlug ?? '')?.professor} hue={asset?.hue} image={realPost(piece.id)?.image} className="rounded-none shadow-none" />
            </PhonePreview>
          ) : (
          <div className="text-[18px] sm:text-[20px]">
            <PiecePreview
              companyId={piece.company}
              headline={current.headline}
              body={current.body}
              kicker={course(piece.courseSlug ?? '')?.professor}
              hue={asset?.hue}
              image={realPost(piece.id)?.image}
              slide={slides.length > 1 ? `${slide + 1}/${slides.length}` : undefined}
            />
          </div>
          )}
          {slides.length > 1 && (
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={() => setSlide((s) => Math.max(0, s - 1))}>
                <ChevronLeft size={16} aria-hidden="true" /> Anterior
              </Button>
              <span className="text-sm text-text-muted">Slide {slide + 1} de {slides.length}</span>
              <Button variant="ghost" onClick={() => setSlide((s) => Math.min(slides.length - 1, s + 1))}>
                Próximo <ChevronRight size={16} aria-hidden="true" />
              </Button>
            </div>
          )}
          <p className="text-xs text-text-muted">
            {realPost(piece.id) ? (
              <>Arte real de <b>{brand.handle}</b>, no formato {piece.format.toLowerCase()} da marca.</>
            ) : (
              <>Template <b>{brand.short} · {piece.format}</b> — layout do design da marca; a IA só preenche texto e escolhe a mídia.</>
            )}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Card>
            <CardTitle aside={<span className="text-xs text-text-muted">voz: {brand.short}</span>}>Texto por canal</CardTitle>
            <div className="mb-2 flex flex-wrap gap-1" role="tablist">
              {channels.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  role="tab"
                  aria-selected={channel === ch}
                  onClick={() => { setChannel(ch); setTyped(null); }}
                  className={cn('rounded-md px-2.5 py-1 text-sm', channel === ch ? 'bg-accent text-accent-contrast' : 'text-text-muted hover:bg-surface')}
                >
                  {ch}
                </button>
              ))}
            </div>
            <div className={cn('rounded-md', typing && 'ai-glow')}>
              {typed !== null ? (
                <textarea
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  readOnly={locked || typing}
                  rows={7}
                  className="block w-full rounded-md border border-border bg-surface p-3 text-sm"
                />
              ) : (
                <textarea
                  key={channel + piece.title + locked}
                  defaultValue={copyFor(piece, channel)}
                  readOnly={locked}
                  rows={7}
                  className={cn('block w-full rounded-md border border-border bg-surface p-3 text-sm', locked && 'cursor-not-allowed opacity-70')}
                />
              )}
            </div>
            {typed !== null && !typing && (
              <p className="ai-reveal mt-1 flex items-center gap-1 text-xs text-text-muted">
                <Sparkles size={12} className="text-accent" aria-hidden="true" /> Variação {variant} · Claude Sonnet · US$ 0,01 ·{' '}
                <button type="button" className="text-accent underline" onClick={() => setTyped(null)}>voltar ao original</button>
              </p>
            )}
            {locked && (
              <p className="mt-1 flex items-center gap-1 text-xs text-text-muted">
                <Lock size={12} aria-hidden="true" /> {status === 'em aprovação' ? 'Esperando aprovação: o texto fica travado.' : 'Peça aprovada: para mudar, clique em "Editar" (ela volta para aprovação).'}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <label className="flex min-w-60 flex-1 items-center gap-2 rounded-md border border-border bg-surface px-3">
                <Sparkles size={16} className="text-accent" aria-hidden="true" />
                <input placeholder='Pedir ajuste à IA: "mais curto", "menos institucional"…' className="min-h-10 flex-1 bg-transparent text-sm outline-none" />
              </label>
              <Button onClick={generateVariation} disabled={typing}>
                <RefreshCw size={16} className={typing ? 'animate-spin' : undefined} aria-hidden="true" /> {typing ? 'Escrevendo…' : 'Gerar variação'}
              </Button>
            </div>
          </Card>

          <Card>
            <CardTitle aside={<Link href={`/marketing/${piece.company}/acervo`} className="text-sm text-accent">Buscar no acervo</Link>}>Mídia</CardTitle>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {realPost(piece.id) && (
                <li>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={realPost(piece.id)?.image} alt="Mídia usada na peça" className="block aspect-square w-full rounded-md object-cover ring-2 ring-accent ring-offset-2 ring-offset-surface-raised" />
                </li>
              )}
              {candidates.map((a) => (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => setAssetId(a.id)}
                    aria-pressed={assetId === a.id}
                    title={`${a.type} · ${a.name}`}
                    className={cn('block aspect-square w-full rounded-md', assetId === a.id && !realPost(piece.id) && 'ring-2 ring-accent ring-offset-2 ring-offset-surface-raised')}
                    style={{ background: a.image ? `center / cover no-repeat url(${a.image})` : `linear-gradient(135deg, hsl(${a.hue} 30% 58%), hsl(${a.hue} 25% 28%))` }}
                  />
                </li>
              ))}
            </ul>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardTitle aside={<span className="text-xs text-text-muted">conferido pela IA agora</span>}>Verificação da marca</CardTitle>
              <ul className="ai-verify flex flex-col gap-2 text-sm">
                <li className="flex gap-2"><Check size={16} className="mt-0.5 text-success" aria-hidden="true" /> Tom de voz do guia {brand.short}</li>
                <li className="flex gap-2"><Check size={16} className="mt-0.5 text-success" aria-hidden="true" /> Nenhum termo proibido</li>
                {piece.courseSlug && <li className="flex gap-2"><Check size={16} className="mt-0.5 text-success" aria-hidden="true" /> Data, professor e vagas batem com o curso</li>}
                {piece.company === 'lilibete' && (
                  <li className="flex gap-2"><TriangleAlert size={16} className="mt-0.5 shrink-0 text-[var(--color-warning)]" aria-hidden="true" /> Anvisa: &quot;regenera&quot; é alegação terapêutica</li>
                )}
              </ul>
              {settings.cfo && (
                <>
                  <div className="mt-3 mb-1.5 text-xs font-medium text-text-muted">Publicidade odontológica (CFO)</div>
                  <ul className="ai-verify later flex flex-col gap-1.5 text-sm">
                    <li className="flex gap-2"><Check size={16} className="mt-0.5 text-success" aria-hidden="true" /> Sem promessa de resultado</li>
                    <li className="flex gap-2"><Check size={16} className="mt-0.5 text-success" aria-hidden="true" /> Sem antes e depois de paciente</li>
                    {piece.company === 'clinica' ? (
                      <>
                        <li className="flex gap-2"><Check size={16} className="mt-0.5 text-success" aria-hidden="true" /> Sem preço ou desconto de procedimento</li>
                        <li className="flex gap-2"><TriangleAlert size={16} className="mt-0.5 shrink-0 text-[var(--color-warning)]" aria-hidden="true" /> Falta o nome e o CRO do responsável técnico na arte</li>
                      </>
                    ) : (
                      <li className="flex gap-2"><Check size={16} className="mt-0.5 text-success" aria-hidden="true" /> Sem escassez inventada (vagas vêm das inscrições)</li>
                    )}
                  </ul>
                  <p className="mt-2 text-xs text-text-muted">Regras pré-carregadas; a lista final será validada com o jurídico.</p>
                </>
              )}
            </Card>
            <Card>
              <CardTitle>Link rastreável</CardTitle>
              <div className="flex items-center gap-2 rounded-md border border-border bg-surface px-2 py-1.5 text-xs">
                <Link2 size={14} aria-hidden="true" className="text-text-muted" />
                <span className="flex-1 truncate">spds.link/{piece.id}-{channel.toLowerCase().slice(0, 2)}</span>
                <Copy size={14} aria-hidden="true" className="text-text-muted" />
              </div>
              <p className="mt-2 text-xs text-text-muted">utm_source={channel.toLowerCase()} · utm_campaign={piece.courseSlug ?? brand.id}</p>
            </Card>
          </div>

          {!isNew && <Card>
            <CardTitle>Histórico</CardTitle>
            <ul className="flex flex-col gap-2 text-sm">
              <li className="flex gap-2"><History size={16} className="mt-0.5 text-text-muted" aria-hidden="true" /> <span><b>v3</b> · Operadora trocou a foto do slide 1 · hoje 10:12</span></li>
              <li className="flex gap-2"><History size={16} className="mt-0.5 text-text-muted" aria-hidden="true" /> <span><b>v2</b> · Cissa pediu: &quot;menos institucional, fala do caso clínico&quot; · ontem</span></li>
              <li className="flex gap-2"><History size={16} className="mt-0.5 text-text-muted" aria-hidden="true" /> <span><b>v1</b> · Gerada pela IA a partir do plano de divulgação · Claude Sonnet · US$ 0,04</span></li>
            </ul>
          </Card>}
        </div>
      </div>
    </div>
  );
}

/** O botão principal muda com o status: só dá para enviar o que ainda é rascunho. */
function PrimaryAction({
  status,
  piece,
  scheduled,
  onSchedule,
  onSend,
  onUnlock,
}: {
  status: Piece['status'];
  piece: Piece;
  scheduled: string | null;
  onSchedule: () => void;
  onSend: () => void;
  onUnlock: () => void;
}) {
  if (status === 'rascunho' || status === 'ajustar') {
    return (
      <Button variant="primary" onClick={onSend}>
        <Send size={16} aria-hidden="true" /> {piece.inMonthPlan ? 'Enviar para o lote do mês' : 'Enviar para aprovação'}
      </Button>
    );
  }
  if (status === 'em aprovação') {
    return (
      <span className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--color-warning)] px-3 text-sm text-[var(--color-warning)]">
        <Check size={16} aria-hidden="true" /> Esperando aprovação
      </span>
    );
  }
  if (status === 'aprovado') {
    return (
      <>
        {scheduled ? (
          <span className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-contrast">
            <CalendarClock size={16} aria-hidden="true" /> Agendada · {scheduled}
          </span>
        ) : (
          <Button variant="primary" onClick={onSchedule}>
            <CalendarClock size={16} aria-hidden="true" /> Agendar publicação
          </Button>
        )}
        <Button onClick={onUnlock}><Pencil size={16} aria-hidden="true" /> Editar</Button>
      </>
    );
  }
  return (
    <span className="inline-flex min-h-10 items-center gap-2 rounded-md border border-success px-3 text-sm text-success">
      <Check size={16} aria-hidden="true" /> Publicada em {piece.day}/12
    </span>
  );
}

const PLATFORM_PENDING: readonly Channel[] = ['TikTok', 'LinkedIn', 'YouTube'];

/**
 * Publicação automática: Instagram e e-mail saem direto da central. TikTok, LinkedIn e YouTube
 * dependem de aprovação das plataformas — até lá, a peça sai como pacote pronto para postar.
 */
function SchedulePanel({
  piece,
  handle,
  onCancel,
  onConfirm,
}: {
  piece: Piece;
  handle: string;
  onCancel: () => void;
  onConfirm: (label: string) => void;
}) {
  const brand = company(piece.company);
  const isEmail = piece.format === 'E-mail';
  const [instagram, setInstagram] = useState(!isEmail && brand.channels.includes('Instagram'));
  const [email, setEmail] = useState(isEmail);
  const [date, setDate] = useState(`2026-12-${String(piece.day).padStart(2, '0')}`);
  const [time, setTime] = useState(isEmail ? '08:00' : '10:00');
  const pending = brand.channels.filter((c) => PLATFORM_PENDING.includes(c));
  const targets = [instagram && `Instagram ${handle}`, email && 'E-mail'].filter(Boolean).join(' + ');
  const [, month, day] = date.split('-');

  return (
    <Card className="mb-4">
      <CardTitle aside={<span className="text-xs text-text-muted">sai sozinha no horário, sem ninguém postar</span>}>Agendar publicação</CardTitle>
      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-2">
          <label className="flex min-h-10 items-center gap-2 rounded-md border border-border px-3 text-sm">
            <input type="checkbox" checked={instagram} onChange={(e) => setInstagram(e.target.checked)} disabled={isEmail} />
            <span>Instagram <span className="text-text-muted">{handle} · {piece.format === 'Reels' ? 'reels' : piece.format === 'Stories' ? 'stories' : 'feed'}</span></span>
          </label>
          <label className="flex min-h-10 items-center gap-2 rounded-md border border-border px-3 text-sm">
            <input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} />
            <span>E-mail <span className="text-text-muted">lista {piece.courseSlug ? 'ex-alunos + interessados no curso' : `de ${brand.short}`}</span></span>
          </label>
          {pending.length > 0 && (
            <p className="text-xs text-text-muted">
              {pending.join(', ')}: entram quando a plataforma aprovar a integração. Até lá, use &quot;Exportar pacote&quot; para postar.
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="min-h-10 rounded-md border border-border bg-surface px-2 text-sm" aria-label="Data" />
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="min-h-10 rounded-md border border-border bg-surface px-2 text-sm" aria-label="Horário" />
          </div>
          <p className="text-xs text-text-muted">Melhor horário de {brand.short} nos últimos 60 dias: {isEmail ? '8h' : '10h'}.</p>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
            <Button variant="primary" disabled={!targets} onClick={() => onConfirm(`${Number(day)}/${Number(month)} às ${time} · ${targets}`)}>
              <CalendarClock size={16} aria-hidden="true" /> Confirmar
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

/** Variação fictícia do texto (no sistema real, a IA reescreve pedindo outro ângulo). */
function variationFor(original: string, n: number, brand: string): string {
  const paragraphs = original.split('\n').map((l) => l.trim()).filter(Boolean);
  const core = paragraphs.slice(0, 2).join('\n\n');
  const hooks = ['Você já parou para pensar nisso? 👇', 'Em poucas palavras:', 'Direto ao ponto:'];
  const ctas = [`Salve este post e compartilhe com um colega. ✨`, `Fale com a equipe ${brand} pelo link da bio.`, `Mais no link da bio. 🔗`];
  return `${hooks[n % hooks.length]}\n\n${core}\n\n${ctas[n % ctas.length]}`;
}
