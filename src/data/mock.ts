/**
 * Dados fictícios do protótipo: números e custos são inventados para a demonstração.
 * Artes e legendas reais do Instagram ficam em ./instagram.ts.
 */

/** "Hoje" do protótipo: uma data só para todas as telas. Dezembro é o próximo mês, em aprovação. */
export const TODAY = { weekday: 'Sexta', label: 'sexta, 20 de novembro', short: '20/11' } as const;

export type CompanyId = 'instituto' | 'clinica' | 'care360' | 'lilibete' | 'edu' | 'cissa' | 'grupo';

export type Channel = 'Instagram' | 'TikTok' | 'LinkedIn' | 'YouTube' | 'WhatsApp' | 'E-mail';

/** Paleta observada nos perfis reais do Instagram (20/11/2026), usada nos templates de peça. */
export interface BrandPalette {
  readonly bg: string;
  readonly fg: string;
  readonly accent: string;
  readonly serif: boolean;
}

export interface Company {
  readonly id: CompanyId;
  readonly name: string;
  readonly short: string;
  readonly handle: string;
  readonly color: string;
  readonly palette: BrandPalette;
  readonly channels: readonly Channel[];
  readonly tone: string;
}

export const COMPANIES: readonly Company[] = [
  {
    id: 'instituto',
    name: 'Instituto São Paulo Dental Studio',
    short: 'Instituto',
    handle: '@institutospds',
    color: '#8c3a3a',
    palette: { bg: '#6e2a2c', fg: '#f3ebe1', accent: '#b8895a', serif: false },
    channels: ['Instagram', 'TikTok', 'WhatsApp', 'E-mail'],
    tone: 'Imersões presenciais em Odontologia. "Decisão clínica com ciência e clareza." Foco em agenda, professor e prática.',
  },
  {
    id: 'clinica',
    name: 'Clínica São Paulo Dental Studio',
    short: 'Clínica',
    handle: '@clinicaspds',
    color: '#7a6253',
    palette: { bg: '#54463f', fg: '#f1ece4', accent: '#c9beb0', serif: false },
    channels: ['E-mail', 'Instagram', 'LinkedIn'],
    tone: 'Cuidado, prevenção e afeto ("Mudamos, mas o cuidado é o mesmo"). High ticket, nunca agressivo. Regras do CFO.',
  },
  {
    id: 'care360',
    name: 'Comunidade C.A.R.E 360',
    short: 'CARE 360',
    handle: '@comunidadecare360',
    color: '#b0573f',
    palette: { bg: '#2a2622', fg: '#f4ede6', accent: '#c9734f', serif: false },
    channels: ['Instagram', 'E-mail'],
    tone: 'Educação continuada on-line para cirurgiões-dentistas. Lançamentos ficam com a equipe própria.',
  },
  {
    id: 'lilibete',
    name: 'Lilibete',
    short: 'Lilibete',
    handle: '@uselilibete',
    color: '#d9805f',
    palette: { bg: '#f3e6dc', fg: '#3b2a24', accent: '#d9805f', serif: true },
    channels: ['Instagram', 'E-mail'],
    tone: 'Cuidado labial premium, fórmulas naturais. Alegações sujeitas à Anvisa.',
  },
  {
    id: 'edu',
    name: 'Dr. Eduardo Fregnani',
    short: 'Edu',
    handle: '@dr.eduardo.fregnani',
    color: '#3a5a9c',
    palette: { bg: '#1c2a4a', fg: '#f2eee6', accent: '#c9b48a', serif: true },
    channels: ['Instagram', 'LinkedIn', 'YouTube'],
    tone: 'Professor, pesquisador e clínico há 25 anos. Autoridade em estomatologia; tom editorial.',
  },
  {
    id: 'cissa',
    name: 'Dra. Ana Cecília Aranha',
    short: 'Cissa',
    handle: '@dra.anacecilia.aranha',
    color: '#9a6f5c',
    palette: { bg: '#efe8e1', fg: '#2a2321', accent: '#9a6f5c', serif: true },
    channels: ['Instagram', 'LinkedIn', 'YouTube'],
    tone: 'Dentista, professora e empreendedora. Prevenção, laser e dentística; líder da CARE 360.',
  },
  {
    id: 'grupo',
    name: 'Grupo SPDS',
    short: 'Grupo',
    handle: '@grupospds',
    color: '#8f8173',
    palette: { bg: '#5e534c', fg: '#efe9e2', accent: '#cfc3b5', serif: false },
    channels: ['Instagram', 'LinkedIn'],
    tone: 'Ecossistema que conecta educação, clínica e autocuidado. Institucional, pouco volume.',
  },
];

export function company(id: CompanyId): Company {
  const found = COMPANIES.find((c) => c.id === id);
  if (!found) throw new Error(`empresa desconhecida: ${id}`);
  return found;
}

// ---------------------------------------------------------------------------------------------
// Módulos da central

