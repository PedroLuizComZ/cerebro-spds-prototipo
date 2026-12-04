'use client';

import {
  Brain,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCheck,
  Film,
  Image as ImageIcon,
  Lightbulb,
  Loader2,
  RefreshCw,
  Sparkles,
  ThumbsDown,
  TrendingUp,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Button, ButtonLink, Card, CardTitle, PageHeader, Tag } from '@/components/ui/kit';
import { ASSETS, COURSES, CompanyId, PROFILE_SETTINGS } from '@/data/mock';
import { cn } from '@/lib/cn';
import { Typewriter } from '@/components/fx/motion';
import { PhonePreview } from '@/components/fx/phone-preview';
import { PiecePreview } from '@/components/piece-preview';
import { useProfile } from '@/lib/use-profile';

type Step = 'briefing' | 'gerando' | 'proposta' | 'enviado';

type Goal = 'turmas' | 'retorno' | 'novos' | 'autoridade' | 'comunidade' | 'bastidores' | 'novidade' | 'produto' | 'datas';

const GOALS: readonly { id: Goal; label: string; hint: string }[] = [
  { id: 'turmas', label: 'Encher as próximas turmas', hint: 'inscrições nos cursos' },
  { id: 'retorno', label: 'Trazer pacientes de volta', hint: 'consultas de manutenção' },
  { id: 'novos', label: 'Atrair gente nova', hint: 'pacientes ou alunos que ainda não conhecem' },
  { id: 'autoridade', label: 'Mostrar conhecimento técnico', hint: 'conteúdo que ensina, reputação' },
  { id: 'comunidade', label: 'Aproximar da comunidade', hint: 'conversa, enquetes, respostas' },
  { id: 'bastidores', label: 'Mostrar a equipe e os bastidores', hint: 'quem cuida, como é por dentro' },
  { id: 'novidade', label: 'Apresentar uma novidade', hint: 'curso, serviço ou produto novo' },
  { id: 'produto', label: 'Divulgar os produtos', hint: 'loja e kits' },
  { id: 'datas', label: 'Aproveitar as datas do mês', hint: 'férias, datas comemorativas' },
];

const DEFAULT_GOALS: Readonly<Record<CompanyId, readonly Goal[]>> = {
  instituto: ['turmas', 'autoridade'],
  clinica: ['retorno', 'bastidores'],
  care360: ['comunidade', 'novidade'],
  lilibete: ['produto', 'novidade'],
  edu: ['autoridade', 'comunidade'],
  cissa: ['autoridade', 'comunidade'],
  grupo: ['bastidores', 'novidade'],
};

const MAX_GOALS = 3;

type Objective = 'Inscrições' | 'Autoridade' | 'Relacionamento' | 'Bastidores';

interface Proposal {
  readonly id: string;
  readonly week: number;
  readonly date: string;
  readonly format: string;
  readonly channel: string;
  readonly title: string;
  readonly objective: Objective;
  readonly why: string;
  readonly assetId?: string;
}

