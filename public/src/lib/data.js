// =============================================
// AUTH & DATA — Meu Acerto AI Admin
// =============================================

// ---- USERS (hardcoded credentials) ----------
export const USERS = [
  {
    id: 1,
    name: 'Miguel Nani',
    email: 'miguelnani18@gmail.com',
    password: 'meuacertoai@2026',
    role: 'admin',
    avatar: 'MN',
  },
  {
    id: 2,
    name: 'Dants Lourenço',
    email: 'dantslourenco@gmail.com',
    password: 'meuacertoai@2026',
    role: 'admin',
    avatar: 'DL',
  },
]

// ---- CATEGORIES --------------------------------
export const CATEGORIES = {
  trabalhista: { label: 'Trabalhista', color: '#3B82F6', bg: 'rgba(59,130,246,0.12)' },
  bancario: { label: 'Bancário / Financeiro', color: '#F97316', bg: 'rgba(249,115,22,0.12)' },
  consumidor: { label: 'Consumidor', color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  viagens: { label: 'Viagens / Aéreas', color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
  contratos: { label: 'Contratos', color: '#EC4899', bg: 'rgba(236,72,153,0.12)' },
  outros: { label: 'Outros', color: '#CBD5E1', bg: 'rgba(203,213,225,0.12)' },
}

// ---- MOCK CASES --------------------------------
export const MOCK_CASES = [
  {
    id: 'C001',
    name: 'Ana Paula Ferreira',
    email: 'ana.ferreira@email.com',
    phone: '(11) 98765-4321',
    category: 'trabalhista',
    createdAt: '2025-05-10T09:30:00',
    status: 'novo',
    leadScore: 'quente',
    summary: 'Funcionária demitida sem justa causa após 7 anos de empresa. Relata que não recebeu todas as verbas rescisórias, incluindo FGTS, aviso prévio indenizado e férias proporcionais. Possui contrato de trabalho, holerites e carta de demissão.',
    documents: ['contrato.pdf', 'holerites.pdf', 'carta_demissao.pdf'],
    aiAnalysis: 'Caso com alto potencial. Há 7 anos de vínculo, rescisão sem justa causa e indícios de verbas não quitadas. Documentação presente e organizada. Score de complexidade: Alto.',
    value: 'R$ 45.000',
  },
  {
    id: 'C002',
    name: 'Roberto Alves Santos',
    email: 'roberto.santos@email.com',
    phone: '(21) 97654-3210',
    category: 'bancario',
    createdAt: '2025-05-11T14:15:00',
    status: 'em_analise',
    leadScore: 'quente',
    summary: 'Cliente relata cobrança de tarifas indevidas no cartão de crédito por 18 meses. Valor total aproximado de R$ 3.200. Possui extrato bancário completo e tentativas de contestação negadas pelo banco.',
    documents: ['extratos_bancarios.pdf', 'protocolo_contestacao.pdf'],
    aiAnalysis: 'Caso forte. Cobranças indevidas com histórico de 18 meses documentado, protocolo de contestação registrado. Probabilidade alta de ressarcimento. Score: Alto.',
    value: 'R$ 3.200',
  },
  {
    id: 'C003',
    name: 'Carla Mendes Oliveira',
    email: 'carla.mendes@email.com',
    phone: '(31) 96543-2109',
    category: 'consumidor',
    createdAt: '2025-05-12T10:00:00',
    status: 'novo',
    leadScore: 'frio',
    summary: 'Compra de produto eletrônico com defeito de fábrica. Produto com 3 meses de uso, loja nega troca. Valor do produto R$ 800. Nota fiscal disponível.',
    documents: ['nota_fiscal.pdf', 'foto_defeito.jpg'],
    aiAnalysis: 'Caso simples. Direito ao reparo/substituição pelo CDC em 30 dias para produto durável. Valor relativamente baixo. Resolução provavelmente via Procon ou plataforma consumidor.gov.br. Score: Baixo.',
    value: 'R$ 800',
  },
  {
    id: 'C004',
    name: 'Fernando Costa Lima',
    email: 'fernando.lima@email.com',
    phone: '(41) 95432-1098',
    category: 'viagens',
    createdAt: '2025-05-13T16:45:00',
    status: 'resolvido',
    leadScore: 'quente',
    summary: 'Cancelamento de voo sem comunicação prévia. Família de 4 pessoas. Custos extras com hospedagem emergencial (R$ 1.800) e remarcação (R$ 2.400). Companhia se recusa a reembolsar.',
    documents: ['passagens.pdf', 'comprovante_hotel.pdf', 'recibo_remarcacao.pdf'],
    aiAnalysis: 'Caso bem documentado. Cancelamento unilateral com danos materiais comprovados. ANAC regulamenta direitos claros de reembolso integral. Danos morais também cabíveis. Score: Alto.',
    value: 'R$ 4.200',
  },
  {
    id: 'C005',
    name: 'Juliana Ramos Pereira',
    email: 'juliana.ramos@email.com',
    phone: '(51) 94321-0987',
    category: 'contratos',
    createdAt: '2025-05-14T09:00:00',
    status: 'novo',
    leadScore: 'quente',
    summary: 'Prestadora de serviços com contrato não honrado por cliente PJ. Serviços entregues mas pagamento de R$ 28.000 não realizado. Contrato assinado, notas fiscais emitidas e e-mails de confirmação.',
    documents: ['contrato_servicos.pdf', 'notas_fiscais.pdf', 'emails_confirmacao.pdf'],
    aiAnalysis: 'Caso robusto. Contrato formal assinado, serviços entregues e comprovados, inadimplência caracterizada. Alta probabilidade de êxito em cobrança judicial ou extrajudicial. Score: Muito Alto.',
    value: 'R$ 28.000',
  },
  {
    id: 'C006',
    name: 'Marcos Vieira Souza',
    email: 'marcos.vieira@email.com',
    phone: '(61) 93210-9876',
    category: 'trabalhista',
    createdAt: '2025-05-15T11:30:00',
    status: 'em_analise',
    leadScore: 'frio',
    summary: 'Relato de assédio moral por parte de gestor imediato. Situação recente, sem documentação formal. Usuário está ainda empregado e teme retaliação.',
    documents: [],
    aiAnalysis: 'Caso delicado. Ausência de documentação formal é um limitador importante. Recomenda-se iniciar coleta de evidências antes de qualquer ação. Complexidade alta mas probabilidade de êxito dependente de documentação. Score: Médio.',
    value: 'Indeterminado',
  },
  {
    id: 'C007',
    name: 'Patrícia Gomes Dias',
    email: 'patricia.gomes@email.com',
    phone: '(71) 92109-8765',
    category: 'bancario',
    createdAt: '2025-05-16T14:00:00',
    status: 'novo',
    leadScore: 'quente',
    summary: 'Empréstimo consignado contratado com taxa de juros divergente do acordado. Diferença de 3,2% a.m. Possui contrato original e extratos mostrando desconto. 36 parcelas restantes.',
    documents: ['contrato_emprestimo.pdf', 'contracheque.pdf'],
    aiAnalysis: 'Caso sólido de abusividade contratual. Divergência entre taxa contratada e cobrada é prática ilegal. Possibilidade de revisão contratual e restituição de valores pagos a maior. Score: Alto.',
    value: 'R$ 12.500',
  },
  {
    id: 'C008',
    name: 'Lucas Teixeira Nunes',
    email: 'lucas.teixeira@email.com',
    phone: '(81) 91098-7654',
    category: 'outros',
    createdAt: '2025-05-17T08:45:00',
    status: 'novo',
    leadScore: 'frio',
    summary: 'Disputa com vizinho por limite de terreno. Sem documentação clara, matrícula do imóvel desatualizada.',
    documents: ['matricula_antiga.pdf'],
    aiAnalysis: 'Caso fora das especialidades principais. Demanda avaliação jurídica presencial de direito imobiliário. Recomenda-se direcionamento para especialista. Score: Baixo para nossa operação.',
    value: 'Indeterminado',
  },
]

// ---- ANALYTICS MOCK ----------------------------
export const ANALYTICS = {
  totalCases: 847,
  newThisMonth: 124,
  hotLeads: 61,
  coldLeads: 39,
  conversionRate: 23.4,
  avgResponseTime: '18min',
  byCategory: [
    { name: 'Trabalhista', value: 287, color: '#3B82F6' },
    { name: 'Bancário', value: 203, color: '#F97316' },
    { name: 'Consumidor', value: 158, color: '#10B981' },
    { name: 'Viagens', value: 94, color: '#8B5CF6' },
    { name: 'Contratos', value: 72, color: '#EC4899' },
    { name: 'Outros', value: 33, color: '#CBD5E1' },
  ],
  monthlyTrend: [
    { month: 'Dez', cases: 48, leads: 19 },
    { month: 'Jan', cases: 62, leads: 26 },
    { month: 'Fev', cases: 71, leads: 31 },
    { month: 'Mar', cases: 89, leads: 38 },
    { month: 'Abr', cases: 107, leads: 47 },
    { month: 'Mai', cases: 124, leads: 61 },
  ],
  leadByCategory: [
    { category: 'Trabalhista', quente: 68, frio: 32 },
    { category: 'Bancário', quente: 74, frio: 26 },
    { category: 'Consumidor', quente: 41, frio: 59 },
    { category: 'Viagens', quente: 63, frio: 37 },
    { category: 'Contratos', quente: 71, frio: 29 },
  ],
}

// ---- STORAGE HELPERS ---------------------------
export function getStoredUsers() {
  try {
    const stored = localStorage.getItem('maa_admin_users')
    if (stored) return JSON.parse(stored)
  } catch (_) {}
  return USERS
}

export function saveUsers(users) {
  localStorage.setItem('maa_admin_users', JSON.stringify(users))
}

export function getStoredCases() {
  try {
    const stored = localStorage.getItem('maa_cases')
    if (stored) return JSON.parse(stored)
  } catch (_) {}
  return MOCK_CASES
}

export function saveCases(cases) {
  localStorage.setItem('maa_cases', JSON.stringify(cases))
}

export function login(email, password) {
  const users = getStoredUsers()
  return users.find(u => u.email === email && u.password === password) || null
}

export function getSession() {
  try {
    const s = sessionStorage.getItem('maa_session')
    return s ? JSON.parse(s) : null
  } catch (_) { return null }
}

export function setSession(user) {
  const u = { ...user }
  delete u.password
  sessionStorage.setItem('maa_session', JSON.stringify(u))
}

export function clearSession() {
  sessionStorage.removeItem('maa_session')
}