export interface Module {
  readonly slug: string;
  readonly name: string;
  readonly status: 'ativo' | 'em breve';
  readonly summary: string;
  readonly bullets: readonly string[];
}

export const FUTURE_MODULES: readonly Module[] = [
  {
    slug: 'alunos',
    name: 'Dúvidas de alunos',
    status: 'em breve',
    summary:
      'A IA lê as dúvidas dos ~1.000 alunos da comunidade digital, sugere a resposta com base no material do curso e o professor só confirma.',
    bullets: [
      'Caixa de dúvidas unificada',
      'Resposta sugerida com a fonte (aula, material)',
      'Confirmar e enviar em um clique',
      'Base de respostas que melhora com o uso',
    ],
  },
  {
    slug: 'financeiro',
    name: 'Financeiro',
    status: 'em breve',
    summary:
      'O sistema financeiro conectado à central, com acesso por permissão — sem depender do computador de uma pessoa.',
    bullets: [
      'Perguntas em linguagem natural sobre o caixa',
      'Relatórios recorrentes automáticos',
      'Acesso restrito aos sócios',
    ],
  },
  {
    slug: 'pacientes',
    name: 'Relacionamento com pacientes',
    status: 'em breve',
    summary:
      'Reativação de pacientes a partir do sistema da clínica, com regras de LGPD e mensagem pronta no WhatsApp.',
    bullets: [
      'Ex.: pacientes com 3+ procedimentos e 1 ano sem retorno',
      'Mensagem personalizada com link para WhatsApp',
      'Dados anonimizados para a IA',
    ],
  },
  {
    slug: 'assistente',
    name: 'Assistente pessoal',
    status: 'em breve',
    summary:
      'O "segundo cérebro" de cada pessoa: chat com IA, documentos e memória próprios, rodando no servidor e não no notebook.',
    bullets: [
      'Chat com os modelos da central',
      'Documentos e anotações pessoais',
      'Áreas comuns do grupo compartilhadas',
      'Produção acadêmica e científica',
    ],
  },
  {
    slug: 'crm',
    name: 'CRM e relacionamento',
    status: 'em breve',
    summary: 'Contatos, segmentos e histórico de cada aluno, paciente e cliente Lilibete em um só lugar.',
    bullets: ['Integração ou substituição do RD Station', 'Segmentação para e-mail marketing'],
  },
];

// ---------------------------------------------------------------------------------------------
// Cursos do Instituto

export interface Course {
  readonly slug: string;
  readonly title: string;
  readonly professor: string;
  readonly dates: string;
  readonly isoStart: string;
  readonly seats: number;
  readonly enrolled: number;
  readonly price: string;
  readonly trafficBudget: string;
  readonly audience: string;
}

export const COURSES: readonly Course[] = [
  {
    slug: 'laser-alta-potencia',
    title: 'Laser Full Experience',
    professor: 'Dra. Ana Cecília Aranha',
    dates: '12 e 13 de dezembro',
    isoStart: '2026-12-12',
    seats: 24,
    enrolled: 17,
    price: 'R$ 3.400',
    trafficBudget: 'R$ 1.000',
    audience: 'Clínicos gerais e periodontistas, 28–50 anos, SP capital e interior',
  },
  {
    slug: 'estomatologia-clinica',
    title: 'Estomatologia Prática',
    professor: 'Prof. Dr. Eduardo Fregnani',
    dates: '19 de dezembro',
    isoStart: '2026-12-19',
    seats: 30,
    enrolled: 9,
    price: 'R$ 1.900',
    trafficBudget: 'R$ 1.000',
    audience: 'Clínicos gerais recém-formados, 24–35 anos, Grande SP',
  },
  {
    slug: 'oclusao',
    title: 'Oclusão na Prática',
    professor: 'Prof. Dr. Fabiano Marson',
    dates: '23 e 24 de janeiro',
    isoStart: '2027-01-23',
    seats: 20,
    enrolled: 4,
    price: 'R$ 4.200',
    trafficBudget: 'R$ 1.000',
    audience: 'Protesistas e ortodontistas, 30–55 anos, Sudeste',
  },
];