/** Proposta fictícia: na versão real, sai da IA com o briefing + guia da marca + resultados + acervo. */
function proposalFor(id: CompanyId, name: string): Proposal[] {
  if (id === 'instituto') {
    return [
      { id: 'n1', week: 1, date: '05/01 seg', format: 'Carrossel', channel: 'Instagram', title: 'Agenda do 1º semestre: 9 imersões', objective: 'Inscrições', why: 'O post "Agenda de outubro" foi o 2º mais salvo do ano.', assetId: 'a6' },
      { id: 'n2', week: 1, date: '07/01 qua', format: 'Reels', channel: 'Instagram + TikTok', title: 'Prof. Fabiano: por que oclusão ainda assusta', objective: 'Inscrições', why: 'Trecho da aula do Prof. Fabiano — vídeo do acervo nunca usado.', assetId: 'a5' },
      { id: 'n3', week: 1, date: '08/01 qui', format: 'E-mail', channel: 'E-mail', title: 'Oclusão: últimas condições do lote', objective: 'Inscrições', why: 'E-mails de curso abrem ~40%. Segmento: ex-alunos + lista de interesse.' },
      { id: 'n14', week: 1, date: '09/01 sex', format: 'Stories', channel: 'Instagram', title: 'Enquete: sua maior dúvida em oclusão', objective: 'Relacionamento', why: 'As respostas viram pauta do carrossel técnico da semana 2.' },
      { id: 'n4', week: 2, date: '12/01 seg', format: 'Carrossel', channel: 'Instagram', title: '3 erros no ajuste oclusal (e como evitar)', objective: 'Autoridade', why: 'Conteúdo técnico teve 2,1× mais compartilhamentos que institucional em outubro e novembro.' },
      { id: 'n5', week: 2, date: '14/01 qua', format: 'Reels', channel: 'Instagram + TikTok', title: 'Depoimento: o que mudou no meu consultório', objective: 'Inscrições', why: 'Depoimentos geraram 3× mais cliques no link que posts institucionais.', assetId: 'a1' },
      { id: 'n6', week: 2, date: '15/01 qui', format: 'WhatsApp', channel: 'WhatsApp', title: 'Lista VIP: condição para quem fez outro curso', objective: 'Inscrições', why: 'Divulgação 7 de 10 de Oclusão. Link com código #OCL-WA.' },
      { id: 'n12', week: 2, date: '16/01 sex', format: 'Estático', channel: 'Instagram', title: 'Quem é o Prof. Fabiano Marson', objective: 'Autoridade', why: 'Posts que apresentam o professor geram confiança antes da decisão de compra.', assetId: 'a4' },
      { id: 'n7', week: 3, date: '19/01 seg', format: 'Stories', channel: 'Instagram', title: 'Bastidores: preparando os modelos de gesso', objective: 'Bastidores', why: 'Stories de bastidores mantêm o alcance entre posts de venda.', assetId: 'a6' },
      { id: 'n15', week: 3, date: '19/01 seg', format: 'E-mail', channel: 'E-mail', title: 'Oclusão: última chamada', objective: 'Inscrições', why: 'Segundo e-mail do mês, para quem abriu o primeiro e não se inscreveu.' },
      { id: 'n8', week: 3, date: '20/01 ter', format: 'Stories', channel: 'Instagram', title: 'Oclusão: ainda há vagas', objective: 'Inscrições', why: 'Divulgação 8 de 10. O número de vagas sai das inscrições do dia (hoje, 16 de 20): a IA nunca inventa escassez.' },
      { id: 'n9', week: 3, date: '22/01 qui', format: 'Stories', channel: 'Instagram', title: 'Amanhã! Contagem regressiva', objective: 'Inscrições', why: 'Divulgação 9 de 10.' },
      { id: 'n10', week: 4, date: '27/01 ter', format: 'Reels', channel: 'Instagram + TikTok', title: 'Melhores momentos — Oclusão jan/27', objective: 'Bastidores', why: 'Divulgação 10 de 10 (pós-curso): alimenta a próxima turma e o acervo.' },
      { id: 'n11', week: 4, date: '29/01 qui', format: 'Carrossel', channel: 'Instagram', title: 'Laser Full Experience: turma de março aberta', objective: 'Inscrições', why: 'O próximo curso começa a ser divulgado com 60 dias de antecedência.', assetId: 'a2' },
    ];
  }
  return [
    { id: 'g1', week: 1, date: '06/01 ter', format: 'Carrossel', channel: 'Instagram', title: `${name}: o que vem em 2027`, objective: 'Relacionamento', why: 'Abrir o ano retomando contato com quem já conhece o perfil.', assetId: 'a12' },
    { id: 'g2', week: 1, date: '08/01 qui', format: 'E-mail', channel: 'E-mail', title: 'Volta das férias: agenda aberta', objective: 'Relacionamento', why: 'A base abre ~40% dos e-mails; é o canal mais barato de lembrar.' },
    { id: 'g3', week: 2, date: '13/01 ter', format: 'Reels', channel: 'Instagram', title: 'Bastidor da rotina — de volta ao trabalho', objective: 'Bastidores', why: 'Vídeo do acervo nunca usado.', assetId: 'a7' },
    { id: 'g4', week: 2, date: '15/01 qui', format: 'Carrossel', channel: 'Instagram', title: 'Dúvida frequente respondida', objective: 'Autoridade', why: 'Conteúdo educativo foi o mais salvo em novembro.' },
    { id: 'g5', week: 3, date: '20/01 ter', format: 'Stories', channel: 'Instagram', title: 'Caixinha de perguntas', objective: 'Relacionamento', why: 'Gera pautas para fevereiro.' },
    { id: 'g6', week: 3, date: '22/01 qui', format: 'Carrossel', channel: 'Instagram', title: 'Por dentro de um caso', objective: 'Autoridade', why: 'Alterna com relacionamento para não ficar só institucional.' },
    { id: 'g7', week: 4, date: '28/01 qua', format: 'E-mail', channel: 'E-mail', title: 'Resumo do mês + convite', objective: 'Relacionamento', why: 'Fecha o mês com chamada para ação.' },
  ];
}

const OBJECTIVE_TONE: Readonly<Record<Objective, 'warn' | 'ok' | 'default'>> = {
  'Inscrições': 'warn', Autoridade: 'ok', Relacionamento: 'default', Bastidores: 'default',
};

