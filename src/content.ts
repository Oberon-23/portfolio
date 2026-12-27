/*
 * Todo o texto e todos os links do portfólio ficam aqui.
 * Para editar uma frase, um link ou um projeto, mexa só neste arquivo.
 */
import breno from '@/assets/breno.webp';
import pipeline from '@/assets/projects/pipeline.webp';
import logLight from '@/assets/projects/logistica-light.webp';
import logDark from '@/assets/projects/logistica-dark.webp';
import qLight from '@/assets/projects/qualidade-light.webp';
import qDark from '@/assets/projects/qualidade-dark.webp';
import sgqLight from '@/assets/projects/sgq-light.webp';
import sgqDark from '@/assets/projects/sgq-dark.webp';
import sdLight from '@/assets/projects/servicedesk-light.webp';
import sdDark from '@/assets/projects/servicedesk-dark.webp';
import paLight from '@/assets/projects/people-light.webp';
import paDark from '@/assets/projects/people-dark.webp';

export type Language = 'pt' | 'en';

/* ---------- links (os mesmos nos dois idiomas) ---------- */
export const LINKS = {
  email: 'brenoosbr@outlook.com',
  whatsapp: 'https://wa.me/5522997789693?text=Ol%C3%A1%20Breno,%20vim%20do%20seu%20portf%C3%B3lio!',
  linkedin: 'https://www.linkedin.com/in/brenosilvarangel/',
  github: 'https://github.com/Oberon-23',
  kaggle: 'https://www.kaggle.com/brenosilvabarros',
  // Painéis publicados na Vercel: confira se os endereços batem com os do seu painel da Vercel.
  painelQualidade: 'https://painel-qualidade-rotalume.vercel.app',
  repoPipeline: 'https://github.com/Oberon-23/service-desk-analytics-mvp',
  kagglePipeline: 'https://www.kaggle.com/code/brenosilvabarros/an-lise-de-chamados-de-service-desk-itsm-real',
  repoQualidade: 'https://github.com/Oberon-23/painel-qualidade-rotalume',
  painelLogistica: 'https://painel-logistica-rotalume.vercel.app',
  repoLogistica: 'https://github.com/Oberon-23/painel-logistica-rotalume',
  sgq: 'https://sqgrotalume.vercel.app',
  repoSgq: 'https://github.com/Oberon-23/SGQ-Rotalume',
  painelPeople: 'https://painel-people-analytics.vercel.app',
  repoPeople: 'https://github.com/Oberon-23/painel-people-analytics',
  painelServiceDesk: 'https://painel-servicedesk-rotalume.vercel.app',
  repoServiceDesk: 'https://github.com/Oberon-23/painel-servicedesk-rotalume',
};

export const PHOTO = breno;

export interface ProjectLink { label: string; href: string; kind: 'demo' | 'github' | 'kaggle' }
export interface Project {
  id: string;
  category: string;
  title: string;
  question: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  image: { light: string; dark: string; alt: string };
  badge?: string;
  details: { heading: string; items: string[] }[];
}

export interface CaseItem {
  id: string;
  category: string;
  title: string;
  situation: string;
  metric: { label: string; from?: number; to: number; unit: string; period: string };
  stages: { letter: string; title: string; text: string }[];
  takeaway: string;
}

interface Content {
  nav: { about: string; value: string; skills: string; projects: string; cases: string; experience: string; education: string; certs: string; contact: string; menu: string; theme: string; system: string; light: string; dark: string; language: string };
  hero: { kicker: string; title: string; intro: string; ctaProjects: string; ctaContact: string; ctaLinkedin: string; photoAlt: string; status: string; highlights: { title: string; text: string }[] };
  about: { title: string; paragraphs: string[]; facts: { value: string; label: string }[] };
  value: { title: string; lead: string; items: { title: string; text: string }[] };
  skills: { title: string; lead: string; groups: { title: string; items: string[] }[] };
  projects: { title: string; lead: string; question: string; details: string; close: string; more: string; less: string; items: Project[] };
  cases: { title: string; lead: string; before: string; after: string; result: string; items: CaseItem[] };
  experience: { title: string; lead: string; items: { role: string; company: string; period: string; place: string; bullets: string[] }[] };
  education: { title: string; degrees: { course: string; school: string; period: string; status: string }[]; certTitle: string; certGroups: { title: string; items: { name: string; issuer: string; date?: string }[] }[] };
  contact: { title: string; text: string; email: string };
  ui: { more: string; less: string };
  footer: string;
}

const IMG = {
  pipeline: { light: pipeline, dark: pipeline },
  log: { light: logLight, dark: logDark },
  q: { light: qLight, dark: qDark },
  sgq: { light: sgqLight, dark: sgqDark },
  sd: { light: sdLight, dark: sdDark },
  pa: { light: paLight, dark: paDark },
};