export function course(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

// ---------------------------------------------------------------------------------------------
// Peças (calendário de dezembro/2026)

export type PieceFormat = 'Estático' | 'Carrossel' | 'Stories' | 'Reels' | 'E-mail' | 'WhatsApp';
export type PieceStatus = 'rascunho' | 'em aprovação' | 'aprovado' | 'publicado' | 'ajustar';

export interface Piece {
  readonly id: string;
  readonly day: number;
  readonly company: CompanyId;
  readonly format: PieceFormat;
  readonly channel: Channel;
  readonly title: string;
  readonly status: PieceStatus;
  readonly courseSlug?: string;
  readonly inMonthPlan: boolean;
}

export const PIECES: readonly Piece[] = [
  { id: 'p1', day: 1, company: 'instituto', format: 'Carrossel', channel: 'Instagram', title: 'Laser Full Experience, com a Profa. Ana Cecília', status: 'aprovado', courseSlug: 'laser-alta-potencia', inMonthPlan: true },
  { id: 'p2', day: 2, company: 'clinica', format: 'E-mail', channel: 'E-mail', title: 'Revisão de fim de ano: agende seu check-up', status: 'aprovado', inMonthPlan: true },
  { id: 'p3', day: 3, company: 'instituto', format: 'Reels', channel: 'Instagram', title: 'POV: você achou que iria só anotar', status: 'aprovado', courseSlug: 'laser-alta-potencia', inMonthPlan: true },
  { id: 'p4', day: 3, company: 'edu', format: 'Estático', channel: 'Instagram', title: 'A escuta acolhe, as perguntas dão direção', status: 'aprovado', inMonthPlan: true },
  { id: 'p5', day: 5, company: 'instituto', format: 'Stories', channel: 'Instagram', title: 'Últimas 7 vagas — Laser', status: 'aprovado', courseSlug: 'laser-alta-potencia', inMonthPlan: true },
  { id: 'p6', day: 5, company: 'lilibete', format: 'E-mail', channel: 'E-mail', title: 'Lábios no verão: cuidado diário', status: 'aprovado', inMonthPlan: true },
  { id: 'p7', day: 5, company: 'instituto', format: 'Estático', channel: 'Instagram', title: 'Estomatologia Prática: guia para clínicos', status: 'em aprovação', courseSlug: 'estomatologia-clinica', inMonthPlan: true },
  { id: 'p8', day: 7, company: 'cissa', format: 'Reels', channel: 'Instagram', title: 'Bastidores da turma de Laser', status: 'em aprovação', inMonthPlan: true },
  { id: 'p9', day: 8, company: 'instituto', format: 'WhatsApp', channel: 'WhatsApp', title: 'Convite lista VIP — Laser', status: 'em aprovação', courseSlug: 'laser-alta-potencia', inMonthPlan: true },
  { id: 'p10', day: 9, company: 'clinica', format: 'Carrossel', channel: 'Instagram', title: 'Olhar mais de perto também é cuidar', status: 'em aprovação', inMonthPlan: true },
  { id: 'p11', day: 10, company: 'instituto', format: 'Carrossel', channel: 'Instagram', title: 'Dominando a DVO, com Prof. Dr. Fabiano Marson', status: 'rascunho', courseSlug: 'oclusao', inMonthPlan: true },
  { id: 'p12', day: 10, company: 'care360', format: 'Estático', channel: 'Instagram', title: 'Comunidade: aula nova liberada', status: 'em aprovação', inMonthPlan: true },
  { id: 'p13', day: 10, company: 'instituto', format: 'Stories', channel: 'Instagram', title: 'Laser: contagem regressiva', status: 'em aprovação', courseSlug: 'laser-alta-potencia', inMonthPlan: true },
  { id: 'p14', day: 12, company: 'edu', format: 'Estático', channel: 'Instagram', title: 'Normalize examinar a boca além dos dentes', status: 'em aprovação', inMonthPlan: true },
  { id: 'p15', day: 15, company: 'instituto', format: 'Reels', channel: 'TikTok', title: 'Melhores momentos — Laser dez/26', status: 'rascunho', courseSlug: 'laser-alta-potencia', inMonthPlan: true },
  { id: 'p16', day: 12, company: 'instituto', format: 'E-mail', channel: 'E-mail', title: 'Estomatologia: por que o clínico precisa', status: 'em aprovação', courseSlug: 'estomatologia-clinica', inMonthPlan: true },
  { id: 'p17', day: 15, company: 'clinica', format: 'E-mail', channel: 'E-mail', title: 'Boas festas + horários de recesso', status: 'rascunho', inMonthPlan: true },
  { id: 'p18', day: 17, company: 'instituto', format: 'Stories', channel: 'Instagram', title: 'Estomatologia — faltam 2 dias', status: 'rascunho', courseSlug: 'estomatologia-clinica', inMonthPlan: true },
  { id: 'p19', day: 17, company: 'cissa', format: 'Carrossel', channel: 'LinkedIn', title: 'Como escolher um curso presencial', status: 'em aprovação', inMonthPlan: true },
  { id: 'p20', day: 18, company: 'lilibete', format: 'Estático', channel: 'Instagram', title: 'Presente de Natal: kit Lilibete', status: 'ajustar', inMonthPlan: true },
  { id: 'p21', day: 21, company: 'instituto', format: 'Carrossel', channel: 'Instagram', title: 'Oclusão na Prática: inscrições abertas', status: 'em aprovação', courseSlug: 'oclusao', inMonthPlan: true },
  { id: 'p22', day: 22, company: 'instituto', format: 'Reels', channel: 'Instagram', title: 'Prof. Fabiano convida (chamada do professor)', status: 'rascunho', courseSlug: 'oclusao', inMonthPlan: true },
  { id: 'p27', day: 26, company: 'grupo', format: 'Carrossel', channel: 'LinkedIn', title: 'Grupo SPDS: o ano em números', status: 'rascunho', inMonthPlan: true },
  { id: 'p23', day: 23, company: 'edu', format: 'Estático', channel: 'Instagram', title: 'Mensagem de fim de ano', status: 'rascunho', inMonthPlan: true },
  { id: 'p24', day: 28, company: 'instituto', format: 'E-mail', channel: 'E-mail', title: 'Oclusão: lote de virada até 31/12', status: 'rascunho', courseSlug: 'oclusao', inMonthPlan: true },
  { id: 'p28', day: 4, company: 'clinica', format: 'Reels', channel: 'Instagram', title: 'Bastidores: antes de cada atendimento', status: 'aprovado', inMonthPlan: true },
  { id: 'p29', day: 17, company: 'clinica', format: 'Carrossel', channel: 'Instagram', title: 'Prevenção é constância', status: 'em aprovação', inMonthPlan: true },
  { id: 'p30', day: 22, company: 'clinica', format: 'E-mail', channel: 'E-mail', title: 'Pacientes: agenda de janeiro aberta', status: 'rascunho', inMonthPlan: true },
  { id: 'p31', day: 2, company: 'care360', format: 'Reels', channel: 'Instagram', title: 'Cursos da CARE que eu te indicaria', status: 'aprovado', inMonthPlan: true },
  { id: 'p32', day: 16, company: 'care360', format: 'Carrossel', channel: 'Instagram', title: 'Por que se tornar membro da C.A.R.E 360?', status: 'em aprovação', inMonthPlan: true },
  { id: 'p33', day: 12, company: 'lilibete', format: 'Carrossel', channel: 'Instagram', title: 'Esfoliante labial: como usar', status: 'em aprovação', inMonthPlan: true },
  { id: 'p34', day: 22, company: 'lilibete', format: 'E-mail', channel: 'E-mail', title: 'Última chance: kit de Natal', status: 'rascunho', inMonthPlan: true },
  { id: 'p35', day: 3, company: 'cissa', format: 'Carrossel', channel: 'Instagram', title: 'Laser na prevenção: o que a evidência diz', status: 'aprovado', inMonthPlan: true },
  { id: 'p36', day: 26, company: 'cissa', format: 'Reels', channel: 'Instagram', title: 'Retrospectiva 2026 da CARE 360', status: 'rascunho', inMonthPlan: true },
  { id: 'p37', day: 8, company: 'edu', format: 'Estático', channel: 'Instagram', title: 'Hora extra: seu esforço acompanha sua ambição?', status: 'aprovado', inMonthPlan: true },
  { id: 'p38', day: 10, company: 'grupo', format: 'Estático', channel: 'Instagram', title: 'Conheça o Grupo SPDS', status: 'em aprovação', inMonthPlan: true },
  { id: 'p40', day: 2, company: 'instituto', format: 'Carrossel', channel: 'Instagram', title: 'O provisório também faz parte do resultado', status: 'aprovado', inMonthPlan: true },
  { id: 'p41', day: 4, company: 'instituto', format: 'Carrossel', channel: 'Instagram', title: 'Formação em Odontologia Oncológica', status: 'aprovado', inMonthPlan: true },
  { id: 'p42', day: 7, company: 'instituto', format: 'Carrossel', channel: 'Instagram', title: '2026 ainda tem curso. E 2027 já tem programação!', status: 'em aprovação', inMonthPlan: true },
  { id: 'p43', day: 1, company: 'clinica', format: 'Carrossel', channel: 'Instagram', title: '5 coisas que nossos pacientes adoram', status: 'aprovado', inMonthPlan: true },
  { id: 'p44', day: 6, company: 'clinica', format: 'Reels', channel: 'Instagram', title: 'Kit de higiene personalizado', status: 'aprovado', inMonthPlan: true },
  { id: 'p45', day: 19, company: 'clinica', format: 'Carrossel', channel: 'Instagram', title: 'Lembretes da sua clínica', status: 'rascunho', inMonthPlan: true },
  { id: 'p46', day: 15, company: 'edu', format: 'Estático', channel: 'Instagram', title: 'Todo mundo vai. Eu preciso ir?', status: 'aprovado', inMonthPlan: true },
  { id: 'p47', day: 11, company: 'edu', format: 'Carrossel', channel: 'Instagram', title: 'Saí da tela para fazer um convite', status: 'aprovado', inMonthPlan: true },
  { id: 'p48', day: 18, company: 'edu', format: 'Estático', channel: 'Instagram', title: 'Ouça o paciente (William Osler)', status: 'em aprovação', inMonthPlan: true },
  { id: 'p39', day: 19, company: 'lilibete', format: 'Stories', channel: 'Instagram', title: 'Reposição do gloss (extra)', status: 'em aprovação', inMonthPlan: false },
  { id: 'p25', day: 9, company: 'instituto', format: 'Stories', channel: 'Instagram', title: 'Vaga extra aberta — Laser (extra)', status: 'em aprovação', courseSlug: 'laser-alta-potencia', inMonthPlan: false },
  { id: 'p26', day: 11, company: 'clinica', format: 'WhatsApp', channel: 'WhatsApp', title: 'Status: novo horário de sábado (extra)', status: 'em aprovação', inMonthPlan: false },
];

export const STATUS_LABEL: Readonly<Record<PieceStatus, string>> = {
  rascunho: 'Rascunho',
  'em aprovação': 'Em aprovação',
  aprovado: 'Aprovado',
  publicado: 'Publicado',
  ajustar: 'Ajustar',
};

/** Peças do plano do mês que já estão prontas para o aprovador (o lote). */
export function batchOf(id: CompanyId): readonly Piece[] {
  return PIECES.filter((p) => p.company === id && p.inMonthPlan && p.status === 'em aprovação');
}

/** Peças fora do plano esperando um ok individual. */
export function looseOf(id: CompanyId): readonly Piece[] {
  return PIECES.filter((p) => p.company === id && !p.inMonthPlan && p.status === 'em aprovação');
}

// ---------------------------------------------------------------------------------------------
// Divulgação dos cursos: 10 divulgações por curso, distribuídas até a data.

export type CadenceStatus = PieceStatus | 'sugerida' | 'não feita';

export interface CadenceStep {
  readonly date: string;
  readonly what: string;
  readonly channel: string;
  readonly status: CadenceStatus;
  readonly pieceId?: string;
}

export const CADENCE: Readonly<Record<string, readonly CadenceStep[]>> = {
  'laser-alta-potencia': [
    { date: '13/10', what: 'Anúncio oficial (carrossel)', channel: 'Instagram', status: 'publicado' },
    { date: '18/10', what: 'Chamada da professora (reels, do acervo)', channel: 'Instagram + TikTok', status: 'publicado' },
    { date: '28/10', what: 'E-mail para ex-alunos e lista de interesse', channel: 'E-mail', status: 'publicado' },
    { date: '02/11', what: 'Conteúdo técnico: indicações do laser', channel: 'Instagram', status: 'publicado' },
    { date: '12/11', what: 'Depoimento de turma anterior', channel: 'Instagram + TikTok', status: 'publicado' },
    { date: '21/11', what: 'Lista VIP / condição de lote', channel: 'WhatsApp', status: 'aprovado' },
    { date: '28/11', what: 'Bastidores do espaço e materiais', channel: 'Stories', status: 'aprovado' },
    { date: '05/12', what: 'Últimas vagas (número real de vagas)', channel: 'Stories', status: 'em aprovação', pieceId: 'p5' },
    { date: '10/12', what: 'Contagem regressiva', channel: 'Stories', status: 'em aprovação', pieceId: 'p13' },
    { date: '15/12', what: 'Melhores momentos (pós-curso)', channel: 'Reels · TikTok', status: 'rascunho', pieceId: 'p15' },
  ],
  'estomatologia-clinica': [
    { date: '20/10', what: 'Anúncio oficial (carrossel)', channel: 'Instagram', status: 'publicado' },
    { date: '25/10', what: 'Chamada do professor (reels)', channel: 'Instagram + TikTok', status: 'não feita' },
    { date: '04/11', what: 'E-mail para ex-alunos e lista de interesse', channel: 'E-mail', status: 'publicado' },
    { date: '09/11', what: 'Conteúdo técnico: lesões que o clínico não pode ignorar', channel: 'Instagram', status: 'não feita' },
    { date: '19/11', what: 'Depoimento de turma anterior', channel: 'Instagram', status: 'publicado' },
    { date: '28/11', what: 'Lista VIP / condição de lote', channel: 'WhatsApp', status: 'sugerida' },
    { date: '05/12', what: 'Faltam 2 semanas', channel: 'Instagram', status: 'em aprovação', pieceId: 'p7' },
    { date: '12/12', what: 'E-mail: por que o clínico precisa', channel: 'E-mail', status: 'em aprovação', pieceId: 'p16' },
    { date: '17/12', what: 'Contagem regressiva', channel: 'Stories', status: 'rascunho', pieceId: 'p18' },
    { date: '22/12', what: 'Melhores momentos (pós-curso)', channel: 'Reels · TikTok', status: 'sugerida' },
  ],
  oclusao: [
    { date: '24/11', what: 'Anúncio oficial (carrossel)', channel: 'Instagram', status: 'aprovado' },
    { date: '10/12', what: 'Conteúdo técnico: dominando a DVO', channel: 'Instagram', status: 'rascunho', pieceId: 'p11' },
    { date: '21/12', what: 'Inscrições abertas', channel: 'Instagram', status: 'em aprovação', pieceId: 'p21' },
    { date: '22/12', what: 'Chamada do professor (reels, do acervo)', channel: 'Instagram', status: 'rascunho', pieceId: 'p22' },
    { date: '28/12', what: 'E-mail: lote de virada', channel: 'E-mail', status: 'rascunho', pieceId: 'p24' },
    { date: '14/01', what: 'Depoimento de turma anterior', channel: 'Instagram + TikTok', status: 'sugerida' },
    { date: '15/01', what: 'Lista VIP / condição de lote', channel: 'WhatsApp', status: 'sugerida' },
    { date: '20/01', what: 'Últimas vagas (número real de vagas)', channel: 'Stories + e-mail', status: 'sugerida' },
    { date: '22/01', what: 'Contagem regressiva', channel: 'Stories', status: 'sugerida' },
    { date: '27/01', what: 'Melhores momentos (pós-curso)', channel: 'Reels · TikTok', status: 'sugerida' },
  ],
};

export const CADENCE_TARGET = 10;

/** Divulgações prontas = já publicadas ou aprovadas e agendadas. */
export function cadenceDone(slug: string): number {
  return (CADENCE[slug] ?? []).filter((s) => s.status === 'publicado' || s.status === 'aprovado').length;
}

// ---------------------------------------------------------------------------------------------
// Acervo

export type AssetKind = 'foto' | 'vídeo';
export type AssetType =
  | 'Depoimento'
  | 'Aula'
  | 'Bastidor'
  | 'Procedimento'
  | 'Estrutura'
  | 'Retrato de professor'
  | 'Produto';

export interface Asset {
  readonly id: string;
  readonly kind: AssetKind;
  readonly name: string;
  readonly date: string;
  readonly duration?: string;
  readonly companies: readonly CompanyId[];
  readonly type: AssetType;
  readonly themes: readonly string[];
  readonly courseSlug?: string;
  readonly people: readonly string[];
  readonly usedIn: number;
  readonly aiConfidence: number;
  readonly hue: number;
  /** Foto real (do Instagram do perfil) usada como miniatura no protótipo. */
  readonly image?: string;
}

export const ASSETS: readonly Asset[] = [
  { id: 'a1', kind: 'vídeo', name: 'IMG_4821.MOV', date: '14/06/2025', duration: '1:42', companies: ['instituto'], type: 'Depoimento', themes: ['laser'], courseSlug: 'laser-alta-potencia', people: ['Aluna turma jun/25'], usedIn: 2, aiConfidence: 0.94, hue: 210, image: '/instagram/instituto/laser-convite-reels.jpg' },
  { id: 'a2', kind: 'foto', name: 'DSC_0192.jpg', date: '14/06/2025', companies: ['instituto', 'clinica'], type: 'Aula', themes: ['laser'], courseSlug: 'laser-alta-potencia', people: ['Dra. Ana Cecília Aranha'], usedIn: 0, aiConfidence: 0.88, hue: 200, image: '/instagram/instituto/laser-full-experience.jpg' },
  { id: 'a4', kind: 'foto', name: 'retrato_fabiano.jpg', date: '10/03/2026', companies: ['instituto'], type: 'Retrato de professor', themes: ['oclusão'], courseSlug: 'oclusao', people: ['Prof. Fabiano Marson'], usedIn: 1, aiConfidence: 0.97, hue: 30, image: '/instagram/instituto/tbt-dvo.jpg' },
  { id: 'a5', kind: 'vídeo', name: 'IMG_6630.MOV', date: '11/03/2026', duration: '2:15', companies: ['instituto'], type: 'Aula', themes: ['oclusão'], courseSlug: 'oclusao', people: ['Prof. Fabiano Marson'], usedIn: 0, aiConfidence: 0.91, hue: 40, image: '/instagram/instituto/resina-composta.jpg' },
  { id: 'a6', kind: 'foto', name: 'auditorio_01.jpg', date: '20/01/2026', companies: ['instituto', 'clinica', 'cissa'], type: 'Estrutura', themes: ['espaço'], people: [], usedIn: 5, aiConfidence: 0.99, hue: 260, image: '/instagram/instituto/conheca-instituto.jpg' },
  { id: 'a7', kind: 'vídeo', name: 'IMG_7011.MOV', date: '05/05/2026', duration: '0:54', companies: ['edu', 'clinica'], type: 'Bastidor', themes: ['estomatologia'], people: ['Eduardo'], usedIn: 1, aiConfidence: 0.86, hue: 280, image: '/instagram/edu/retrato.jpg' },
  { id: 'a8', kind: 'foto', name: 'lilibete_kit_natal.png', date: '02/11/2026', companies: ['lilibete'], type: 'Produto', themes: ['lábios', 'natal'], people: [], usedIn: 1, aiConfidence: 0.98, hue: 330 },
  { id: 'a10', kind: 'foto', name: 'turma_estomato_25.jpg', date: '06/12/2025', companies: ['instituto', 'cissa'], type: 'Bastidor', themes: ['estomatologia'], courseSlug: 'estomatologia-clinica', people: ['Prof. Dr. Eduardo Fregnani', 'Turma dez/25'], usedIn: 0, aiConfidence: 0.9, hue: 100, image: '/instagram/instituto/estomatologia-pratica.jpg' },
  { id: 'a11', kind: 'vídeo', name: 'IMG_7302.MOV', date: '21/08/2026', duration: '0:47', companies: ['cissa', 'care360'], type: 'Aula', themes: ['educação'], people: ['Cissa'], usedIn: 0, aiConfidence: 0.83, hue: 50 },
  { id: 'a12', kind: 'foto', name: 'consultorio_02.jpg', date: '12/02/2026', companies: ['clinica'], type: 'Estrutura', themes: ['espaço'], people: [], usedIn: 3, aiConfidence: 0.95, hue: 170, image: '/instagram/clinica/cadeira.jpg' },
  { id: 'a13', kind: 'foto', name: 'esterilizacao_woson.jpg', date: '28/10/2026', companies: ['instituto', 'clinica'], type: 'Estrutura', themes: ['biossegurança'], people: [], usedIn: 1, aiConfidence: 0.96, hue: 30, image: '/instagram/instituto/woson-esterilizacao.jpg' },
  { id: 'a14', kind: 'foto', name: 'coltene_endo.jpg', date: '30/10/2026', companies: ['instituto'], type: 'Produto', themes: ['endodontia', 'parceiros'], people: [], usedIn: 1, aiConfidence: 0.94, hue: 20, image: '/instagram/instituto/coltene-endodontia.jpg' },
  { id: 'a15', kind: 'foto', name: 'time_spds.jpg', date: '15/09/2026', companies: ['clinica', 'grupo'], type: 'Bastidor', themes: ['equipe'], people: ['Equipe SPDS'], usedIn: 2, aiConfidence: 0.97, hue: 30, image: '/instagram/clinica/time-spds.jpg' },
  { id: 'a16', kind: 'vídeo', name: 'IMG_8120.MOV', date: '18/11/2026', duration: '0:41', companies: ['instituto'], type: 'Aula', themes: ['vídeo', 'cinema'], people: ['Dan Pascotto'], usedIn: 0, aiConfidence: 0.9, hue: 200, image: '/instagram/instituto/cinema-para-dentistas.jpg' },
  { id: 'a17', kind: 'foto', name: 'turma_depoimento.jpg', date: '12/10/2026', companies: ['instituto'], type: 'Depoimento', themes: ['alunos'], people: ['Aluna turma out/26'], usedIn: 0, aiConfidence: 0.89, hue: 40, image: '/instagram/instituto/aprendizado-continua.jpg' },
  { id: 'a18', kind: 'foto', name: 'agenda_outubro.jpg', date: '25/09/2026', companies: ['instituto'], type: 'Aula', themes: ['agenda'], people: [], usedIn: 1, aiConfidence: 0.92, hue: 0, image: '/instagram/instituto/agenda-outubro.jpg' },
  { id: 'a19', kind: 'foto', name: 'edu_rotina_ia.png', date: '20/11/2026', companies: ['edu'], type: 'Bastidor', themes: ['carreira'], people: ['Eduardo'], usedIn: 0, aiConfidence: 0.93, hue: 30, image: '/instagram/edu/rotina.jpg' },
];

// ---------------------------------------------------------------------------------------------
// Gerenciador de IA

/**
 * Tipos de trabalho da IA: genéricos, para servir a todos os "cérebros" (módulos). O Marketing usa
 * hoje; os módulos futuros entram nos mesmos tipos, sem criar configuração nova.
 */
export interface AiCapability {
  readonly id: string;
  readonly name: string;
  readonly what: string;
  readonly chain: readonly string[];
  readonly note?: string;
  readonly spent: number;
  readonly usedBy: readonly { readonly name: string; readonly active: boolean }[];
}

export const AI_CAPABILITIES: readonly AiCapability[] = [
  {
    id: 'pensar',
    name: 'Pensar e planejar',
    what: 'Estratégia, planos do mês, análises e decisões com contexto.',
    chain: ['Claude Opus', 'GPT', 'Gemini Pro'],
    spent: 21,
    usedBy: [{ name: 'Marketing · planejar mês', active: true }, { name: 'Financeiro · análises', active: false }],
  },
  {
    id: 'escrever',
    name: 'Escrever textos e mensagens',
    what: 'Legendas, e-mails, WhatsApp e, no futuro, respostas a alunos e pacientes.',
    chain: ['Claude Sonnet', 'GPT mini', 'Gemini Flash'],
    spent: 38,
    usedBy: [
      { name: 'Marketing · texto das peças', active: true },
      { name: 'Dúvidas de alunos', active: false },
      { name: 'Pacientes', active: false },
      { name: 'CRM', active: false },
    ],
  },
  {
    id: 'imagens',
    name: 'Criar imagens',
    what: 'Fundos e ilustrações que entram nos templates da marca.',
    chain: ['Gerador de imagem A'],
    note: 'Sem reserva: outro modelo mudaria o estilo da marca. Se acabar, a peça usa foto do acervo.',
    spent: 14,
    usedBy: [{ name: 'Marketing · artes', active: true }],
  },
  {
    id: 'entender',
    name: 'Entender fotos, vídeos e documentos',
    what: 'Etiquetar o acervo, ler brandbook e PDFs, conferir regras.',
    chain: ['Gemini Flash', 'Claude Haiku'],
    spent: 27,
    usedBy: [
      { name: 'Marketing · acervo', active: true },
      { name: 'Financeiro · notas e boletos', active: false },
      { name: 'Dúvidas de alunos · material do curso', active: false },
    ],
  },
];

export interface ProviderBudget {
  readonly provider: string;
  readonly spent: number;
  readonly budget: number;
}

export const BUDGETS: readonly ProviderBudget[] = [
  { provider: 'Anthropic (Claude)', spent: 61, budget: 80 },
  { provider: 'OpenAI', spent: 9, budget: 30 },
  { provider: 'Google (Gemini)', spent: 18, budget: 20 },
  { provider: 'Imagem', spent: 12, budget: 40 },
];

/** Gasto do mês por cérebro (módulo) e por pessoa — mesma soma do orçamento (US$ 100). */
export const COST_BY_MODULE: readonly { label: string; value: number; soon?: boolean }[] = [
  { label: 'Cérebro de Marketing', value: 100 },
  { label: 'Dúvidas de alunos', value: 0, soon: true },
  { label: 'Financeiro', value: 0, soon: true },
];

export const COST_BY_PERSON: readonly { label: string; value: number }[] = [
  { label: 'Operação Marketing', value: 71 },
  { label: 'Automático (acervo e verificações)', value: 22 },
  { label: 'Laura', value: 4 },
  { label: 'Eduardo', value: 3 },
];

/** Câmbio de referência para mostrar o gasto também em reais. */
export const USD_BRL = 5.5;

export function isCompanyId(value: string): value is CompanyId {
  return COMPANIES.some((c) => c.id === value);
}

/** Configuração de cada perfil (tela "Configurações do perfil"). */
export interface ProfileSettings {
  readonly approvers: readonly string[];
  readonly bannedTerms: readonly string[];
  readonly compliance?: string;
  /** Perfil de odontologia: as regras de publicidade do CFO entram na verificação de toda peça. */
  readonly cfo: boolean;
  readonly templates: readonly string[];
  readonly cadence?: string;
  readonly hasCourses: boolean;
}

export const PROFILE_SETTINGS: Readonly<Record<CompanyId, ProfileSettings>> = {
  instituto: {
    approvers: ['Cissa', 'Laura'],
    bannedTerms: ['imperdível', 'curso milagroso', 'garantido', 'antes e depois de paciente'],
    cfo: true,
    templates: ['Carrossel de curso', 'Divulgação professor (foto + data)', 'Agenda do mês', 'Stories contagem', 'Capa de reels', 'E-mail de curso'],
    cadence: '10 divulgações por curso, até a data: anúncio, chamada do professor, e-mail, conteúdo técnico, depoimento, lista VIP, bastidores, últimas vagas (com o número real), contagem, pós-curso.',
    hasCourses: true,
  },
  clinica: {
    approvers: ['Edu'],
    bannedTerms: ['sorriso perfeito', 'resultado garantido', 'sem dor', 'preço', 'promoção', 'desconto', 'antes e depois'],
    cfo: true,
    compliance: 'Publicidade odontológica — normas do CFO',
    templates: ['Carrossel institucional', 'Equipe', 'Dica de prevenção', 'E-mail para pacientes'],
    hasCourses: false,
  },
  care360: {
    approvers: ['Cissa'],
    bannedTerms: ['grátis para sempre', 'resultado garantido'],
    cfo: true,
    templates: ['Conheça a CARE', 'Curso da comunidade', 'Depoimento de membro'],
    hasCourses: false,
  },
  lilibete: {
    approvers: ['Cissa', 'Laura'],
    bannedTerms: ['regenera', 'cura', 'tratamento'],
    cfo: false,
    compliance: 'Alegações de cosmético — regras da Anvisa',
    templates: ['Produto em destaque', 'Rotina de cuidado', 'E-mail de oferta'],
    hasCourses: false,
  },
  edu: {
    approvers: ['Edu'],
    bannedTerms: ['resultado garantido', 'antes e depois', 'o melhor especialista'],
    cfo: true,
    templates: ['Capa editorial', 'Citação', 'Hora Extra (revista)'],
    hasCourses: false,
  },
  cissa: {
    approvers: ['Cissa'],
    bannedTerms: ['resultado garantido', 'antes e depois', 'o melhor especialista'],
    cfo: true,
    templates: ['Capa editorial serifada', 'Bastidores', 'Carrossel científico'],
    hasCourses: false,
  },
  grupo: {
    approvers: ['Edu', 'Cissa'],
    bannedTerms: ['resultado garantido'],
    cfo: true,
    templates: ['Institucional do ecossistema', 'Equipe'],
    hasCourses: false,
  },
};

export function piecesOf(id: CompanyId): readonly Piece[] {
  return PIECES.filter((p) => p.company === id);
}
