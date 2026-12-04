import { realPost } from '@/data/instagram';
import { Channel, Piece, company, course } from '@/data/mock';

/** Conteúdo fictício de uma peça (slides e legenda por canal) — na versão real, gerado pela IA. */
export function slidesFor(piece: Piece): { headline: string; body?: string }[] {
  const c = course(piece.courseSlug ?? '');
  if (piece.format !== 'Carrossel' || realPost(piece.id)) {
    return [{ headline: piece.title, body: c ? `${c.professor} · ${c.dates}` : undefined }];
  }
  return [
    { headline: piece.title, body: c ? `Com ${c.professor}` : 'Arraste para o lado →' },
    { headline: 'O que muda na sua prática', body: 'Três pontos que o clínico costuma deixar passar — e como corrigir.' },
    { headline: 'Na prática, com casos reais', body: c ? `Imersão presencial · ${c.dates} · vagas limitadas` : 'Conteúdo baseado em evidência.' },
    { headline: 'Garanta sua vaga', body: 'Link na bio ou fale com a gente no WhatsApp.' },
  ];
}

export function copyFor(piece: Piece, channel: Channel): string {
  const c = course(piece.courseSlug ?? '');
  const brand = company(piece.company);
  const course_ = c ? `${c.title}, com ${c.professor}, ${c.dates}` : brand.name;
  const caption = realPost(piece.id)?.caption;
  if (caption && channel === 'Instagram') return caption;
  switch (channel) {
    case 'Instagram':
      return `${piece.title}.\n\nNa imersão ${course_}, você sai com protocolo aplicável já na segunda-feira.\n\n📍 ${brand.name} · SP\n🔗 Vagas no link da bio\n\n#odontologia #educacaocontinuada`;
    case 'TikTok':
      return `${piece.title} 👀 parte 1/3 — vem pro presencial: ${c?.dates ?? ''}`;
    case 'LinkedIn':
      return `${piece.title}.\n\nUm tema que aparece todos os dias no consultório e ainda gera dúvida. Reunimos os pontos principais — e, para quem quer ir além, a imersão ${course_}.`;
    case 'WhatsApp':
      return `Oi! Abrimos a agenda de ${c?.title ?? 'cursos'} (${c?.dates ?? ''}). Turma pequena, prática real. Quer que eu te reserve uma vaga? 👉 spds.link/w/OCL-WA1`;
    case 'E-mail':
      return `Assunto: ${piece.title}\nPré-header: turma pequena, prática real\n\nOlá, {primeiro_nome},\n\n${course_}. …`;
    default:
      return piece.title;
  }
}

