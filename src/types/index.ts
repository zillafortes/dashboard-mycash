/**
 * TypeScript Types - mycash+ Finance System
 * 
 * Define os tipos fundamentais para as cinco entidades principais do sistema
 */

/**
 * Tipo de transação: receita (income) ou despesa (expense)
 */
export type TransactionType = 'income' | 'expense';

/**
 * Status de uma transação
 */
export type TransactionStatus = 'pending' | 'completed' | 'cancelled';

/**
 * Entidade Transaction - Representa uma transação financeira
 */
export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  date: Date;
  accountId: string; // ID da conta bancária ou cartão de crédito
  memberId: string | null; // ID do membro da família responsável, ou null se for geral
  installments?: number; // Número de parcelas (1 para à vista)
  currentInstallment?: number; // Parcela atual (1, 2, 3...)
  status: TransactionStatus;
  isRecurring: boolean; // Se é uma despesa/receita recorrente mensal
  isPaid: boolean; // Se foi paga (para despesas)
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Status de um objetivo
 */
export type GoalStatus = 'active' | 'completed' | 'paused' | 'cancelled';

/**
 * Entidade Goal - Representa um objetivo financeiro
 */
export interface Goal {
  id: string;
  title: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  memberId: string | null; // ID do membro responsável, ou null se for objetivo familiar
  status: GoalStatus;
  category?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Tema visual de um cartão de crédito
 */
export type CreditCardTheme = 'black' | 'lime' | 'white';

/**
 * Entidade CreditCard - Representa um cartão de crédito
 */
export interface CreditCard {
  id: string;
  name: string; // Nome do cartão (ex: "Nubank Mastercard")
  holderId: string; // ID do membro titular do cartão
  closingDay: number; // Dia do fechamento (1-31)
  dueDay: number; // Dia do vencimento (1-31)
  limit: number; // Limite total do cartão
  currentBill: number; // Fatura atual
  theme: CreditCardTheme; // Tema visual (preto, verde-limão ou branco)
  lastDigits?: string; // Últimos 4 dígitos (opcional)
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Tipo de conta bancária
 */
export type BankAccountType = 'checking' | 'savings' | 'investment';

/**
 * Entidade BankAccount - Representa uma conta bancária
 */
export interface BankAccount {
  id: string;
  name: string; // Nome da conta (ex: "Nubank Conta")
  type: BankAccountType;
  holderId: string; // ID do membro titular da conta
  balance: number; // Saldo atual
  bankName?: string; // Nome do banco (opcional)
  accountNumber?: string; // Número da conta (opcional)
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Entidade FamilyMember - Representa um membro da família
 */
export interface FamilyMember {
  id: string;
  name: string;
  role: string; // Função na família (ex: "Pai", "Mãe", "Filho")
  avatarUrl?: string; // URL do avatar (opcional)
  email?: string; // Email (opcional)
  monthlyIncome?: number; // Renda mensal estimada (opcional)
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Tipo união para identificar uma conta (pode ser BankAccount ou CreditCard)
 */
export type Account = BankAccount | CreditCard;

/**
 * Helper type para identificar se é BankAccount
 */
export function isBankAccount(account: Account): account is BankAccount {
  return 'balance' in account;
}

/**
 * Helper type para identificar se é CreditCard
 */
export function isCreditCard(account: Account): account is CreditCard {
  return 'limit' in account;
}