export const CONTENT: Record<Language, Content> = {
  pt: {
    nav: { about: 'Sobre', value: 'Como ajudo', skills: 'Competências', projects: 'Projetos', cases: 'Cases', experience: 'Experiência', education: 'Formação', certs: 'Certificações', contact: 'Contato', menu: 'Menu', theme: 'Tema', system: 'Sistema', light: 'Claro', dark: 'Escuro', language: 'Idioma' },
    hero: {
      kicker: 'Processos · Melhoria contínua · Dados · Tecnologia',
      title: 'Processos mapeados, medidos e melhorados.',
      intro: 'Sou o Breno, estudante de Engenharia de Produção e analista com foco em processos. Mapeio o fluxo, acho gargalos e causas, padronizo a forma de trabalhar e uso dados para acompanhar se a melhoria funcionou.',
      ctaProjects: 'Ver projetos',
      ctaContact: 'Fale comigo',
      ctaLinkedin: 'LinkedIn',
      photoAlt: 'Foto de Breno Silva',
      status: 'Aberto a oportunidades',
      highlights: [
        { title: 'Processos', text: 'Mapeamento em BPMN e SIPOC, análise de gargalos e padronização' },
        { title: 'Melhoria contínua', text: 'PDCA, Pareto, Lean Six Sigma, Scrum e Kanban' },
        { title: 'Dados e painéis', text: 'Power BI, Excel, SQL e Python para medir o resultado' },
      ],
    },
    about: {
      title: 'Sobre',
      paragraphs: [
        'Sou estudante de Engenharia de Produção e formado em Análise e Desenvolvimento de Sistemas, com curso de Data Analytics & IA. Essa combinação junta a visão de processo da engenharia com as ferramentas de dados e de tecnologia.',
        'Gosto de começar entendendo como o processo roda hoje: mapear o fluxo, achar o gargalo e a causa, propor a melhoria e medir se a mudança funcionou. Uso BPMN, SIPOC, PDCA, Lean e Power BI, e quando ajuda, SQL, Python e React para automatizar e acompanhar.',
        'Os projetos deste portfólio partem de uma empresa fictícia e de uma base pública real, e mostram como eu penso, do dado até a decisão.',
      ],
      facts: [
        { value: '6', label: 'projetos no portfólio, do dado à decisão' },
        { value: '3', label: 'formações: Análise e Desenvolvimento de Sistemas, curso de Data Analytics & IA e Engenharia de Produção (em curso)' },
        { value: 'Processos', label: 'mapeados, medidos e melhorados com dados' },
      ],
    },
    value: {
      title: 'Como ajudo a operação',
      lead: 'Três frentes em que eu gero resultado, do problema na operação até a ação que resolve.',
      items: [
        { title: 'Processos mapeados e padronizados', text: 'Fluxos em BPMN e SIPOC com etapa, responsável e evidência, do registro do problema até a verificação de eficácia, como pede a ISO 9001.' },
        { title: 'Gargalos e causa raiz', text: 'Pareto, Ishikawa, 5 Porquês e PDCA para ir do sintoma à causa e acompanhar se a ação de fato funcionou.' },
        { title: 'Indicadores que a gestão entende', text: 'Prazos, retrabalho, OEE e OTIF em painéis com meta, situação e uma frase em português simples no topo.' },
      ],
    },
    skills: {
      title: 'Competências',
      lead: 'Ferramentas e métodos que uso nos projetos e no trabalho.',
      groups: [
        { title: 'Processos', items: ['Mapeamento de processos', 'BPMN', 'Bizagi', 'SIPOC', 'Fluxograma', 'Análise de gargalos', 'Redesenho de processos', 'Padronização', 'Indicadores de processo', 'Automação de processos', 'Digitalização de processos', 'Gestão de demandas', 'Planejamento de produção (PCP)', 'Kanban', 'Scrum', 'Lean'] },
        { title: 'Melhoria contínua', items: ['Lean Six Sigma', 'PDCA', 'Pareto e Ishikawa', '5 Porquês e 5W2H', 'VSM', 'Kaizen', '5S', 'Gestão de riscos', 'ISO 9001'] },
        { title: 'BI e planilhas', items: ['Power BI', 'DAX', 'Relatórios gerenciais', 'Excel avançado', 'Automação de planilhas', 'Macros (VBA)', 'Power Automate', 'Power Apps', 'SharePoint', 'DocuSign', 'Microsoft Planner'] },
        { title: 'Dados', items: ['Governança de dados', 'Qualidade de dados', 'SQL', 'Python', 'pandas', 'DuckDB', 'Modelagem dimensional'] },
        { title: 'Desenvolvimento', items: ['React', 'TypeScript', 'JavaScript', 'Git'] },
      ],
    },
    projects: {
      title: 'Projetos em destaque',
      lead: '',
      question: 'Pergunta',
      details: 'Detalhes',
      close: 'Fechar',
      more: 'Ver mais projetos',
      less: 'Ver menos projetos',
      items: [
        {
          id: 'pipeline',
          category: 'Análise de processo · Base real',
          title: 'Gargalos e retrabalho em um processo real',
          question: 'Onde o processo perde tempo, quando a demanda chega e onde há retrabalho?',
          description: 'Pipeline em Python e SQL que transforma o log de 141 mil eventos de um processo de atendimento real (base pública da UCI) em indicadores de prazo, retrabalho e picos de demanda, com testes de qualidade dos dados.',
          tags: ['SQL', 'Python', 'DuckDB', 'Power BI', 'Qualidade de dados'],
          links: [
            { label: 'GitHub', href: LINKS.repoPipeline, kind: 'github' },
            { label: 'Notebook no Kaggle', href: LINKS.kagglePipeline, kind: 'kaggle' },
          ],
          image: { ...IMG.pipeline, alt: 'Mapa de calor da demanda por dia da semana e hora' },
          details: [
            { heading: 'O que foi feito', items: ['Ingestão fiel do log bruto (Bronze), limpeza e modelo estrela (Silver) e cinco tabelas analíticas (Gold) exportadas para o Power BI.', 'Dez testes automáticos de qualidade de dados: chave única, datas coerentes, integridade entre tabelas e outros.', 'Versão exploratória em notebook, publicada no Kaggle.'] },
            { heading: 'Por que é relevante', items: ['Roda contra a base real de 24.918 casos sem nenhum ajuste no SQL.', 'Na base real, um teste falha: o prazo calculado concorda só 81,4% com o campo original, porque a regra de prazo da empresa não é conhecida. Isso está documentado, não escondido.'] },
          ],
        },
        {
          id: 'sgq',
          category: 'Sistema web · Gestão da qualidade',
          title: 'SGQ Rotalume: sistema de gestão da qualidade',
          question: 'Como tirar a qualidade das planilhas e garantir o PDCA do registro da não conformidade até a eficácia?',
          description: 'Sistema web alinhado à ISO 9001:2015 com sete módulos: não conformidades, processos com SIPOC, riscos e oportunidades, auditorias internas, documentos, indicadores e análise crítica pela direção. Tem perfis de acesso, histórico de alterações e relatórios em PDF.',
          tags: ['React', 'TypeScript', 'ISO 9001', 'PDCA', 'Ishikawa', '5W2H'],
          links: [
            { label: 'Abrir sistema', href: LINKS.sgq, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoSgq, kind: 'github' },
          ],
          image: { ...IMG.sgq, alt: 'Painel do SGQ Rotalume com pendências, indicadores e não conformidades' },
          badge: 'Dados fictícios',
          details: [
            { heading: 'O que foi feito', items: ['Não conformidades em 5 etapas do PDCA, com 5 Porquês, Ishikawa 6M e plano 5W2H. O sistema não deixa avançar sem causa raiz nem encerrar sem evidência de eficácia.', 'Matriz de riscos 5×5, checklist de auditoria por requisito da ISO e análise crítica montada automaticamente a partir dos outros módulos.', 'Relatório de não conformidade (RNC), relatório de auditoria e ata de análise crítica em PDF, prontos para assinar.'] },
            { heading: 'Pensado como produto', items: ['Quatro perfis (gestão da qualidade, dono de processo, auditor e leitor), com histórico de quem alterou o quê, quando e o valor anterior.', 'Minhas pendências, notificações de prazo e busca geral em todos os módulos.', 'Camada de dados pronta para trocar o navegador por um banco de dados, com testes automáticos rodando no GitHub.'] },
          ],
        },
        {
          id: 'servicedesk',
          category: 'Dashboard · Qualidade do atendimento',
          title: 'Service Desk: prazos, fila e satisfação',
          question: 'Os chamados são resolvidos no prazo? O que está para vencer e do que os usuários reclamam?',
          description: 'Painel de central de serviço com uma operação ao vivo (fila, analistas em pausa e nível de serviço minuto a minuto), SLA de resposta e resolução, fila com prazo consumido, desempenho por analista e comentários da pesquisa de satisfação agrupados em temas com ação sugerida.',
          tags: ['ITIL 4', 'SLA', 'Erlang C', 'CSAT', 'React', 'TypeScript'],
          links: [
            { label: 'Abrir painel', href: LINKS.painelServiceDesk, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoServiceDesk, kind: 'github' },
          ],
          image: { ...IMG.sd, alt: 'Visão geral do painel de Service Desk com prazos, satisfação e canais' },
          badge: 'Dados fictícios',
          details: [
            { heading: 'O que foi feito', items: ['Operação ao vivo: simulação de um dia útil com fila por canal e unidade, estado de cada analista (atendimento, pausa, almoço) com alerta de pausa estourada, e dimensionamento por Erlang C comparado à escala.', 'SLA de resposta e de resolução por prioridade, mediana do tempo de resolução, resolução no primeiro contato (FCR), reabertura e CSAT, como na prática de ITIL 4.', 'Fila com o quanto do prazo cada chamado já consumiu e mapa de calor da chegada por dia e hora, para agir antes de vencer e montar a escala.', 'Comentários da pesquisa agrupados em temas, cada um com uma ação de melhoria sugerida, e um assistente que responde perguntas comuns com os próprios números do painel.'] },
            { heading: 'Cenários simulados', items: ['Migração de e-mail que dobra os chamados e derruba a satisfação.', 'Portal de autoatendimento que reduz os chamados de senha, e uma queda de VPN com 64 chamados em uma manhã.'] },
          ],
        },
        {
          id: 'qualidade',
          category: 'Dashboard · Qualidade industrial',
          title: 'Qualidade e processos',
          question: 'A fábrica está eficiente? O processo está estável? Quais defeitos atacar primeiro?',
          description: 'OEE em cascata, cartas de controle X̄-R com regras de Western Electric, Pareto de defeitos e quadro PDCA de ações corretivas.',
          tags: ['CEP', 'OEE', 'Pareto', 'PDCA', 'ISO 9001', 'React'],
          links: [
            { label: 'Abrir painel', href: LINKS.painelQualidade, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoQualidade, kind: 'github' },
          ],
          image: { ...IMG.q, alt: 'Carta de controle do painel de qualidade' },
          badge: 'Dados fictícios',
          details: [
            { heading: 'O que foi feito', items: ['OEE por linha, decomposto em disponibilidade, performance e qualidade.', 'Carta X̄-R com limites calculados e regras de Western Electric para separar variação normal de causa especial.', 'Cpk sinalizado como não confiável quando o processo sai de controle, apontando para o Ppk.', 'Causa raiz pelos 6M do Ishikawa e ações corretivas no ciclo PDCA (ISO 9001:2015, cláusula 10.2).'] },
            { heading: 'Cenários simulados', items: ['Desgaste de ferramenta, equipe nova sem padronização e umidade afetando a pintura.'] },
          ],
        },
        {
          id: 'logistica',
          category: 'Dashboard · Qualidade do processo logístico',
          title: 'Logística: nível de serviço e falhas de entrega',
          question: 'As entregas chegam no prazo e completas? Onde e por que o processo falha?',
          description: 'Painel de nível de serviço (OTIF), prazo, custo de frete e produtividade de 3 centros de distribuição e 5 transportadoras, com uma frase no topo que diz onde está o problema.',
          tags: ['OTIF', 'Indicadores de processo', 'Análise de falhas', 'React', 'TypeScript'],
          links: [
            { label: 'Abrir painel', href: LINKS.painelLogistica, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoLogistica, kind: 'github' },
          ],
          image: { ...IMG.log, alt: 'Visão geral do painel de logística com OTIF, prazo, frete e avarias' },
          badge: 'Dados fictícios',
          details: [
            { heading: 'O que foi feito', items: ['OTIF (no prazo e completo) como indicador principal, em vez de só atraso médio: pune tanto o atraso quanto a entrega incompleta.', 'Frete sobre o valor transportado e custo por kg, por região e por transportadora, ao lado da produtividade de cada CD (linhas separadas por hora), para não reduzir custo escondendo perda de produtividade.', 'Motivos de falha, avarias e estoque, com filtros de período, CD e região.'] },
            { heading: 'Cenários simulados', items: ['Uma transportadora barata, mas que mais atrasa: a decisão real entre custo e confiabilidade.', 'Troca de sistema de armazém (WMS) em um CD, com queda temporária de produtividade, pico de Black Friday e alta do diesel.'] },
          ],
        },
        {
          id: 'people',
          category: 'Dados e segurança da informação',
          title: 'People Analytics com segurança no banco',
          question: 'Como mostrar indicadores de RH sem que cada pessoa veja mais dados do que deveria?',
          description: 'Painel de RH (turnover, absenteísmo, clima e igualdade salarial) em que o banco de dados decide o que cada perfil recebe. A mesma consulta devolve 523, 345, 158 ou 0 registros, conforme quem pergunta.',
          tags: ['LGPD', 'PostgreSQL', 'RLS', 'Auditoria', 'Next.js', 'TypeScript'],
          links: [
            { label: 'Abrir painel', href: LINKS.painelPeople, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoPeople, kind: 'github' },
          ],
          image: { ...IMG.pa, alt: 'Visão geral do painel de People Analytics' },
          badge: 'Dados fictícios',
          details: [
            { heading: 'O que foi feito', items: ['Permissão por linha (Row Level Security) no PostgreSQL: a diretora vê a empresa, o HRBP a diretoria dele, a gerente a equipe e o analista só grupos.', 'Salário e CPF liberados por perfil, com CPF mascarado; médias de grupos com menos de 5 pessoas ficam ocultas para não revelar ninguém.', 'Sessão assinada que o próprio banco confere e registro de todo acesso a dado pessoal, que o aplicativo não consegue apagar.'] },
            { heading: 'Como provar', items: ['Uma página roda ao vivo 11 tentativas de burlar as regras, como ler a tabela direto, trocar o usuário da sessão e apagar a auditoria. Todas são barradas ou filtradas pelo banco.', '21 testes automáticos contra um PostgreSQL real, rodando no GitHub a cada mudança.'] },
          ],
        },
      ],
    },
    cases: {
      title: 'Cases',
      lead: 'Situações reais de trabalho em que apliquei método para melhorar um resultado, do problema ao número.',
      before: 'Antes',
      after: 'Depois',
      result: 'Resultado',
      items: [
        {
          id: 'pdca-csat',
          category: 'Melhoria contínua · Atendimento',
          title: 'PDCA para elevar o CSAT da equipe',
          situation: 'O CSAT da equipe do chat estava em cerca de 87%, bem abaixo do que a equipe costuma entregar, porque analistas vindos do telefone tiveram dificuldade com o fluxo do chat. Como o CSAT da equipe é a soma dos CSATs dos analistas, o resultado deles puxou o número geral para baixo. Além disso, poucos usuários respondiam à pesquisa: o script era longo e nem sempre as explicações dos analistas eram claras.',
          metric: { label: 'CSAT da equipe', from: 87, to: 98, unit: '%', period: 'a partir de um ponto de partida de cerca de 87%' },
          stages: [
            { letter: 'P', title: 'Planejar', text: 'Diagnóstico: o CSAT baixo vinha dos analistas novos no chat, e a pesquisa tinha poucas respostas por causa do script longo.' },
            { letter: 'D', title: 'Executar', text: 'Trabalho com os analistas que tinham dificuldade no fluxo do chat. Propus um script de pesquisa mais curto e claro.' },
            { letter: 'C', title: 'Verificar', text: 'Acompanhamento do CSAT de cada analista e do CSAT da equipe.' },
            { letter: 'A', title: 'Agir', text: 'O CSAT dos analistas subiu e o da equipe chegou a 98%. O script curto virou o padrão.' },
          ],
          takeaway: 'Como o CSAT da equipe é a soma dos analistas, melhorar quem estava abaixo e simplificar a pesquisa levou o número geral a 98%.',
        },
      ],
    },
    experience: {
      title: 'Experiência',
      lead: 'Onde apliquei processos, melhoria contínua e dados no trabalho.',
      items: [
        {
          role: 'Analista de Planejamento Pleno',
          company: 'Infra S.A.',
          period: 'dez. 2026 – atual',
          place: 'Campos dos Goytacazes, RJ',
          bullets: [
            'Governança e qualidade de dados: padronização, estruturação e organização de bases de dados, promovendo consistência, integridade e confiabilidade das informações.',
            'Business Intelligence e Analytics: desenvolvimento e atualização de dashboards e relatórios no Power BI, com foco na análise de dados de distribuição e comercialização de combustíveis e no acompanhamento de informações operacionais e comerciais.',
            'Indicadores e gestão corporativa: consolidação de dados, elaboração de relatórios gerenciais e manutenção de controles para acompanhamento de desempenho e atividades corporativas.',
            'Automação e integração de processos: criação de fluxos automatizados com Microsoft Power Automate, SharePoint e DocuSign, para otimizar rotinas, reduzir tarefas manuais e aprimorar processos.',
            'Implantação de soluções corporativas: participação na implantação dos sistemas Linkana e Reconecta RH, apoiando a digitalização e a evolução dos processos internos.',
            'Planejamento e gestão de demandas: uso do Microsoft Planner com Kanban para estruturar atividades, planejar a semana, acompanhar prazos e controlar entregas.',
            'Melhoria contínua: identificação de oportunidades de otimização, padronização e digitalização de processos, com foco na eficiência operacional.',
          ],
        },
        {
          role: 'Analista de Suporte Corporativo · Ponto Focal de Qualidade',
          company: 'Indra Group (Minsait), projeto Petrobras',
          period: 'mar. 2026 – dez. 2026',
          place: 'Campos dos Goytacazes, RJ',
          bullets: [
            'Ponto focal de qualidade de uma equipe de 18 pessoas, apoiando a supervisão no acompanhamento de CSAT, TMI e backlog.',
            'Aplicação de PDCA que elevou o CSAT de 80% para 97% em 3 meses.',
            'Mapeamento dos fluxos de atendimento para achar gargalos e padronizar atividades, com soluções em Excel, Power BI e ServiceNow para automatizar controles.',
            'Atendimento técnico a usuários pelo ServiceNow: incidentes, solicitações, instalações de software e orientação em campo.',
          ],
        },
        {
          role: 'Analista Ticket Manager · Backoffice',
          company: 'Indra Group (Minsait), projeto Petrobras',
          period: 'set. 2025 – mar. 2026',
          place: 'Campos dos Goytacazes, RJ',
          bullets: [
            'Gestão de incidentes e solicitações no ServiceNow em uma operação de 30 pessoas.',
            'Acompanhamento de CSAT, TMI e SLA, com planos de ação para melhorar o fluxo de atendimento.',
            'Redução de 45% no tempo médio de resolução e de 12 dias no backlog.',
            'Redução de 30% nos tickets recorrentes, com análise de causa raiz e ações corretivas.',
          ],
        },
        {
          role: 'Engenheiro de Software (PJ)',
          company: 'Rachel AI',
          period: 'mar. 2024 – ago. 2025',
          place: 'Londres, Reino Unido (remoto)',
          bullets: [
            'Desenvolvimento de aplicações web com React, TypeScript, HTML e CSS, com interfaces responsivas e componentes reutilizáveis.',
            'Otimização de SEO e Core Web Vitals para aumentar a visibilidade e o desempenho da plataforma.',
            'Monitoramento de métricas de uso e desempenho para apoiar decisões de produto.',
          ],
        },
        {
          role: 'Estagiário em Engenharia de Software',
          company: 'Instituto Politécnico de Ensino (IPE)',
          period: 'mar. 2025 – mai. 2025',
          place: 'Campos dos Goytacazes, RJ',
          bullets: [
            'Desenvolvimento e manutenção de sistemas de gestão acadêmica e administrativa.',
            'Estruturação e padronização de bases de dados, com mais confiabilidade e rastreabilidade.',
            'Relatórios técnicos para análise de desempenho e oportunidades de melhoria.',
          ],
        },
        {
          role: 'Analista de Dados',
          company: 'EREME Distribuidora',
          period: 'jul. 2023 – nov. 2023',
          place: 'Campos dos Goytacazes, RJ',
          bullets: [
            'Validação e padronização de dados de APIs, bancos de dados e planilhas, reduzindo inconsistências.',
            'Extração, transformação e consolidação de dados de várias fontes com Python e SQL.',
            'Criação de KPIs e de dashboards em Power BI para acompanhar resultados e apoiar decisões.',
          ],
        },
      ],
    },
    education: {
      title: 'Formação',
      degrees: [
        { course: 'Curso de Data Analytics & IA', school: 'Preditiva Analytics', period: 'ago. 2025 – jul. 2026', status: 'Concluído' },
        { course: 'Engenharia de Produção', school: 'UNIGRAN · Bacharelado', period: 'fev. 2026 – dez. 2029 (previsão)', status: 'Em andamento' },
        { course: 'Análise e Desenvolvimento de Sistemas', school: 'UNIGRAN EAD · Tecnólogo', period: 'fev. 2023 – jul. 2025', status: 'Concluído' },
      ],
      certTitle: 'Certificações',
      certGroups: [
        {
          title: 'Qualidade e melhoria contínua',
          items: [
            { name: 'Lean Six Sigma Yellow Belt', issuer: 'FM2S', date: 'mar. 2026' },
            { name: 'Lean Six Sigma Green Belt', issuer: 'FM2S', date: 'dez. 2026' },
            { name: 'Metodologia Lean', issuer: 'FM2S', date: 'mai. 2026' },
            { name: 'Especialista Lean', issuer: 'FM2S', date: 'dez. 2026' },
            { name: 'Gestão da Qualidade', issuer: 'FM2S', date: 'abr. 2026' },
            { name: 'Análise e Melhoria de Processos', issuer: 'Enap', date: 'out. 2026' },
          ],
        },
        {
          title: 'Processos e gestão do trabalho',
          items: [
            { name: 'Mapeamento e Automação de Processos', issuer: 'Enap', date: 'out. 2026' },
            { name: 'BPM, BPMN e Modelagem de Processos', issuer: 'Udemy', date: 'nov. 2026' },
            { name: 'Gestão de Riscos', issuer: 'Enap', date: 'out. 2026' },
            { name: 'Método Kanban & Scrum', issuer: 'FM2S', date: 'nov. 2026' },
            { name: 'Scrum Fundamentals Certified (SFC)', issuer: 'SCRUMstudy', date: 'nov. 2026' },
            { name: 'Kanban Essentials Certified (KEC)', issuer: 'SCRUMstudy', date: 'nov. 2026' },
          ],
        },
        {
          title: 'Dados e tecnologia',
          items: [
            { name: 'Microsoft Excel para Análise de Dados', issuer: 'Preditiva Analytics', date: 'ago. 2026' },
            { name: 'Excel Avançado & Power BI', issuer: 'Preditiva Analytics', date: 'ago. 2026' },
            { name: 'SQL para Análise de Dados', issuer: 'Preditiva Analytics', date: 'ago. 2026' },
            { name: 'Inteligência Artificial', issuer: 'Preditiva Analytics', date: 'ago. 2026' },
            { name: 'Power Automate', issuer: 'Udemy', date: 'dez. 2026' },
          ],
        },
      ],
    },
    ui: { more: 'Ver mais', less: 'Ver menos' },
    contact: {
      title: 'Vamos conversar',
      text: 'Estou aberto a oportunidades em análise e melhoria de processos, qualidade e dados. Se quiser trocar uma ideia sobre um projeto ou uma vaga, é só chamar.',
      email: 'Enviar e-mail',
    },
    footer: 'Todos os direitos reservados.',
  },

  en: {
    nav: { about: 'About', value: 'How I help', skills: 'Skills', projects: 'Projects', cases: 'Cases', experience: 'Experience', education: 'Education', certs: 'Certifications', contact: 'Contact', menu: 'Menu', theme: 'Theme', system: 'System', light: 'Light', dark: 'Dark', language: 'Language' },
    hero: {
      kicker: 'Processes · Continuous improvement · Data · Technology',
      title: 'Processes mapped, measured and improved.',
      intro: "I'm Breno, a Production Engineering student and an analyst focused on processes. I map the flow, find bottlenecks and root causes, standardize how work is done and use data to check whether the improvement worked.",
      ctaProjects: 'See projects',
      ctaContact: 'Get in touch',
      ctaLinkedin: 'LinkedIn',
      photoAlt: 'Photo of Breno Silva',
      status: 'Open to opportunities',
      highlights: [
        { title: 'Processes', text: 'BPMN and SIPOC mapping, bottleneck analysis and standardization' },
        { title: 'Continuous improvement', text: 'PDCA, Pareto, Lean Six Sigma, Scrum and Kanban' },
        { title: 'Data and dashboards', text: 'Power BI, Excel, SQL and Python to measure results' },
      ],
    },
    about: {
      title: 'About',
      paragraphs: [
        "I'm a Production Engineering student with a degree in Systems Analysis and Development and a Data Analytics & AI course. This mix brings together engineering's process view and data and technology tools.",
        'I like to start by understanding how the process runs today: map the flow, find the bottleneck and the cause, propose the improvement and measure whether the change worked. I use BPMN, SIPOC, PDCA, Lean and Power BI, and when it helps, SQL, Python and React to automate and track.',
        'The projects in this portfolio start from a fictional company and a real public dataset, and show how I think, from data to decision.',
      ],
      facts: [
        { value: '6', label: 'portfolio projects, from data to decision' },
        { value: '3', label: 'programs: Systems Analysis and Development, a Data Analytics & AI course and Production Engineering (in progress)' },
        { value: 'Processes', label: 'mapped, measured and improved with data' },
      ],
    },
    value: {
      title: 'How I help operations',
      lead: 'Three areas where I deliver results, from the problem on the floor to the action that fixes it.',
      items: [
        { title: 'Mapped, standardized processes', text: 'BPMN and SIPOC flows with stage, owner and evidence, from logging the problem to verifying effectiveness, as ISO 9001 requires.' },
        { title: 'Bottlenecks and root cause', text: 'Pareto, Ishikawa, 5 Whys and PDCA to go from symptom to cause and check whether the action actually worked.' },
        { title: 'KPIs management understands', text: 'Lead times, rework, OEE and OTIF in dashboards with targets, status and a plain-language sentence on top.' },
      ],
    },
    skills: {
      title: 'Skills',
      lead: 'Tools and methods I use in projects and at work.',
      groups: [
        { title: 'Processes', items: ['Process mapping', 'BPMN', 'Bizagi', 'SIPOC', 'Flowcharts', 'Bottleneck analysis', 'Process redesign', 'Standardization', 'Process KPIs', 'Process automation', 'Process digitization', 'Demand management', 'Production planning (PCP)', 'Kanban', 'Scrum', 'Lean'] },
        { title: 'Continuous improvement', items: ['Lean Six Sigma', 'PDCA', 'Pareto and Ishikawa', '5 Whys and 5W2H', 'VSM', 'Kaizen', '5S', 'Risk management', 'ISO 9001'] },
        { title: 'BI and spreadsheets', items: ['Power BI', 'DAX', 'Management reporting', 'Advanced Excel', 'Spreadsheet automation', 'Macros (VBA)', 'Power Automate', 'Power Apps', 'SharePoint', 'DocuSign', 'Microsoft Planner'] },
        { title: 'Data', items: ['Data governance', 'Data quality', 'SQL', 'Python', 'pandas', 'DuckDB', 'Dimensional modeling'] },
        { title: 'Development', items: ['React', 'TypeScript', 'JavaScript', 'Git'] },
      ],
    },
    projects: {
      title: 'Featured projects',
      lead: '',
      question: 'Question',
      details: 'Details',
      close: 'Close',
      more: 'See more projects',
      less: 'See fewer projects',
      items: [
        {
          id: 'pipeline',
          category: 'Process analysis · Real data',
          title: 'Bottlenecks and rework in a real process',
          question: 'Where does the process lose time, when does demand arrive and where is there rework?',
          description: 'Python and SQL pipeline that turns the 141k-event log of a real service process (UCI public dataset) into lead time, rework and demand-peak KPIs, with data quality tests.',
          tags: ['SQL', 'Python', 'DuckDB', 'Power BI', 'Data quality'],
          links: [
            { label: 'GitHub', href: LINKS.repoPipeline, kind: 'github' },
            { label: 'Kaggle notebook', href: LINKS.kagglePipeline, kind: 'kaggle' },
          ],
          image: { ...IMG.pipeline, alt: 'Heatmap of demand by weekday and hour' },
          details: [
            { heading: 'What was done', items: ['Faithful raw-log ingestion (Bronze), cleaning and star schema (Silver) and five analytical tables (Gold) exported to Power BI.', 'Ten automated data quality tests: unique key, consistent dates, referential integrity and more.', 'Exploratory notebook version published on Kaggle.'] },
            { heading: 'Why it matters', items: ['Runs on the real 24,918-case dataset with no SQL changes.', "On the real data one test fails: the computed deadline only matches the original field 81.4% of the time, because the company's deadline policy is unknown. This is documented, not hidden."] },
          ],
        },
        {
          id: 'sgq',
          category: 'Web system · Quality management',
          title: 'SGQ Rotalume: quality management system',
          question: 'How do you get quality out of spreadsheets and enforce PDCA from nonconformity to proven effectiveness?',
          description: 'Web system aligned with ISO 9001:2015 with seven modules: nonconformities, processes with SIPOC, risks and opportunities, internal audits, documents, KPIs and management review. It has access roles, a change history and PDF reports.',
          tags: ['React', 'TypeScript', 'ISO 9001', 'PDCA', 'Ishikawa', '5W2H'],
          links: [
            { label: 'Open system', href: LINKS.sgq, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoSgq, kind: 'github' },
          ],
          image: { ...IMG.sgq, alt: 'SGQ Rotalume dashboard with pending items, KPIs and nonconformities' },
          badge: 'Fictional data',
          details: [
            { heading: 'What was built', items: ['Nonconformities in 5 PDCA stages, with 5 Whys, a 6M Ishikawa diagram and a 5W2H action plan. The system blocks moving on without a root cause and closing without evidence of effectiveness.', 'A 5×5 risk matrix, an internal audit checklist by ISO clause and a management review assembled automatically from the other modules.', 'Nonconformity report, audit report and management review minutes as PDFs, ready to sign.'] },
            { heading: 'Built like a product', items: ['Four roles (quality manager, process owner, auditor and reader), with a history of who changed what, when, and the previous value.', 'My pending items, deadline notifications and a global search across every module.', 'A data layer ready to swap the browser for a database, with automated tests running on GitHub.'] },
          ],
        },
        {
          id: 'servicedesk',
          category: 'Dashboard · Service quality',
          title: 'Service Desk: deadlines, queue and satisfaction',
          question: 'Are tickets resolved on time? What is about to breach, and what do users complain about?',
          description: 'Service desk dashboard with a live operations view (queue, agents on break and service level minute by minute), response and resolution SLA, a queue showing how much of each deadline is used up, per-analyst performance and satisfaction-survey comments grouped into themes with a suggested action.',
          tags: ['ITIL 4', 'SLA', 'Erlang C', 'CSAT', 'React', 'TypeScript'],
          links: [
            { label: 'Open dashboard', href: LINKS.painelServiceDesk, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoServiceDesk, kind: 'github' },
          ],
          image: { ...IMG.sd, alt: 'Service Desk dashboard overview with SLA, satisfaction and channels' },
          badge: 'Fictional data',
          details: [
            { heading: 'What was built', items: ['Live operations: a simulated workday with the queue by channel and site, each agent\'s state (handling, break, lunch) with overrun alerts, and Erlang C staffing compared with the schedule.', 'Response and resolution SLA by priority, median resolution time, first contact resolution (FCR), reopen rate and CSAT, following ITIL 4 practice.', 'A queue showing how much of each deadline is used up and a heat map of arrivals by weekday and hour, to act before breaches and plan staffing.', 'Survey comments grouped into themes, each with a suggested improvement, and an assistant that answers common questions with the dashboard\'s own numbers.'] },
            { heading: 'Simulated scenarios', items: ['An e-mail migration that doubles tickets and drops satisfaction.', 'A self-service portal that cuts password tickets, and a VPN outage with 64 tickets in one morning.'] },
          ],
        },
        {
          id: 'qualidade',
          category: 'Dashboard · Industrial quality',
          title: 'Quality and processes',
          question: 'Is the plant efficient? Is the process stable? Which defects should we tackle first?',
          description: 'Cascading OEE, X̄-R control charts with Western Electric rules, defect Pareto and a PDCA board of corrective actions.',
          tags: ['SPC', 'OEE', 'Pareto', 'PDCA', 'ISO 9001', 'React'],
          links: [
            { label: 'Open dashboard', href: LINKS.painelQualidade, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoQualidade, kind: 'github' },
          ],
          image: { ...IMG.q, alt: 'Control chart of the quality dashboard' },
          badge: 'Fictional data',
          details: [
            { heading: 'What was done', items: ['OEE per line, broken down into availability, performance and quality.', 'X̄-R chart with computed limits and Western Electric rules to separate common from special-cause variation.', 'Cpk flagged as unreliable when the process is out of control, pointing to Ppk instead.', 'Root cause by the 6Ms of Ishikawa and corrective actions in the PDCA cycle (ISO 9001:2015, clause 10.2).'] },
            { heading: 'Simulated scenarios', items: ['Tool wear, a new untrained shift and humidity affecting painting.'] },
          ],
        },
        {
          id: 'logistica',
          category: 'Dashboard · Logistics process quality',
          title: 'Logistics: service level and delivery failures',
          question: 'Do deliveries arrive on time and in full? Where and why does the process fail?',
          description: 'Service level (OTIF), lead time, freight cost and productivity dashboard for 3 distribution centers and 5 carriers, with a sentence on top that says where the problem is.',
          tags: ['OTIF', 'Process KPIs', 'Failure analysis', 'React', 'TypeScript'],
          links: [
            { label: 'Open dashboard', href: LINKS.painelLogistica, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoLogistica, kind: 'github' },
          ],
          image: { ...IMG.log, alt: 'Logistics dashboard overview with OTIF, lead time, freight and damage' },
          badge: 'Fictional data',
          details: [
            { heading: 'What was built', items: ['OTIF (on time, in full) as the main KPI instead of average delay alone: it penalizes both late and incomplete deliveries.', 'Freight as a share of shipped value and cost per kg, by region and carrier, next to each DC\'s productivity (lines picked per hour), so costs are not cut by hiding a productivity drop.', 'Failure reasons, damage and inventory, with period, DC and region filters.'] },
            { heading: 'Simulated scenarios', items: ['A cheap carrier that is late most often: the real trade-off between cost and reliability.', 'A warehouse management system (WMS) migration at one DC with a temporary productivity drop, a Black Friday peak and a diesel price increase.'] },
          ],
        },
        {
          id: 'people',
          category: 'Data and information security',
          title: 'People Analytics with security in the database',
          question: 'How do you show HR metrics without anyone seeing more data than they should?',
          description: 'HR dashboard (turnover, absenteeism, engagement and pay equity) where the database decides what each profile receives. The same query returns 523, 345, 158 or 0 records depending on who asks.',
          tags: ['LGPD', 'PostgreSQL', 'RLS', 'Audit trail', 'Next.js', 'TypeScript'],
          links: [
            { label: 'Open dashboard', href: LINKS.painelPeople, kind: 'demo' },
            { label: 'GitHub', href: LINKS.repoPeople, kind: 'github' },
          ],
          image: { ...IMG.pa, alt: 'People Analytics dashboard overview' },
          badge: 'Fictional data',
          details: [
            { heading: 'What was built', items: ['Row Level Security in PostgreSQL: the HR director sees the company, the HRBP their directorate, the manager their team and the analyst only groups.', 'Salary and national ID released by profile, with the ID masked; averages of groups under 5 people are hidden so no one can be identified.', 'A signed session that the database itself checks, and a log of every access to personal data that the app cannot delete.'] },
            { heading: 'How it is proven', items: ['A page runs 11 live attempts to bypass the rules, such as reading the table directly, swapping the session user and deleting the audit log. All are blocked or filtered by the database.', '21 automated tests against a real PostgreSQL, running on GitHub on every change.'] },
          ],
        },
      ],
    },
    cases: {
      title: 'Cases',
      lead: 'Real work situations where I applied method to improve a result, from the problem to the number.',
      before: 'Before',
      after: 'After',
      result: 'Result',
      items: [
        {
          id: 'pdca-csat',
          category: 'Continuous improvement · Support',
          title: 'PDCA to raise the team CSAT',
          situation: 'The chat team CSAT was around 87%, well below what the team usually delivers, because analysts coming from the phone team struggled with the chat flow. Since the team CSAT is the sum of each analyst\'s CSAT, their results pulled the overall number down. On top of that, few users answered the survey: the script was long and the analysts\' explanations were not always clear.',
          metric: { label: 'Team CSAT', from: 87, to: 98, unit: '%', period: 'from a starting point of about 87%' },
          stages: [
            { letter: 'P', title: 'Plan', text: 'Diagnosis: the low CSAT came from the analysts new to chat, and the survey had few answers because of the long script.' },
            { letter: 'D', title: 'Do', text: 'Worked with the analysts who struggled with the chat flow. I proposed a shorter, clearer survey script.' },
            { letter: 'C', title: 'Check', text: 'Tracking each analyst\'s CSAT and the team CSAT.' },
            { letter: 'A', title: 'Act', text: 'The analysts\' CSAT went up and the team\'s reached 98%. The short script became the standard.' },
          ],
          takeaway: 'Since the team CSAT is the sum of the analysts, improving those who were below and simplifying the survey took the overall number to 98%.',
        },
      ],
    },
    experience: {
      title: 'Experience',
      lead: 'Where I applied processes, continuous improvement and data at work.',
      items: [
        {
          role: 'Senior Planning Analyst',
          company: 'Infra S.A.',
          period: 'Dec 2026 – Present',
          place: 'Campos dos Goytacazes, RJ',
          bullets: [
            'Data governance and quality: standardized, structured and organized databases, promoting consistency, integrity and reliability of information.',
            'Business Intelligence and Analytics: built and updated Power BI dashboards and reports, analyzing fuel distribution and sales data and tracking operational and commercial information.',
            'Indicators and corporate management: consolidated data, produced management reports and maintained controls to track performance and corporate activities.',
            'Process automation and integration: built automated flows with Microsoft Power Automate, SharePoint and DocuSign to streamline routines, reduce manual tasks and improve processes.',
            'Corporate solutions rollout: took part in implementing the Linkana and Reconecta RH systems, supporting the digitization and evolution of internal processes.',
            'Planning and demand management: used Microsoft Planner with Kanban to structure activities, plan the week, track deadlines and control deliveries.',
            'Continuous improvement: identified opportunities to optimize, standardize and digitize processes, focusing on operational efficiency.',
          ],
        },
        {
          role: 'Corporate Support Analyst · Quality Focal Point',
          company: 'Indra Group (Minsait), Petrobras project',
          period: 'Mar 2026 – Dec 2026',
          place: 'Campos dos Goytacazes, Brazil',
          bullets: [
            'Quality focal point of an 18-person team, supporting supervisors in tracking CSAT, backlog and TMI.',
            'Applied PDCA to raise CSAT from 80% to 97% in 3 months.',
            'Mapped support flows to find bottlenecks and standardize activities, with Excel, Power BI and ServiceNow solutions to automate controls.',
            'Technical support to users through ServiceNow: incidents, requests, software installations and on-site guidance.',
          ],
        },
        {
          role: 'Ticket Manager Analyst · Backoffice',
          company: 'Indra Group (Minsait), Petrobras project',
          period: 'Sep 2025 – Mar 2026',
          place: 'Campos dos Goytacazes, Brazil',
          bullets: [
            'Managed incidents and requests in ServiceNow in a 30-person operation.',
            'Tracked CSAT, backlog (TMI) and SLA, with action plans to improve the support flow.',
            'Cut average resolution time by 45% and the backlog by 12 days.',
            'Cut recurring tickets by 30% through root cause analysis and corrective actions.',
          ],
        },
        {
          role: 'Software Engineer (contractor)',
          company: 'Rachel AI',
          period: 'Mar 2024 – Aug 2025',
          place: 'London, UK (remote)',
          bullets: [
            'Built web applications with React, TypeScript, HTML and CSS, with responsive interfaces and reusable components.',
            'Optimized SEO and Core Web Vitals to improve the platform’s visibility and performance.',
            'Monitored usage and performance metrics to support product decisions.',
          ],
        },
        {
          role: 'Software Engineering Intern',
          company: 'Instituto Politécnico de Ensino (IPE)',
          period: 'Mar 2025 – May 2025',
          place: 'Campos dos Goytacazes, Brazil',
          bullets: [
            'Developed and maintained academic and administrative management systems.',
            'Structured and standardized databases, improving reliability and traceability.',
            'Wrote technical reports to analyze performance and improvement opportunities.',
          ],
        },
        {
          role: 'Data Analyst',
          company: 'EREME Distribuidora',
          period: 'Jul 2023 – Nov 2023',
          place: 'Campos dos Goytacazes, Brazil',
          bullets: [
            'Validated and standardized data from APIs, databases and spreadsheets, reducing inconsistencies.',
            'Extracted, transformed and consolidated data from multiple sources with Python and SQL.',
            'Built KPIs and Power BI dashboards to track results and support decisions.',
          ],
        },
      ],
    },
    education: {
      title: 'Education',
      degrees: [
        { course: 'Data Analytics & AI course', school: 'Preditiva Analytics', period: 'Aug 2025 – Jul 2026', status: 'Completed' },
        { course: 'Production Engineering', school: "UNIGRAN · Bachelor's degree", period: 'Feb 2026 – Dec 2029 (expected)', status: 'In progress' },
        { course: 'Systems Analysis and Development', school: 'UNIGRAN EAD · Technology degree', period: 'Feb 2023 – Jul 2025', status: 'Completed' },
      ],
      certTitle: 'Certifications',
      certGroups: [
        {
          title: 'Quality and continuous improvement',
          items: [
            { name: 'Lean Six Sigma Yellow Belt', issuer: 'FM2S', date: 'Mar 2026' },
            { name: 'Lean Six Sigma Green Belt', issuer: 'FM2S', date: 'Dec 2026' },
            { name: 'Lean Methodology', issuer: 'FM2S', date: 'May 2026' },
            { name: 'Lean Specialist', issuer: 'FM2S', date: 'Dec 2026' },
            { name: 'Quality Management', issuer: 'FM2S', date: 'Apr 2026' },
            { name: 'Process Analysis and Improvement', issuer: 'Enap', date: 'Oct 2026' },
          ],
        },
        {
          title: 'Processes and work management',
          items: [
            { name: 'Process Mapping and Automation', issuer: 'Enap', date: 'Oct 2026' },
            { name: 'BPM, BPMN and Process Modeling', issuer: 'Udemy', date: 'Nov 2026' },
            { name: 'Risk Management', issuer: 'Enap', date: 'Oct 2026' },
            { name: 'Kanban & Scrum Method', issuer: 'FM2S', date: 'Nov 2026' },
            { name: 'Scrum Fundamentals Certified (SFC)', issuer: 'SCRUMstudy', date: 'Nov 2026' },
            { name: 'Kanban Essentials Certified (KEC)', issuer: 'SCRUMstudy', date: 'Nov 2026' },
          ],
        },
        {
          title: 'Data and technology',
          items: [
            { name: 'Microsoft Excel for Data Analysis', issuer: 'Preditiva Analytics', date: 'Aug 2026' },
            { name: 'Advanced Excel & Power BI', issuer: 'Preditiva Analytics', date: 'Aug 2026' },
            { name: 'SQL for Data Analysis', issuer: 'Preditiva Analytics', date: 'Aug 2026' },
            { name: 'Artificial Intelligence', issuer: 'Preditiva Analytics', date: 'Aug 2026' },
            { name: 'Power Automate', issuer: 'Udemy', date: 'Dec 2026' },
          ],
        },
      ],
    },
    ui: { more: 'Show more', less: 'Show less' },
    contact: {
      title: "Let's talk",
      text: "I'm open to opportunities in process analysis and improvement, quality and data. If you want to talk about a project or a role, just reach out.",
      email: 'Send an email',
    },
    footer: 'All rights reserved.',
  },
};
