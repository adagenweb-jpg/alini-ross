// ---------------------------------------------------------------
// Dados de contato — edite aqui para atualizar o site inteiro.
// ---------------------------------------------------------------

// Número no formato internacional, só dígitos: 55 + DDD + número
export const WHATSAPP_NUMBER = '555182083939'

export const INSTAGRAM_URL = 'https://www.instagram.com/aliniross/'
export const LINKEDIN_URL = 'https://www.linkedin.com/'

export const DEFAULT_MESSAGE =
  'Olá, Alini! Vim pelo seu site e gostaria de conversar com você.'

export function whatsappLink(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'contato', label: 'Contato' },
]

// Opções do formulário de contato
export const SERVICE_OPTIONS = [
  'Psicanálise Clínica',
  'Processo de Desenvolvimento Pessoal',
  'Análise DISC',
  'Palestras e encontros',
  'Ainda não sei, quero conversar',
]

// Depoimentos — textos do layout aprovado.
// Use apenas depoimentos reais, com autorização de quem escreveu.
export const TESTIMONIALS = [
  {
    text: 'O processo me ajudou a me reconhecer, entender meus padrões e fazer escolhas com mais segurança.',
    author: 'M. S.',
  },
  {
    text: 'Aprendi a me olhar com mais acolhimento e a me responsabilizar pela minha história. Hoje me sinto mais leve e consciente.',
    author: 'C. R.',
  },
  {
    text: 'A análise do meu perfil DISC trouxe muita clareza sobre meu comportamento e melhorou meus relacionamentos.',
    author: 'F. L.',
  },
]
