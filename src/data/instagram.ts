/**
 * Artes e legendas reais, tiradas dos perfis públicos do Instagram em 04/12/2026
 * (@institutospds, @clinicaspds, @dr.eduardo.fregnani). Toda peça desses três perfis usa arte real
 * (algumas se repetem); os outros perfis seguem com o template simulado. As datas no calendário são do cenário do protótipo, não as originais.
 */

export interface RealPost {
  /** Arte publicada (em /public/instagram). Quando existe, substitui o template simulado. */
  readonly image: string;
  /** Legenda real; aparece como o texto do Instagram. Sem legenda, o texto é o gerado. */
  readonly caption?: string;
}

const REAL_POSTS: Readonly<Record<string, RealPost>> = {
  // Instituto ------------------------------------------------------------------------------
  p3: {
    image: '/instagram/instituto/pov-mao-na-massa.jpg',
    caption:
      'Achou que ia ser só sentar, assistir à aula e fazer anotações? 👀🦷\n\nPor aqui, nossas imersões também têm demonstrações, atividades práticas, discussões clínicas e muita troca com os professores e colegas.\n\nA proposta é aproximar o conhecimento científico das situações que fazem parte da rotina odontológica.\n\nQuer viver essa experiência? Confira as próximas imersões do Instituto SPDS! 🤍\n\nConsulte condições e disponibilidade com a equipe.',
  },
  p7: { image: '/instagram/instituto/estomatologia-pratica.jpg' },
  p11: {
    image: '/instagram/instituto/tbt-dvo.jpg',
    caption:
      'Hoje é dia de relembrar algumas das turmas que já passaram pelo Instituto SPDS! 🤍\n\nEntre aulas, atividades práticas e muitas trocas de experiências, cada formação reúne profissionais com o mesmo interesse: aprender, compartilhar conhecimentos e levar novas possibilidades para a rotina clínica.\n\nQuem aí já participou de uma das nossas turmas? ✨',
  },
  p40: {
    image: '/instagram/instituto/dmg-provisorio.jpg',
    caption:
      'Uma restauração provisória precisa cumprir funções importantes durante o tratamento odontológico.\n\nAlém da estética, fatores como resistência, estabilidade e adaptação devem ser considerados na escolha do material.\n\nPensando nessas necessidades, a @dmgdobrasil desenvolve soluções como o Luxatemp Star, indicado para a confecção de coroas e pontes provisórias.\n\nA DMG é uma das marcas parceiras do Instituto SPDS. Conheça mais sobre a marca e seu portfólio!',
  },
  p41: {
    image: '/instagram/instituto/odontologia-oncologica.jpg',
    caption:
      'O Instituto SPDS recebeu mais uma turma da Formação em Odontologia Oncológica!\n\nCom o Prof. @dr.eduardo.fregnani, os alunos aprofundaram seus conhecimentos sobre o cuidado odontológico ao paciente oncológico, explorando aspectos importantes para a atuação do cirurgião-dentista nas diferentes etapas do tratamento.\n\nQuer conhecer nossas próximas formações? Acesse o link disponível na bio! 💙',
  },
  p42: {
    image: '/instagram/instituto/agenda-2027.jpg',
    caption:
      'Tem alguma área da Odontologia que você gostaria de aprofundar em 2027?\n\nNo Instituto SPDS, reunimos professores com experiência clínica e acadêmica para compartilhar conhecimentos que você pode levar para a sua prática.\n\nE a nossa agenda de 2027 já está disponível, com cursos em diferentes especialidades e novas oportunidades de aprendizado.\n\nJá sabe qual será seu próximo curso? Acesse o link da bio!',
  },

  // Clínica --------------------------------------------------------------------------------
  p10: {
    image: '/instagram/clinica/microscopio.jpg',
    caption:
      'Tem detalhe que faz diferença. E tem detalhe que só conseguimos enxergar com a ajuda da tecnologia. 🔬\n\nNa SPDS, o microscópio faz parte da nossa rotina, especialmente em procedimentos que exigem precisão, como tratamentos de canal e restaurações.\n\nPorque, para nós, tecnologia não é sobre ter o equipamento mais moderno. É sobre saber utilizá-lo para cuidar melhor.\n\nOlhar mais de perto também é uma forma de cuidar.',
  },
  p29: {
    image: '/instagram/clinica/prevencao-constancia.jpg',
    caption:
      'Você dedica atenção à alimentação, à qualidade do sono, à atividade física e a tantos outros aspectos do seu bem-estar. E à sua saúde bucal?\n\nA prevenção odontológica também faz parte de uma vida saudável.\n\nNa Clínica SPDS, entendemos que cada pessoa tem uma história, hábitos e necessidades diferentes. Por isso, a frequência das consultas e os cuidados preventivos são definidos individualmente.\n\nCuidar da saúde é uma escolha que se renova todos os dias. E a saúde bucal faz parte dela.',
  },
  p28: {
    image: '/instagram/clinica/bastidores-equipe.jpg',
    caption:
      'Antes de cada atendimento, muita coisa já aconteceu por aqui!\n\nEnquanto você ainda está a caminho da Clínica SPDS, nossa equipe já está cuidando de cada detalhe para receber você.\n\nDê o play e conheça um pouquinho dos bastidores da nossa equipe!',
  },
  p43: {
    image: '/instagram/clinica/cinco-coisas.jpg',
    caption:
      'Quem já passou pela Clínica SPDS sabe que temos alguns detalhes que fazem parte da nossa identidade.\n\nO carrinho de cremes dentais da Dra. Ana Cecilia, nossa fragrância, o kit de manutenção preventiva e até aquele cantinho onde os pacientes adoram tirar fotos!\n\nE você, que já é paciente SPDS, qual desses detalhes é o seu favorito? Conta pra gente nos comentários!',
  },
  p44: {
    image: '/instagram/clinica/kit-higiene.jpg',
    caption:
      'Nem todo mundo precisa usar o mesmo creme dental, a mesma escova ou os mesmos produtos de higiene bucal.\n\nAqui na Clínica SPDS, a consulta de manutenção preventiva também é o momento de rever hábitos, orientar e selecionar os produtos mais adequados para cada paciente.\n\nAgende sua consulta de manutenção preventiva com a nossa equipe.',
  },
  p45: {
    image: '/instagram/clinica/lembretes.jpg',
    caption:
      'Alguns lembretes importantes para sua próxima consulta! 🤍\n\nA limpeza profissional pode contar com tecnologias que tornam determinadas etapas mais confortáveis, a sensibilidade dentária merece investigação e nem todo tratamento é indicado para todos os pacientes.\n\nAgende sua avaliação! 🦷',
  },

  // Edu ------------------------------------------------------------------------------------
  p14: {
    image: '/instagram/edu/normalize-examinar.jpg',
    caption: 'Conhecer o paciente. Avaliar riscos. Planejar o cuidado.\n\nO que mais precisamos normalizar na Odontologia?',
  },
  p37: {
    image: '/instagram/edu/hora-extra.jpg',
    caption:
      'Tem gente que quer receber o bônus de uma hora extra que nunca fez.\n\nA hora extra de que falo é o investimento que fazemos no próprio crescimento. Estudar o que ainda não dominamos. Pedir ajuda para corrigir uma dificuldade. Propor uma melhoria sem esperar que alguém peça.\n\nQueremos os juros de um capital que ainda não formamos.\n\nAntes de cobrar o retorno da sua hora extra, vale perguntar: você chegou a fazê-la?',
  },
  p4: {
    image: '/instagram/edu/escuta-acolhe.jpg',
    caption:
      '"Isso não deve ter nada a ver, doutor…"\n\nEssa frase merece espaço na consulta.\n\nO paciente escolhe o que contar a partir do que considera importante. Nós selecionamos o que ouvir a partir do que conhecemos. Entre essas duas seleções, alguma coisa pode ficar de fora.\n\nTer direção é necessário.\nSaber mudar de direção também.',
  },
  p46: {
    image: '/instagram/edu/fomo-jomo.jpg',
    caption:
      'Todo mundo vai. Eu preciso ir?\n\nRené Girard escreveu sobre o desejo mimético: muitas vezes, aprendemos com os outros o que desejar.\n\nÉ aí que gosto da ideia do JOMO, Joy of Missing Out: a alegria de ficar de fora. Poder escolher outra coisa sem sentir que estamos ficando para trás.\n\nTenho pensado mais nisso: quando aceito alguma coisa por medo de perder, do que estou abrindo mão?',
  },
  p47: {
    image: '/instagram/edu/sai-da-tela.jpg',
    caption:
      'Saí da tela para fazer um convite: venha aprender uma Odontologia muito além dos dentes.\n\nAs vagas para a turma 2027 da Formação em Odontologia Oncológica do Instituto SPDS estão abertas. Espero você.\n\nComeçamos em 11 de março de 2027, em formato híbrido, com aulas síncronas e gravadas e encontros presenciais em São Paulo.\n\nInformações e inscrições no link da bio.',
  },
  // Arte real reaproveitada (sem legenda própria: o texto é o gerado pela IA) -----------------
  p1: { image: '/instagram/instituto/laser-full-experience.jpg' },
  p5: { image: '/instagram/instituto/laser-convite-reels.jpg' },
  p9: { image: '/instagram/instituto/laser-full-experience.jpg' },
  p13: { image: '/instagram/instituto/seja-um-aluno.jpg' },
  p15: { image: '/instagram/instituto/aprendizado-continua.jpg' },
  p16: { image: '/instagram/instituto/estomatologia-pratica.jpg' },
  p18: { image: '/instagram/instituto/odontologia-oncologica.jpg' },
  p21: { image: '/instagram/instituto/quer-participar.jpg' },
  p22: { image: '/instagram/instituto/tbt-dvo.jpg' },
  p24: { image: '/instagram/instituto/black-friday.jpg' },
  p25: { image: '/instagram/instituto/laser-convite-reels.jpg' },
  p2: { image: '/instagram/clinica/cadeira.jpg' },
  p17: { image: '/instagram/clinica/mudamos-cuidado.jpg' },
  p26: { image: '/instagram/clinica/time-spds.jpg' },
  p30: { image: '/instagram/clinica/cinco-coisas.jpg' },
  p23: { image: '/instagram/edu/capa-editorial.jpg' },
  p48: { image: '/instagram/edu/osler.jpg', caption: 'Ouça o paciente; ele está lhe dizendo o diagnóstico. — William Osler' },
};

export function realPost(pieceId: string): RealPost | undefined {
  return REAL_POSTS[pieceId];
}
