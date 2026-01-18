/**
 * Constants - mycash+ Finance System
 * 
 * Constantes reutilizáveis em toda a aplicação
 */

/**
 * Rotas principais do sistema
 */
export const ROUTES = {
  DASHBOARD: '/',
  CARDS: '/cards',
  TRANSACTIONS: '/transactions',
  GOALS: '/goals',
  PROFILE: '/profile',
} as const;

/**
 * Itens de navegação
 */
export const NAV_ITEMS = [
  { path: ROUTES.DASHBOARD, label: 'Home', icon: 'home' },
  { path: ROUTES.CARDS, label: 'Cartões', icon: 'credit-card' },
  { path: ROUTES.TRANSACTIONS, label: 'Transações', icon: 'transaction' },
  { path: ROUTES.GOALS, label: 'Objetivos', icon: 'target' },
  { path: ROUTES.PROFILE, label: 'Perfil', icon: 'user' },
] as const;

/**
 * Categorias padrão de receitas
 */
export const INCOME_CATEGORIES = [
  'Salário',
  'Freelance',
  'Investimentos',
  'Aluguel',
  'Vendas',
  'Outros',
] as const;

/**
 * Categorias padrão de despesas
 */
export const EXPENSE_CATEGORIES = [
  'Alimentação',
  'Aluguel',
  'Transporte',
  'Saúde',
  'Educação',
  'Lazer',
  'Mercado',
  'Contas',
  'Manutenção',
  'Academia',
  'Assinaturas',
  'Outros',
] as const;

/**
 * Breakpoints do sistema (em pixels)
 */
export const BREAKPOINTS = {
  MOBILE: 0,
  TABLET: 768,
  DESKTOP: 1280,
  WIDE: 1920,
} as const;
