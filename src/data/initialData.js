const today = new Date()

const addDays = (days) => {
  const date = new Date(today)
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

export const initialClientes = [
  {
    id: 'cliente-aurora-filmes',
    nome: 'Marina Duarte',
    empresa: 'Aurora Filmes',
    telefone: '(11) 90000-1201',
    email: 'marina@aurorafilmes.example',
    instagram: '@aurorafilmes',
    segmento: 'Produção cultural',
    observacoes: 'Cliente fictício para demonstração. Foco em campanhas institucionais.',
    dataCadastro: addDays(-18),
  },
  {
    id: 'cliente-nova-onda',
    nome: 'Rafael Campos',
    empresa: 'Nova Onda Studio',
    telefone: '(21) 90000-4432',
    email: 'rafael@novaonda.example',
    instagram: '@novaondastudio',
    segmento: 'Moda e lifestyle',
    observacoes: 'Cliente fictício para demonstração. Demandas recorrentes para redes sociais.',
    dataCadastro: addDays(-10),
  },
]

export const initialDemandas = [
  {
    id: 'demanda-video-institucional-aurora',
    clienteId: 'cliente-aurora-filmes',
    titulo: 'Vídeo institucional Aurora 2026',
    descricao: 'Roteiro, captação e edição de vídeo institucional curto para apresentação da marca.',
    tipoServico: 'Vídeo institucional',
    prazo: addDays(5),
    status: 'Em andamento',
    prioridade: 'Alta',
    observacoes: 'Validar identidade visual antes da finalização do roteiro.',
    dataCriacao: addDays(-8),
    dataAtualizacao: addDays(-1),
  },
  {
    id: 'demanda-reels-nova-onda',
    clienteId: 'cliente-nova-onda',
    titulo: 'Pacote de conteúdos para redes sociais',
    descricao: 'Planejamento e edição de cinco vídeos verticais para campanha de lançamento.',
    tipoServico: 'Conteúdo para redes sociais',
    prazo: addDays(2),
    status: 'Em revisão',
    prioridade: 'Média',
    observacoes: 'Enviar segunda versão com ajuste de trilha e legendas.',
    dataCriacao: addDays(-6),
    dataAtualizacao: addDays(-1),
  },
  {
    id: 'demanda-posicionamento-aurora',
    clienteId: 'cliente-aurora-filmes',
    titulo: 'Estratégia de posicionamento audiovisual',
    descricao: 'Documento estratégico para organizar narrativa, público e formatos audiovisuais.',
    tipoServico: 'Estratégia de posicionamento',
    prazo: addDays(-2),
    status: 'A fazer',
    prioridade: 'Baixa',
    observacoes: 'Demanda fictícia marcada como atrasada para demonstrar o destaque visual.',
    dataCriacao: addDays(-12),
    dataAtualizacao: addDays(-12),
  },
]

export const serviceTypes = [
  'Produção audiovisual',
  'Vídeo institucional',
  'Conteúdo para redes sociais',
  'Estratégia de posicionamento',
  'Edição de vídeo',
  'Acompanhamento estratégico',
  'Comunicação visual',
  'Outro',
]

export const demandStatuses = ['A fazer', 'Em andamento', 'Em revisão', 'Concluído', 'Cancelado']

export const demandPriorities = ['Baixa', 'Média', 'Alta']
