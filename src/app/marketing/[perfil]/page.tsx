'use client';

import { ArrowRight, CalendarDays, CheckCheck, Images, Sparkles, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { PiecePreview } from '@/components/piece-preview';
import { realPost } from '@/data/instagram';
import { ButtonLink, Card, CardTitle, PageHeader, Progress, StatusBadge } from '@/components/ui/kit';
import { usePending } from '@/components/approval-store';
import { ASSETS, CADENCE_TARGET, COURSES, PROFILE_SETTINGS, cadenceDone, piecesOf } from '@/data/mock';
import { useProfile } from '@/lib/use-profile';

/** Alertas fictícios por perfil — na versão real, gerados pela IA a partir do calendário e do acervo. */
const ALERTS: Readonly<Record<string, readonly string[]>> = {
  instituto: ['Estomatologia (19/12) tem só 3 de 10 divulgações prontas: 2 ficaram para trás. A IA sugeriu como repor.', 'Oclusão: o reels de chamada do professor (22/12) ainda está em rascunho.'],
  clinica: ['E-mail de janeiro ainda em rascunho; a carteira abre ~40% dos e-mails.'],
  care360: ['Só 2 peças no mês. Sugestão: depoimentos de membros do acervo.'],
  lilibete: ['"Presente de Natal" voltou para ajuste: "regenera" é alegação terapêutica (Anvisa).'],
  edu: ['Nenhum vídeo no mês. Há 1 bastidor nunca usado no acervo.'],
  cissa: ['Perfil com maior alcance do grupo e só 3 peças no mês.'],
  grupo: ['Sem post há 18 dias.'],
};

export default function ProfileHomePage() {
  const c = useProfile();
  const settings = PROFILE_SETTINGS[c.id];
  const pieces = piecesOf(c.id);
  const waiting = usePending(c.id);
  const approved = pieces.filter((p) => p.status === 'aprovado' || p.status === 'publicado').length;
  const unused = ASSETS.filter((a) => a.companies.includes(c.id) && a.usedIn === 0).length;
  const next = [...pieces].sort((a, b) => a.day - b.day).slice(0, 4);
  const base = `/marketing/${c.id}`;

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow={c.handle} title={c.name} subtitle={c.tone} />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <div className="flex items-center gap-2 text-sm text-text-muted"><CheckCheck size={16} aria-hidden="true" /> Esperando aprovação</div>
          <div className="mt-1 text-3xl font-semibold">{waiting}</div>
          <p className="text-sm text-text-muted">esperando os aprovadores da marca</p>
          <div className="mt-3"><ButtonLink href={`/aprovacoes?marca=${c.id}`} variant="primary">Revisar <ArrowRight size={16} aria-hidden="true" /></ButtonLink></div>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-sm text-text-muted"><CalendarDays size={16} aria-hidden="true" /> Plano de dezembro</div>
          <div className="mt-1 text-3xl font-semibold">{pieces.length} peças</div>
          <p className="text-sm text-text-muted">{approved} aprovadas · {c.channels.join(', ')}</p>
          <div className="mt-3"><ButtonLink href={`${base}/calendario`}>Abrir calendário</ButtonLink></div>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-sm text-text-muted"><Images size={16} aria-hidden="true" /> Acervo</div>
          <div className="mt-1 text-3xl font-semibold">{unused}</div>
          <p className="text-sm text-text-muted">mídias desta marca nunca usadas</p>
          <div className="mt-3"><ButtonLink href={`${base}/acervo`}>Ver acervo</ButtonLink></div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
        {settings.hasCourses ? (
          <Card>
            <CardTitle aside={<Link href={`${base}/cursos`} className="text-sm text-accent">Todos os cursos</Link>}>Divulgação dos cursos</CardTitle>
            <ul className="flex flex-col gap-4">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link href={`${base}/cursos/${course.slug}`} className="block rounded-md hover:bg-surface">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium">{course.title}</span>
                      <span className="text-sm text-text-muted">{course.dates} · {course.enrolled}/{course.seats} inscritos</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-3">
                      <Progress value={cadenceDone(course.slug)} max={CADENCE_TARGET} tone={cadenceDone(course.slug) / CADENCE_TARGET < 0.5 ? 'warn' : 'accent'} />
                      <span className="shrink-0 text-xs text-text-muted">{cadenceDone(course.slug)} de {CADENCE_TARGET} divulgações prontas</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <Card>
            <CardTitle aside={<Link href={`${base}/calendario`} className="text-sm text-accent">Calendário</Link>}>Próximas peças</CardTitle>
            {next.length === 0 ? (
              <p className="text-sm text-text-muted">Nada planejado até o fim do mês.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {next.map((p) => (
                  <li key={p.id}>
                    <Link href={`${base}/pecas/${p.id}`} className="block">
                      <div className="text-[8px]"><PiecePreview companyId={p.company} headline={p.title} hue={(p.day * 37) % 360} image={realPost(p.id)?.image} /></div>
                      <div className="mt-1 flex items-center justify-between gap-1 text-xs">
                        <span className="text-text-muted">{p.day}/12 · {p.format}</span>
                        <StatusBadge status={p.status} />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )}

        <Card>
          <CardTitle>Atenção</CardTitle>
          <ul className="flex flex-col gap-3 text-sm">
            {(ALERTS[c.id] ?? []).map((a) => (
              <li key={a} className="flex gap-2">
                <TriangleAlert size={16} className="mt-0.5 shrink-0 text-[var(--color-warning)]" aria-hidden="true" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <ButtonLink href={`${base}/planejar`}><Sparkles size={16} aria-hidden="true" /> Planejar janeiro com IA</ButtonLink>
          </div>
        </Card>
      </div>
    </div>
  );
}