export default function PlanMonthPage() {
  const profile = useProfile();
  const settings = PROFILE_SETTINGS[profile.id];
  const base = `/marketing/${profile.id}`;
  const [step, setStep] = useState<Step>('briefing');
  const [goals, setGoals] = useState<readonly string[]>(DEFAULT_GOALS[profile.id]);
  const [customGoals, setCustomGoals] = useState<readonly string[]>([]);
  const [goalDraft, setGoalDraft] = useState('');
  const [highlights, setHighlights] = useState<readonly string[]>([]);
  const [highlightDraft, setHighlightDraft] = useState('');
  const courseSuggestions = profile.id === 'instituto' ? COURSES.filter((c) => c.isoStart >= '2027-01-01' && c.isoStart < '2027-02-01').map((c) => `${c.title} · ${c.dates}`) : [];
  const toggleGoal = (id: string) =>
    setGoals((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : prev.length >= MAX_GOALS ? prev : [...prev, id]));
  const addCustomGoal = () => {
    const label = goalDraft.trim();
    if (!label) return;
    setCustomGoals((prev) => [...prev, label]);
    setGoals((prev) => (prev.length >= MAX_GOALS ? prev : [...prev, label]));
    setGoalDraft('');
  };
  const addHighlight = (text: string) => {
    const t = text.trim();
    if (t && !highlights.includes(t)) setHighlights((prev) => [...prev, t]);
  };
  const [removed, setRemoved] = useState<ReadonlySet<string>>(new Set());
  const [swaps, setSwaps] = useState<Readonly<Record<string, number>>>({});
  const [thinking, setThinking] = useState<ReadonlySet<string>>(new Set());
  const [adjust, setAdjust] = useState('');
  const [replanning, setReplanning] = useState(false);
  const [replanCount, setReplanCount] = useState(0);
  const [replanNote, setReplanNote] = useState<string | null>(null);
  const [preview, setPreview] = useState<Proposal | null>(null);
  const regenerate = (id: string) => {
    if (thinking.has(id)) return;
    setThinking((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setSwaps((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
      setThinking((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 1600);
  };
  const replan = () => {
    const ask = adjust.trim();
    if (!ask || replanning) return;
    setReplanning(true);
    setReplanNote(null);
    setTimeout(() => {
      const ids = proposalFor(profile.id, profile.short).map((x) => x.id);
      const changed = [ids[1], ids[5], ids[9]].filter((x): x is string => Boolean(x));
      setSwaps((prev) => {
        const next = { ...prev };
        changed.forEach((id) => { next[id] = (next[id] ?? 0) + 1; });
        return next;
      });
      setReplanCount((n) => n + 1);
      setReplanning(false);
      setReplanNote(`Plano ajustado conforme "${ask}": ${changed.length} peças trocadas, o resto mantido.`);
      setAdjust('');
    }, 2800);
  };
  const proposal = proposalFor(profile.id, profile.short).map((p) => withSwap(p, swaps[p.id] ?? 0));
  const kept = proposal.filter((p) => !removed.has(p.id));
  const planned = rhythmOf(proposalFor(profile.id, profile.short));
  const [rhythm, setRhythm] = useState(planned);
  const rhythmChanged = rhythm.posts !== planned.posts || rhythm.stories !== planned.stories || rhythm.emails !== planned.emails;
  const sales = kept.filter((p) => p.objective === 'Inscrições').length;

  return (
    <div className="mx-auto max-w-6xl">
      <Link href={`${base}/calendario`} className="mb-3 inline-flex items-center gap-1 text-sm text-text-muted hover:text-text">
        <ArrowLeft size={16} aria-hidden="true" /> Calendário
      </Link>
      <PageHeader
        eyebrow={profile.name}
        title="Planejar janeiro com IA"
        subtitle="Você dá a direção, a IA propõe o plano do mês, vocês ajustam e mandam para aprovação. Só depois a IA cria as peças."
      />
      <Stepper step={step} />

      {step === 'briefing' && (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-4">
            <Card>
              <CardTitle aside={<span className="text-xs text-text-muted">até {MAX_GOALS}, na ordem de prioridade</span>}>1. O que vocês querem neste mês?</CardTitle>
              <div className="flex flex-wrap gap-2">
                {[...GOALS.map((g) => ({ id: g.id as string, label: g.label, hint: g.hint })), ...customGoals.map((c) => ({ id: c, label: c, hint: 'objetivo de vocês' }))].map((g) => {
                  const order = goals.indexOf(g.id);
                  const on = order >= 0;
                  const full = !on && goals.length >= MAX_GOALS;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => toggleGoal(g.id)}
                      aria-pressed={on}
                      disabled={full}
                      title={g.hint}
                      className={cn(
                        'flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-left text-sm transition',
                        on ? 'border-accent bg-accent text-accent-contrast' : 'border-border hover:border-text-muted',
                        full && 'opacity-40',
                      )}
                    >
                      {on && <span className="flex size-5 items-center justify-center rounded-full bg-accent-contrast text-[11px] font-semibold text-accent">{order + 1}</span>}
                      <span>{g.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  value={goalDraft}
                  onChange={(e) => setGoalDraft(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') addCustomGoal(); }}
                  placeholder='Criar outro objetivo: "lançar o curso de março", "falar mais de prevenção"…'
                  className="min-h-10 flex-1 rounded-md border border-border bg-surface px-3 text-sm"
                />
                <Button onClick={addCustomGoal}>Adicionar</Button>
              </div>
              {goals.length > 0 && (
                <p className="mt-2 text-xs text-text-muted">
                  A IA vai priorizar: {goals.map((g) => GOALS.find((x) => x.id === g)?.label ?? g).join(' → ')}.
                </p>
              )}
            </Card>

            <Card>
              <CardTitle aside={<span className="text-xs text-text-muted">opcional</span>}>2. Tem algo importante no mês?</CardTitle>
              <p className="mb-2 text-sm text-text-muted">Uma data, uma oferta, um evento. Escreva do seu jeito.</p>
              {highlights.length > 0 && (
                <ul className="mb-2 flex flex-wrap gap-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex min-h-9 items-center gap-1.5 rounded-full bg-surface px-3 text-sm ring-1 ring-border">
                      {h}
                      <button type="button" aria-label={`Remover ${h}`} onClick={() => setHighlights((prev) => prev.filter((x) => x !== h))} className="text-text-muted hover:text-text"><X size={14} aria-hidden="true" /></button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex gap-2">
                <input
                  value={highlightDraft}
                  onChange={(e) => setHighlightDraft(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { addHighlight(highlightDraft); setHighlightDraft(''); } }}
                  placeholder='Ex.: "volta das férias dia 12", "condição especial até dia 20"'
                  className="min-h-10 flex-1 rounded-md border border-border bg-surface px-3 text-sm"
                />
                <Button onClick={() => { addHighlight(highlightDraft); setHighlightDraft(''); }}>Adicionar</Button>
              </div>
              {courseSuggestions.filter((c) => !highlights.includes(c)).length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-text-muted">
                  <span>Dos cursos cadastrados aqui:</span>
                  {courseSuggestions.filter((c) => !highlights.includes(c)).map((c) => (
                    <button key={c} type="button" onClick={() => addHighlight(c)} className="rounded-full border border-dashed border-border px-2.5 py-1 hover:border-accent hover:text-text">
                      + {c}
                    </button>
                  ))}
                </div>
              )}
            </Card>

            <Card>
              <CardTitle>3. Volume e canais</CardTitle>
              <div className="grid gap-4 sm:grid-cols-3">
                <Rhythm label="Posts no mês" value={rhythm.posts} onChange={(v) => setRhythm((r) => ({ ...r, posts: v }))} />
                <Rhythm label="Stories no mês" value={rhythm.stories} onChange={(v) => setRhythm((r) => ({ ...r, stories: v }))} />
                <Rhythm label="E-mails no mês" value={rhythm.emails} onChange={(v) => setRhythm((r) => ({ ...r, emails: v }))} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.channels.map((ch) => (
                  <label key={ch} className="flex min-h-9 items-center gap-2 rounded-md border border-border px-3 text-sm">
                    <input type="checkbox" defaultChecked /> {ch}
                  </label>
                ))}
              </div>
            </Card>

            <Card>
              <CardTitle>4. Algo mais? (opcional)</CardTitle>
              <textarea
                rows={3}
                defaultValue={profile.id === 'instituto' ? 'Foco total em encher Oclusão. Reaproveitar depoimentos de 2025. Nada de post institucional sem chamada.' : ''}
                placeholder='Ex.: "menos institucional", "usar mais vídeo", "evitar falar de preço"'
                className="w-full rounded-md border border-border bg-surface p-3 text-sm"
              />
            </Card>

            <div className="flex justify-end">
              <Button variant="primary" className="min-h-11 px-5" onClick={() => setStep('gerando')}>
                <Sparkles size={16} aria-hidden="true" /> Gerar proposta de plano
              </Button>
            </div>
          </div>

          <Card className="h-fit">
            <CardTitle>O que a IA vai levar em conta</CardTitle>
            <ul className="flex flex-col gap-3 text-sm">
              <Input icon={BookOpen} title="Guia da marca">{profile.tone}</Input>
              <Input icon={TrendingUp} title="O que funcionou nos últimos 60 dias">Depoimentos: 3× mais cliques. Conteúdo técnico: 2× mais salvos. Institucional: pior alcance.</Input>
              <Input icon={ThumbsDown} title="O que foi reprovado antes">&quot;Menos institucional, fala do caso clínico&quot; (Cissa) e mais 4 comentários.</Input>
              <Input icon={ImageIcon} title="Acervo disponível">{ASSETS.filter((a) => a.companies.includes(profile.id) && a.usedIn === 0).length} mídias desta marca nunca usadas.</Input>
              {settings.cadence && <Input icon={Lightbulb} title="Plano de divulgação dos cursos">10 divulgações por curso, até a data.</Input>}
            </ul>
          </Card>
        </div>
      )}

      {step === 'gerando' && <Generating companyId={profile.id} onDone={() => setStep('proposta')} />}

      {step === 'proposta' && (
        <div className="flex flex-col gap-4">
          {rhythmChanged && (
            <p className="rounded-md bg-[var(--color-warning-bg)] p-3 text-sm text-[var(--color-warning)]">
              Você pediu {rhythm.posts} posts, {rhythm.stories} stories e {rhythm.emails} e-mails. No protótipo o plano é fixo; no sistema real a IA monta a pauta com esse volume.
            </p>
          )}
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Card>
              <CardTitle aside={<Tag>Claude Opus · US$ 0,38</Tag>}>Estratégia proposta</CardTitle>
              <Typewriter
                segments={
                  profile.id === 'instituto'
                    ? [
                        { text: 'Janeiro tem um objetivo: encher Oclusão na Prática', bold: true },
                        { text: ` (4 de 20 vagas, curso em 23/01). ${sales} das ${kept.length} peças puxam inscrições; o resto mantém autoridade e alcance.` },
                        { br: true, text: `As 5 divulgações de Oclusão que faltam estão no plano, e o volume segue o que vocês pediram: ${planned.posts} posts, ${planned.stories} stories e ${planned.emails} e-mails. O Laser Full Experience de março começa a ser divulgado no fim do mês, com 60 dias de antecedência.` },
                        { br: true, muted: true, text: 'Por que assim: em outubro e novembro, depoimentos trouxeram 3× mais cliques que posts institucionais, e e-mails de curso abriram 41%.' },
                      ]
                    : [
                        { text: 'Janeiro é para retomar o contato', bold: true },
                        { text: ' depois das festas: relacionamento e conteúdo útil, sem tom institucional.' },
                        { br: true, muted: true, text: 'Por que assim: o conteúdo educativo foi o mais salvo em novembro, e o e-mail é o canal mais barato para lembrar a base.' },
                      ]
                }
              />
            </Card>
            <Card>
              <CardTitle>Mix do mês</CardTitle>
              <Mix items={kept} />
            </Card>
          </div>

          <div className={cn('rounded-lg', replanning && 'ai-glow')}>
          <Card className="relative overflow-hidden p-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
              <h2 className="text-sm font-semibold">Plano proposto · {kept.length} peças</h2>
              {replanning ? (
                <span className="flex items-center gap-2 text-xs"><Loader2 size={14} className="animate-spin text-accent" aria-hidden="true" /><span className="ai-shimmer">Reajustando o plano inteiro…</span></span>
              ) : (
                <span className="text-xs text-text-muted">Remova, troque ou peça outra versão de qualquer item.</span>
              )}
            </div>
            {replanNote && !replanning && (
              <div className="ai-reveal flex items-start gap-2 border-b border-border bg-surface px-4 py-2.5 text-sm">
                <Sparkles size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{replanNote} <span className="text-text-muted">· Claude Opus · US$ 0,21</span></span>
              </div>
            )}
            {[1, 2, 3, 4].map((week) => {
              const items = proposal.filter((p) => p.week === week);
              const offset = proposal.filter((p) => p.week < week).length;
              if (items.length === 0) return null;
              return (
                <div key={week}>
                  <div className="bg-surface px-4 py-1.5 text-xs font-medium text-text-muted">Semana {week}</div>
                  <ul className={cn('divide-y divide-border transition', replanning && 'pointer-events-none opacity-40 blur-[1.5px]')}>
                    {items.map((p, idx) => {
                      const out = removed.has(p.id);
                      const asset = ASSETS.find((a) => a.id === p.assetId);
                      const swapCount = swaps[p.id] ?? 0;
                      const busy = thinking.has(p.id);
                      const delay = replanCount > 0 ? (offset + idx) * 70 : swapCount > 0 ? 0 : 900 + (offset + idx) * 110;
                      return (
                        <li key={`${p.id}-${swapCount}-${replanCount}`} className={cn('ai-reveal relative flex flex-wrap items-start gap-3 px-4 py-3', out && 'opacity-40', busy && 'bg-surface')} style={{ '--d': `${delay}ms` } as React.CSSProperties}>
                          {busy && <span className="ai-scan rounded-none" style={{ animationIterationCount: 'infinite', animationDuration: '1.2s' }} aria-hidden="true" />}
                          <span className="w-20 shrink-0 text-xs text-text-muted">{p.date}</span>
                          <button type="button" onClick={() => setPreview(p)} aria-label={`Ver prévia: ${p.title}`} className="lift shrink-0 rounded-md">
                          <span
                            className="flex size-11 shrink-0 items-center justify-center rounded-md"
                            style={{ background: asset?.image ? `center / cover no-repeat url(${asset.image})` : asset ? `linear-gradient(135deg, hsl(${asset.hue} 30% 58%), hsl(${asset.hue} 25% 28%))` : 'var(--color-border)' }}
                            title={asset ? `Mídia sugerida: ${asset.type}` : 'Sem mídia — peça só de texto/arte'}
                          >
                            {asset?.image ? null : asset?.kind === 'vídeo' ? <Film size={16} className="text-white/80" aria-hidden="true" /> : asset ? <ImageIcon size={16} className="text-white/80" aria-hidden="true" /> : null}
                          </span>
                          </button>
                          <div className="min-w-56 flex-1">
                            <div className={cn('text-sm font-medium', out && 'line-through')}>
                              {busy ? <span className="ai-shimmer">Pensando em outra sugestão…</span> : <><button type="button" onClick={() => setPreview(p)} className="text-left hover:text-accent hover:underline">{p.title}</button> {swapCount > 0 && <Tag tone="ok">nova sugestão · US$ 0,02</Tag>}</>}
                            </div>
                            <div className="text-xs text-text-muted">{p.format === p.channel ? p.format : `${p.format} · ${p.channel}`}</div>
                            <div className="mt-1 flex items-start gap-1 text-xs text-text-muted">
                              <Lightbulb size={12} className="mt-0.5 shrink-0" aria-hidden="true" /> {p.why}
                            </div>
                          </div>
                          <Tag tone={OBJECTIVE_TONE[p.objective]}>{p.objective}</Tag>
                          <div className="flex gap-1">
                            <button type="button" title="Outra sugestão (usa IA)" aria-label="Outra sugestão" disabled={busy} onClick={() => regenerate(p.id)} className="touch-target flex items-center justify-center rounded-md text-text-muted hover:bg-surface hover:text-text disabled:text-accent">
                              <RefreshCw size={16} className={busy ? 'animate-spin' : undefined} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              title={out ? 'Manter' : 'Remover'}
                              aria-label={out ? 'Manter' : 'Remover'}
                              onClick={() =>
                                setRemoved((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(p.id)) next.delete(p.id);
                                  else next.add(p.id);
                                  return next;
                                })
                              }
                              className="touch-target flex items-center justify-center rounded-md text-text-muted hover:bg-surface hover:text-text"
                            >
                              {out ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </Card>
          </div>

          <Card className="flex flex-wrap items-center gap-3">
            <label className="flex min-w-64 flex-1 items-center gap-2 rounded-md border border-border bg-surface px-3">
              <Sparkles size={16} className="text-accent" aria-hidden="true" />
              <input
                value={adjust}
                onChange={(e) => setAdjust(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') replan(); }}
                disabled={replanning}
                placeholder='Pedir ajuste no plano inteiro: "mais vídeo", "um post por dia útil"…'
                className="min-h-10 flex-1 bg-transparent text-sm outline-none"
              />
            </label>
            <Button onClick={replan} disabled={!adjust.trim() || replanning}>
              {replanning ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Sparkles size={16} aria-hidden="true" />} {replanning ? 'Ajustando…' : 'Ajustar plano'}
            </Button>
            {preview && (
              <PlanItemPreview
                item={preview}
                companyId={profile.id}
                onClose={() => setPreview(null)}
                onSwap={() => { regenerate(preview.id); setPreview(null); }}
              />
            )}
            <Button onClick={() => setStep('briefing')}>Voltar ao briefing</Button>
            <Button variant="primary" className="min-h-11" onClick={() => setStep('enviado')}>
              <CheckCheck size={16} aria-hidden="true" /> Enviar para aprovação
            </Button>
          </Card>
        </div>
      )}

      {step === 'enviado' && (
        <Card className="ai-reveal grid gap-8 p-6 md:grid-cols-[1.3fr_1fr] md:p-8">
          <div className="flex flex-col">
            <span className="ai-pop mb-4 flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCheck size={28} aria-hidden="true" />
            </span>
            <h2 className="text-2xl">Plano de janeiro enviado</h2>
            <p className="mt-2 text-sm text-text-muted">
              Os aprovadores da marca recebem um aviso no WhatsApp. Quando o plano for aprovado, a IA cria as {kept.length} peças como rascunho no
              calendário, já no template da marca, com a mídia sugerida e o link rastreável. Aí é só revisar e aprovar o mês.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href={`/aprovacoes?marca=${profile.id}`} variant="primary">Ver como fica na aprovação</ButtonLink>
              <ButtonLink href={`${base}/calendario`}>Ir para o calendário</ButtonLink>
            </div>
          </div>
          <div className="rounded-lg bg-surface p-5">
            <div className="mb-3 text-xs font-medium tracking-wide text-text-muted uppercase">O que acontece agora</div>
            <ol className="relative flex flex-col gap-4 text-sm">
              <span className="absolute top-2 bottom-2 left-[9px] w-0.5 bg-border" aria-hidden="true" />
              <Flow done>Plano proposto pela IA e ajustado</Flow>
              <Flow active>Plano aprovado</Flow>
              <Flow>IA cria as peças (rascunhos)</Flow>
              <Flow>Operadora revisa e ajusta</Flow>
              <Flow>Mês aprovado em lote → publicação</Flow>
            </ol>
          </div>
        </Card>
      )}
    </div>
  );
}

const STEPS: readonly { id: Step; label: string; hint: string }[] = [
  { id: 'briefing', label: 'Briefing', hint: 'vocês dão a direção' },
  { id: 'gerando', label: 'IA monta o plano', hint: 'pauta com o porquê de cada peça' },
  { id: 'proposta', label: 'Ajustar o plano', hint: 'trocar, remover, pedir ajuste' },
  { id: 'enviado', label: 'Aprovação', hint: 'aprovadores recebem no celular' },
];

/** Os 4 passos como uma barra de progresso na largura toda, com a linha preenchendo até o passo atual. */
function Stepper({ step }: { step: Step }) {
  const current = STEPS.findIndex((s) => s.id === step);
  const fill = (current / (STEPS.length - 1)) * 100;
  return (
    <div className="mb-6 rounded-lg border border-border bg-surface-raised px-4 pt-4 pb-3 sm:px-6">
      <div className="mb-3 flex items-center justify-between text-xs text-text-muted">
        <span className="font-medium tracking-wide uppercase">Passo {current + 1} de {STEPS.length}</span>
        <span>{STEPS[current]?.label}</span>
      </div>
      <ol className="relative grid grid-cols-4">
        <span className="absolute top-4 right-[12.5%] left-[12.5%] h-0.5 rounded-full bg-border" aria-hidden="true" />
        <span
          className="absolute top-4 left-[12.5%] h-0.5 rounded-full bg-accent transition-[width] duration-700 ease-out"
          style={{ width: `calc(${fill}% * 0.75)` }}
          aria-hidden="true"
        />
        {STEPS.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s.id} className="relative flex flex-col items-center gap-1.5 text-center" aria-current={active ? 'step' : undefined}>
              <span
                className={cn(
                  'flex size-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition',
                  done && 'border-accent bg-accent text-accent-contrast',
                  active && 'border-accent bg-surface-raised text-accent ring-4 ring-accent/15',
                  !done && !active && 'border-border bg-surface-raised text-text-muted',
                )}
              >
                {done ? <Check size={16} aria-hidden="true" /> : i + 1}
              </span>
              <span className={cn('text-sm', active ? 'font-semibold' : done ? 'text-text' : 'text-text-muted')}>{s.label}</span>
              <span className="hidden text-xs text-text-muted sm:block">{s.hint}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const GENERATING_LINES: readonly { line: string; detail: string }[] = [
  { line: 'Lendo o guia de linguagem e as regras da marca', detail: 'Brandbook, guia de linguagem, 48 peças aprovadas e as normas do CFO' },
  { line: 'Analisando o que funcionou nos últimos 60 dias', detail: 'Depoimentos: 3× mais cliques · conteúdo técnico: 2× mais salvos' },
  { line: 'Encaixando a divulgação dos cursos e as datas do mês', detail: 'Oclusão na Prática (23/01): faltam 5 de 10 divulgações' },
  { line: 'Escolhendo mídias do acervo nunca usadas', detail: '' },
  { line: 'Escrevendo o plano e a justificativa de cada peça', detail: '14 peças, uma por uma' },
];

function Generating({ companyId, onDone }: { companyId: CompanyId; onDone: () => void }) {
  const [done, setDone] = useState(0);
  const media = ASSETS.filter((a) => a.image && a.companies.includes(companyId)).slice(0, 6);
  useEffect(() => {
    if (done >= GENERATING_LINES.length) {
      const t = setTimeout(onDone, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDone((d) => d + 1), done === 3 ? 1500 : 1000);
    return () => clearTimeout(t);
  }, [done, onDone]);
  return (
    <div className="ai-glow w-full rounded-lg">
      <Card className="grid gap-8 py-8 md:grid-cols-[1fr_280px] md:px-8">
        <div>
        <p className="mb-5 flex items-center gap-2 text-base font-medium">
          <Sparkles size={18} className="text-accent" aria-hidden="true" />
          <span className={done < GENERATING_LINES.length ? 'ai-shimmer' : undefined}>A IA está montando o plano de janeiro</span>
        </p>
        <ul className="flex flex-col gap-3.5 text-sm">
          {GENERATING_LINES.map(({ line, detail }, i) => (
            <li key={line} className={cn('flex items-start gap-2', i > done && 'text-text-muted opacity-60')}>
              <span className="mt-0.5">
                {i < done ? <Check size={16} className="ai-pop text-success" aria-hidden="true" /> : i === done ? <Loader2 size={16} className="animate-spin text-accent" aria-hidden="true" /> : <span className="block size-4" />}
              </span>
              <div className="flex-1">
                <div className={i === done ? 'ai-shimmer' : undefined}>{line}</div>
                {i <= done && detail && <div className="ai-reveal text-xs text-text-muted">{detail}</div>}
                {i === 3 && i <= done && media.length > 0 && (
                  <div className="mt-2 flex gap-1.5">
                    {media.map((a, k) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={a.id} src={a.image} alt="" className="ai-pop size-10 rounded-md object-cover" style={{ '--d': `${k * 160}ms` } as React.CSSProperties} />
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
        </div>
        <ThinkingOrb progress={Math.min(1, done / GENERATING_LINES.length)} />
      </Card>
    </div>
  );
}

/** O "cérebro" pensando: anel colorido girando, núcleo pulsando e o progresso das etapas. */
function ThinkingOrb({ progress }: { progress: number }) {
  const pct = Math.round(progress * 100);
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <div className="relative flex size-40 items-center justify-center">
        <span className="ai-orb-ring absolute inset-0 rounded-full" aria-hidden="true" />
        <span className="absolute inset-[10px] rounded-full bg-surface-raised" aria-hidden="true" />
        <span className="ai-orb-core relative flex size-20 items-center justify-center rounded-full bg-accent text-accent-contrast shadow-lg">
          {pct >= 100 ? <Check size={34} className="ai-pop" aria-hidden="true" /> : <Brain size={34} aria-hidden="true" />}
        </span>
      </div>
      <div className="w-full max-w-[220px]">
        <div className="h-1.5 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out" style={{ width: `${Math.max(6, pct)}%` }} />
        </div>
        <p className="mt-2 text-center text-xs text-text-muted tabular-nums">{pct >= 100 ? 'Plano pronto' : `${pct}%`}</p>
      </div>
    </div>
  );
}

function Rhythm({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-text-muted">{label}</span>
      <input type="number" min={0} value={value} onChange={(e) => onChange(Number(e.target.value) || 0)} className="min-h-10 w-full rounded-md border border-border bg-surface px-3 text-sm" />
    </label>
  );
}

/** Volume do mês que a pauta entrega — é o valor inicial do briefing, para os dois baterem. */
function rhythmOf(items: readonly Proposal[]) {
  return {
    posts: items.filter((p) => ['Carrossel', 'Reels', 'Estático'].includes(p.format)).length,
    stories: items.filter((p) => p.format === 'Stories').length,
    emails: items.filter((p) => p.format === 'E-mail').length,
  };
}

const ALTERNATIVES: Readonly<Record<Objective, readonly string[]>> = {
  'Inscrições': ['Pergunta de aluno: vale a pena o presencial?', 'Quanto tempo leva para aplicar no consultório', 'O que você leva para casa no fim do curso'],
  Autoridade: ['Mito ou verdade, em 4 slides', 'Caso comentado pelo professor', 'Checklist para imprimir e deixar no consultório'],
  Relacionamento: ['Pergunta da semana nos stories', 'O que vem por aí em 2027', 'Quem faz o grupo: a equipe'],
  Bastidores: ['Um dia no Instituto', 'Montando a sala para a turma', 'Café com os alunos no intervalo'],
};

/** "Outra sugestão": troca o tema mantendo data, formato e objetivo. */
function withSwap(p: Proposal, n: number): Proposal {
  if (n === 0) return p;
  const options = ALTERNATIVES[p.objective];
  const seed = [...p.id].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return { ...p, title: options[(n - 1 + seed) % options.length]!, why: 'Nova sugestão da IA, no mesmo objetivo e data. Clique de novo para ver outra.' };
}

function Input({ icon: Icon, title, children }: { icon: typeof BookOpen; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <Icon size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
      <span>
        <b className="block">{title}</b>
        <span className="text-text-muted">{children}</span>
      </span>
    </li>
  );
}

function Mix({ items }: { items: readonly Proposal[] }) {
  const objectives: Objective[] = ['Inscrições', 'Autoridade', 'Relacionamento', 'Bastidores'];
  const total = Math.max(1, items.length);
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {objectives.map((o, i) => {
        const n = items.filter((p) => p.objective === o).length;
        if (n === 0) return null;
        return (
          <li key={o}>
            <div className="flex justify-between"><span>{o}</span><span className="text-text-muted">{n} · {Math.round((n / total) * 100)}%</span></div>
            <div className="mt-1 h-2 rounded-full bg-border"><div className="ai-grow h-full rounded-full bg-accent" style={{ width: `${(n / total) * 100}%`, '--d': `${300 + i * 150}ms` } as React.CSSProperties} /></div>
          </li>
        );
      })}
      <li className="pt-1 text-xs text-text-muted">
        {items.filter((p) => p.format === 'Reels').length} vídeo(s) · {items.filter((p) => p.format === 'E-mail').length} e-mail(s) · {items.filter((p) => p.assetId).length} com mídia do acervo
      </li>
    </ul>
  );
}

function Flow({ children, done, active }: { children: React.ReactNode; done?: boolean; active?: boolean }) {
  return (
    <li className="relative flex items-center gap-3">
      <span
        className={cn(
          'relative z-10 flex size-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px]',
          done ? 'border-success bg-success text-white' : active ? 'border-accent bg-surface' : 'border-border bg-surface text-text-muted',
        )}
      >
        {done ? <Check size={11} aria-hidden="true" /> : active ? <span className="size-2 animate-pulse rounded-full bg-accent" /> : null}
      </span>
      <span className={cn(done ? 'text-text' : active ? 'font-medium' : 'text-text-muted')}>{children}</span>
      {active && <span className="ml-auto text-xs text-accent">aguardando</span>}
    </li>
  );
}

/** Prévia rápida de uma peça do plano: como ficaria no Instagram (ou o e-mail), sem sair da lista. */
function PlanItemPreview({ item, companyId, onClose, onSwap }: { item: Proposal; companyId: CompanyId; onClose: () => void; onSwap: () => void }) {
  const asset = ASSETS.find((a) => a.id === item.assetId);
  const isEmail = item.format === 'E-mail';
  const caption = `${item.title}.\n\nRascunho: a IA escreve o texto completo depois que o plano for aprovado.`;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const art = (
    <PiecePreview companyId={companyId} headline={item.title} hue={asset?.hue} image={asset?.image} className="rounded-none shadow-none" />
  );
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="ai-reveal flex max-h-[92dvh] w-full max-w-3xl flex-col gap-6 overflow-y-auto rounded-2xl bg-surface-raised p-6 shadow-2xl md:flex-row" onClick={(e) => e.stopPropagation()}>
        <div className="md:w-[300px] md:shrink-0">
          {isEmail ? (
            <div className="overflow-hidden rounded-xl border border-border bg-surface text-sm">
              <div className="border-b border-border px-3 py-2 text-xs text-text-muted">Para: lista de interessados · Assunto: <b className="text-text">{item.title}</b></div>
              <div className="text-[14px]">{art}</div>
              <p className="p-3 text-text-muted">Olá, {'{primeiro_nome}'}…</p>
            </div>
          ) : (
            <PhonePreview companyId={companyId} caption={caption}>{art}</PhonePreview>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs text-text-muted">{item.date} · {item.format === item.channel ? item.format : `${item.format} · ${item.channel}`}</div>
              <h3 className="mt-0.5 text-xl">{item.title}</h3>
            </div>
            <button type="button" aria-label="Fechar" onClick={onClose} className="touch-target flex items-center justify-center rounded-md text-text-muted hover:text-text"><X size={18} aria-hidden="true" /></button>
          </div>
          <div><Tag tone={OBJECTIVE_TONE[item.objective]}>{item.objective}</Tag></div>
          <div className="rounded-md bg-surface p-3 text-sm">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-text-muted"><Lightbulb size={13} aria-hidden="true" /> Por que esta peça</div>
            {item.why}
          </div>
          {asset && (
            <div className="text-sm text-text-muted">Mídia sugerida do acervo: <span className="text-text">{asset.type}</span>{asset.usedIn === 0 ? ' · nunca usada' : ''}</div>
          )}
          <p className="text-xs text-text-muted">É uma prévia do plano. A arte final e o texto completo saem depois que o plano for aprovado.</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            <Button onClick={onSwap}><RefreshCw size={16} aria-hidden="true" /> Outra sugestão</Button>
            <Button variant="primary" onClick={onClose}><Check size={16} aria-hidden="true" /> Manter esta</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
