// Dados editáveis do portal. Confirme com a Dra. Bianca antes de publicar.
export const site = {
  name: 'Dra. Bianca Bragaglia',
  title: 'Dra. Bianca Bragaglia | Medicina Integrativa e Canabinoide',
  crm: 'CRM-SC 22832',
  // RQE: preencher apenas se houver especialidade registrada (Res. CFM 2.336/2023 exige RQE para anunciar especialidade)
  rqe: '',
  tagline: 'Medicina Integrativa e Canabinoide',
  bioShort:
    'Medicina integrativa e canabinoide para otimizar a saúde, ganhar longevidade e viver com mais bem-estar — unindo ciência, natureza e bons hábitos.',
  whatsapp: '5548991304573',
  whatsappDisplay: '(48) 99130-4573',
  instagram: 'https://www.instagram.com/drabiancabragaglia/',
  instagramHandle: '@drabiancabragaglia',
  attendance: 'Atendimento presencial em Santa Catarina e por telemedicina',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://integrativa.med.br',
}

export const whatsappLink = (text = 'Olá, Dra. Bianca! Gostaria de agendar uma consulta.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export type Quote = { text: string; author: string }

// Frases de domínio público (atribuições tradicionais) + frases autorais do portal
export const quotes: Quote[] = [
  { text: 'Que seu alimento seja seu remédio, e seu remédio seja seu alimento.', author: 'Atribuída a Hipócrates' },
  { text: 'O médico trata, a natureza cura.', author: 'Aforismo latino — Medicus curat, natura sanat' },
  { text: 'As forças naturais que existem dentro de nós são as que verdadeiramente curam.', author: 'Atribuída a Hipócrates' },
  { text: 'É mais importante conhecer a pessoa que tem a doença do que a doença que a pessoa tem.', author: 'Atribuída a Hipócrates' },
  { text: 'A dose faz o veneno.', author: 'Paracelso' },
  { text: 'Curar às vezes, aliviar frequentemente, confortar sempre.', author: 'Aforismo da tradição médica' },
  { text: 'O melhor de todos os remédios é o repouso e o jejum.', author: 'Atribuída a Benjamin Franklin' },
  { text: 'Primeiro, não causar dano.', author: 'Primum non nocere' },
  {
    text: 'Não importa quantas metas você tem: se a sua saúde não for a sua prioridade, nenhuma delas se sustenta por muito tempo.',
    author: 'Dra. Bianca Bragaglia',
  },
]

export type Pillar = {
  slug: string
  title: string
  kicker: string
  icon: 'leaf' | 'sprout' | 'flower' | 'hourglass'
  summary: string
  quote: Quote
  intro: string[]
  sections: { title: string; body: string }[]
  forWhom: string[]
  care: string[]
  faq: { q: string; a: string }[]
  partner?: { name: string; kind: string; body: string[]; site: string; siteLabel: string; instagram: string; instagramHandle: string }
}

export const pillars: Pillar[] = [
  {
    slug: 'medicina-integrativa',
    title: 'Medicina Integrativa',
    kicker: 'O cuidado da pessoa inteira',
    icon: 'leaf',
    summary:
      'Une o melhor da medicina convencional a práticas complementares com respaldo científico, considerando corpo, mente, rotina e ambiente.',
    quote: quotes[3],
    intro: [
      'A Medicina Integrativa não substitui a medicina convencional: ela amplia o olhar. Exames, diagnóstico e tratamento caminham junto com alimentação, sono, movimento, manejo do estresse e relações.',
      'Cada plano é construído a partir da sua história. Duas pessoas com o mesmo diagnóstico raramente precisam do mesmo caminho.',
    ],
    sections: [
      { title: 'Consulta aprofundada', body: 'Tempo para ouvir: histórico de saúde, rotina, emoções, sono, intestino, alimentação e objetivos de vida.' },
      { title: 'Investigação de causas', body: 'Exames laboratoriais direcionados para entender desequilíbrios — e não apenas silenciar sintomas.' },
      { title: 'Plano personalizado', body: 'Combinação de condutas convencionais e complementares, com metas claras e revisões periódicas.' },
      { title: 'Longevidade', body: 'Prevenção e otimização da saúde para viver mais anos — e com mais qualidade em cada um deles.' },
    ],
    forWhom: [
      'Cansaço persistente, baixa energia',
      'Ansiedade, estresse e sono ruim',
      'Distúrbios digestivos e intestinais',
      'Quem busca prevenção e longevidade',
      'Quem deseja reduzir excessos de medicação com segurança, sob orientação médica',
    ],
    care: [
      'Não interrompa medicações por conta própria — qualquer ajuste é feito em consulta.',
      'Terapias complementares são escolhidas com base em evidências e no seu perfil.',
    ],
    faq: [
      { q: 'A Medicina Integrativa substitui meu tratamento atual?', a: 'Não. Ela complementa e conversa com os demais profissionais que acompanham você.' },
      { q: 'Quanto dura a consulta?', a: 'A primeira consulta é mais longa para permitir uma avaliação completa. Os retornos acompanham a evolução do plano.' },
    ],
  },
  {
    slug: 'fitoterapia',
    title: 'A Natureza Cura',
    kicker: 'Fitoterapia',
    icon: 'sprout',
    summary:
      'Plantas medicinais prescritas com critério: indicação, dose, qualidade do produto e interações avaliadas pela médica.',
    quote: quotes[1],
    intro: [
      'A humanidade usa plantas para cuidar da saúde há milênios. Hoje, a fitoterapia une esse saber tradicional à pesquisa científica e ao controle de qualidade.',
      'Natural não significa inofensivo: plantas têm princípios ativos, doses e interações. Por isso a prescrição é individual e acompanhada.',
    ],
    sections: [
      { title: 'Prescrição individual', body: 'A escolha da planta, forma farmacêutica e dose considera seu histórico, medicações e objetivos.' },
      { title: 'Segurança e interações', body: 'Avaliação de interações com medicamentos em uso, gestação, amamentação e condições de saúde.' },
      { title: 'Qualidade de origem', body: 'Orientação sobre fitoterápicos regularizados e farmácias de manipulação de confiança.' },
      { title: 'Alimentação como base', body: 'Ervas, temperos e alimentos funcionais no dia a dia potencializam o cuidado.' },
    ],
    forWhom: [
      'Apoio ao sono e ao manejo do estresse',
      'Saúde digestiva',
      'Sintomas do climatério',
      'Quem prefere abordagens com menos efeitos colaterais, quando indicadas',
    ],
    care: [
      'Evite automedicação com chás, cápsulas ou extratos sem orientação.',
      'Informe sempre todos os fitoterápicos e suplementos que você usa.',
    ],
    faq: [
      { q: 'Fitoterápico tem efeito colateral?', a: 'Pode ter. Por isso a dose e a combinação com outros medicamentos são avaliadas em consulta.' },
      { q: 'Posso usar junto com meus remédios?', a: 'Muitas vezes sim, mas algumas plantas interagem com medicamentos. A avaliação médica é indispensável.' },
    ],
  },
  {
    slug: 'cannabis-medicinal',
    title: 'CBD e Cannabis Medicinal',
    kicker: 'Medicina Canabinoide',
    icon: 'flower',
    summary:
      'Tratamento com canabinoides prescrito por médica, dentro das normas da Anvisa, com acompanhamento de dose e resposta.',
    quote: quotes[4],
    intro: [
      'O corpo humano possui um sistema endocanabinoide, envolvido na regulação de dor, sono, humor, apetite e inflamação. Os canabinoides, como o CBD (canabidiol), atuam sobre esse sistema.',
      'No Brasil, produtos de Cannabis para uso medicinal são regulamentados pela Anvisa e exigem prescrição médica, termo de consentimento do paciente e acompanhamento.',
    ],
    sections: [
      { title: 'Avaliação criteriosa', body: 'A indicação considera diagnóstico, tratamentos anteriores, medicações em uso e evidências disponíveis.' },
      { title: 'Dose individualizada', body: 'Início com doses baixas e ajuste gradual — “começar baixo e ir devagar” — com monitoramento de efeitos.' },
      { title: 'Caminho legal e seguro', body: 'Orientação sobre receita, Termo de Consentimento Livre e Esclarecido e acesso a produtos regularizados.' },
      { title: 'Acompanhamento contínuo', body: 'Registro de sintomas no diário do portal para ajustar o tratamento com base na sua resposta.' },
    ],
    forWhom: [
      'Condições em que há evidência científica, como algumas epilepsias refratárias',
      'Dor crônica, quando outras abordagens não foram suficientes',
      'Avaliação de casos de ansiedade e distúrbios do sono',
      'Pacientes que desejam entender se o tratamento é indicado para o seu caso',
    ],
    care: [
      'O tratamento só é iniciado após avaliação médica e assinatura do termo de consentimento.',
      'Não é indicado para todos — gestantes, lactantes e algumas condições exigem cautela ou contraindicam o uso.',
      'Este portal não divulga marcas nem comercializa produtos.',
    ],
    partner: {
      name: 'Associação Canábica Floriplanta',
      kind: 'Parceria de acolhimento',
      body: [
        'A Dra. Bianca atua em parceria com a Floriplanta, associação sem fins lucrativos de Florianópolis dedicada ao suporte no acesso ao tratamento com cannabis medicinal, com acolhimento humanizado.',
        'A associação ajuda pacientes e famílias a entender o caminho legal até o tratamento. A indicação, a prescrição e o acompanhamento continuam sendo feitos em consulta médica, e a escolha de onde acessar o tratamento é sempre do paciente.',
      ],
      site: 'https://floriplanta.com.br',
      siteLabel: 'floriplanta.com.br',
      instagram: 'https://www.instagram.com/flori.planta/',
      instagramHandle: '@flori.planta',
    },
    faq: [
      { q: 'CBD dá “barato”?', a: 'O CBD isolado não tem efeito psicoativo relevante. Produtos com THC exigem avaliação e ajuste ainda mais cuidadosos.' },
      { q: 'É legal no Brasil?', a: 'Sim, mediante prescrição médica e uso de produtos regularizados ou autorizados pela Anvisa, conforme as normas vigentes.' },
      { q: 'Preciso de exames antes?', a: 'Depende do caso. A necessidade é avaliada na primeira consulta.' },
    ],
  },
  {
    slug: 'jejum',
    title: 'Menos é Mais',
    kicker: 'Técnicas de Jejum',
    icon: 'hourglass',
    summary:
      'Estratégias de jejum e reorganização alimentar com indicação e supervisão médica, respeitando seu metabolismo e rotina.',
    quote: quotes[6],
    intro: [
      'Às vezes, o que o corpo mais precisa é de pausa. Protocolos de jejum, quando bem indicados, podem apoiar a saúde metabólica e a relação com a comida.',
      'Jejum não é dieta da moda nem solução para todos. A estratégia certa depende de exames, medicações em uso, histórico e objetivos — e precisa de acompanhamento.',
    ],
    sections: [
      { title: 'Avaliação metabólica', body: 'Exames e histórico definem se o jejum é indicado e qual modalidade faz sentido para você.' },
      { title: 'Protocolos graduais', body: 'Da redução de beliscos ao jejum intermitente, a progressão é feita no seu ritmo.' },
      { title: 'Qualidade do que se come', body: 'Menos é mais também no prato: comida de verdade, menos ultraprocessados.' },
      { title: 'Monitoramento', body: 'Registro de energia, sono e bem-estar no diário do portal para ajustes seguros.' },
    ],
    forWhom: [
      'Quem busca melhorar a saúde metabólica com orientação',
      'Quem quer reorganizar horários e qualidade alimentar',
      'Adultos sem contraindicações, após avaliação',
    ],
    care: [
      'Não indicado para gestantes, lactantes, menores de idade ou pessoas com histórico de transtornos alimentares.',
      'Pessoas com diabetes, especialmente em uso de insulina ou hipoglicemiantes, só devem jejuar com supervisão médica direta.',
      'Nunca inicie jejuns prolongados por conta própria.',
    ],
    faq: [
      { q: 'Jejum intermitente emagrece?', a: 'Pode ajudar algumas pessoas, mas o objetivo aqui é saúde. O resultado varia e depende do conjunto do plano.' },
      { q: 'Posso tomar café durante o jejum?', a: 'Depende do protocolo. Isso é combinado de forma individual em consulta.' },
    ],
  },
]

export const journey = [
  { title: 'Cadastro', body: 'Crie sua conta e conte um pouco da sua história de saúde.' },
  { title: 'Primeira consulta', body: 'Avaliação aprofundada, presencial ou online.' },
  { title: 'Plano integrativo', body: 'Condutas personalizadas e metas claras para você.' },
  { title: 'Acompanhamento', body: 'Diário de bem-estar, retornos e ajustes contínuos.' },
]

export const faq = [
  { q: 'Como agendo minha consulta?', a: 'Faça seu cadastro no portal e solicite um horário, ou fale diretamente pelo WhatsApp.' },
  { q: 'Atende por telemedicina?', a: 'Sim. A teleconsulta é regulamentada e pode ser uma opção conforme o seu caso.' },
  { q: 'Meus dados ficam seguros?', a: 'Seus dados de saúde são protegidos, acessíveis apenas por você e pela médica, conforme a LGPD.' },
  { q: 'Preciso levar exames?', a: 'Se tiver exames recentes, envie ou leve na consulta. Novos exames podem ser solicitados.' },
]
