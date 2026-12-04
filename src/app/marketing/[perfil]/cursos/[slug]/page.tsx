import { Copy, Film, Image as ImageIcon, Link2, Mail, MessageCircle, Sparkles, Users } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CountUp } from '@/components/fx/motion';
import { Button, Card, CardTitle, PageHeader, Progress, StatusBadge, Tag } from '@/components/ui/kit';
import { ASSETS, CADENCE, CADENCE_TARGET, PIECES, TODAY, cadenceDone, course } from '@/data/mock';

export default async function CoursePage({ params }: { params: Promise<{ perfil: string; slug: string }> }) {
  const { perfil, slug } = await params;
  const c = course(slug);
  if (!c || perfil !== 'instituto') notFound();

  const assets = ASSETS.filter((a) => a.courseSlug === c.slug || a.themes.some((t) => c.title.toLowerCase().includes(t)));
  const pieces = PIECES.filter((p) => p.courseSlug === c.slug);
  const steps = CADENCE[c.slug] ?? [];
  const trackedLink = `spds.link/${c.slug.split('-')[0]}-ig`;

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Instituto · Curso presencial"
        title={c.title}
        subtitle={`${c.professor} · ${c.dates} · ${c.price} · divisão 50/50 com o professor`}
        actions={
          <Button variant="primary">
            <Sparkles size={16} aria-hidden="true" /> Gerar peças sugeridas
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardTitle aside={<span className="text-xs text-text-muted">{cadenceDone(c.slug)} de {CADENCE_TARGET} prontas · hoje {TODAY.short}</span>}>
            Plano de divulgação
          </CardTitle>
          <ol className="relative flex flex-col gap-0.5 border-l border-border pl-4">
            {steps.map((step) => (
              <li key={step.date + step.what} className="relative py-1.5">
                <span className="absolute top-3 -left-[21px] size-2.5 rounded-full border-2 border-surface-raised bg-accent" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="w-12 shrink-0 text-xs text-text-muted">{step.date}</span>
                  {step.pieceId ? (
                    <Link href={`/marketing/instituto/pecas/${step.pieceId}`} className="flex-1 font-medium hover:text-accent">{step.what}</Link>
                  ) : (
                    <span className="flex-1 font-medium">{step.what}</span>
                  )}
                  <span className="text-xs text-text-muted">{step.channel}</span>
                  {step.status === 'sugerida' ? <Tag>sugerida pela IA</Tag> : step.status === 'não feita' ? <Tag tone="danger">ficou para trás</Tag> : <StatusBadge status={step.status} />}
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardTitle>Público e tráfego</CardTitle>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
              <dt className="text-text-muted">Público</dt>
              <dd>{c.audience}</dd>
              <dt className="text-text-muted">Verba</dt>
              <dd>{c.trafficBudget} (dividida com o professor)</dd>
              <dt className="text-text-muted">Vagas</dt>
              <dd className="flex items-center gap-2">
                <Progress value={c.enrolled} max={c.seats} />
                <span className="shrink-0">{c.enrolled}/{c.seats}</span>
              </dd>
            </dl>
          </Card>

          <Card>
            <CardTitle>Funil (links rastreáveis)</CardTitle>
            <Funnel />
            <div className="mt-3 flex items-center gap-2 rounded-md border border-border bg-surface px-2 py-1.5 text-xs">
              <Link2 size={14} aria-hidden="true" className="text-text-muted" />
              <span className="flex-1 truncate">{trackedLink}</span>
              <button type="button" aria-label="Copiar link" className="text-text-muted hover:text-text">
                <Copy size={14} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-xs text-text-muted">
              Cada peça ganha o próprio link. No WhatsApp, a mensagem já vai com o código da campanha (ex.: &quot;Oi! Quero saber do curso #OCL-IG3&quot;).
            </p>
          </Card>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle aside={<Link href="/marketing/instituto/acervo" className="text-sm text-accent">Abrir acervo</Link>}>
            Material reaproveitável do acervo
          </CardTitle>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {assets.map((a) => (
              <li key={a.id} className="overflow-hidden rounded-md border border-border">
                <div className="flex aspect-video items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${a.hue} 30% 55%), hsl(${a.hue} 25% 30%))` }}>
                  {a.kind === 'vídeo' ? <Film size={20} className="text-white/80" aria-hidden="true" /> : <ImageIcon size={20} className="text-white/80" aria-hidden="true" />}
                </div>
                <div className="p-1.5 text-xs">
                  <div className="font-medium">{a.type}</div>
                  <div className="text-text-muted">{a.usedIn === 0 ? 'nunca usado' : `usado ${a.usedIn}×`}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardTitle>Peças deste curso</CardTitle>
          {pieces.length === 0 ? (
            <p className="text-sm text-text-muted">Nenhuma peça ainda.</p>
          ) : (
            <ul className="divide-y divide-border">
              {pieces.map((p) => (
                <li key={p.id}>
                  <Link href={`/marketing/instituto/pecas/${p.id}`} className="flex items-center gap-3 py-2 text-sm hover:text-accent">
                    {p.channel === 'E-mail' ? <Mail size={16} aria-hidden="true" /> : p.channel === 'WhatsApp' ? <MessageCircle size={16} aria-hidden="true" /> : <Users size={16} aria-hidden="true" />}
                    <span className="flex-1">{p.title}</span>
                    <span className="text-xs text-text-muted">{p.day}/12</span>
                    <StatusBadge status={p.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

function Funnel() {
  const steps = [
    { label: 'Alcance', value: 18400 },
    { label: 'Cliques no link', value: 642 },
    { label: 'Contatos no WhatsApp', value: 58 },
    { label: 'Inscrições', value: 17 },
  ];
  const max = steps[0]?.value ?? 1;
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {steps.map((s) => (
        <li key={s.label}>
          <div className="flex justify-between">
            <span>{s.label}</span>
            <span className="font-medium tabular-nums"><CountUp value={s.value} duration={1200} /></span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-border">
            <div className="ai-grow h-full rounded-full bg-accent" style={{ width: `${Math.max(4, (Math.log10(s.value) / Math.log10(max)) * 100)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
