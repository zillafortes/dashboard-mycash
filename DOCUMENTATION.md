# mycash+ — Documentação

## Progresso

- [x] PROMPT 0: Análise e Planejamento Inicial
- [ ] PROMPT 1: Estrutura Base e Configuração
- [ ] PROMPT 2: Sistema de Layout e Navegação Desktop
- [ ] PROMPT 3: Sistema de Layout e Navegação Mobile
- [ ] PROMPT 4: Context Global e Gerenciamento de Estado
- [ ] PROMPT 5: Cards de Resumo Financeiro
- [ ] PROMPT 6: Header do Dashboard com Controles
- [ ] PROMPT 7: Carrossel de Gastos por Categoria
- [ ] PROMPT 8: Gráfico de Fluxo Financeiro
- [ ] PROMPT 9: Widget de Cartões de Crédito
- [ ] PROMPT 10: Widget de Próximas Despesas
- [ ] PROMPT 11: Tabela de Transações Detalhada
- [ ] PROMPT 12: Modal de Nova Transação
- [ ] PROMPT 13: Modal de Adicionar Membro
- [ ] PROMPT 14: Modal de Adicionar Cartão
- [ ] PROMPT 15: Modal de Detalhes do Cartão
- [ ] PROMPT 16: Modal de Filtros Mobile
- [ ] PROMPT 17: View Completa de Cartões
- [ ] PROMPT 18: View Completa de Transações
- [ ] PROMPT 19: View de Perfil - Aba Informações
- [ ] PROMPT 20: View de Perfil - Aba Configurações
- [ ] PROMPT 21: Animações e Transições Globais
- [ ] PROMPT 22: Formatação e Utilitários
- [ ] PROMPT 23: Responsividade e Ajustes Finais
- [ ] PROMPT 24: Testes e Validação Final
- [ ] PROMPT FINAL: Revisão e Entrega

---

## PROMPT 0: Análise e Planejamento Inicial

**Status:** ✅ | **Data:** 20/01/2025 | **Build:** N/A (análise)

### Resumo Executivo

Análise completa do design do mycash+ Dashboard, mapeamento de componentes visuais, variáveis do design system (inferidas), estrutura de navegação e proposta de arquitetura.

### Componentes Identificados

**Layout:**
- Sidebar Desktop (estados: expandido/colapsado)
- Header Top Bar (busca, filtro período, avatares, ações)
- Mobile Header (drawer/overlay, não renderiza com sidebar)

**Dashboard Organismos:**
- SummaryCardsSection (4 cards: Aluguel, Alimentação, Mercado, Academia)
- FinancialOverviewSection (3 cards: Saldo total, Receitas, Despesas)
- CardsAccountsSection (lista de contas: Nubank, Inter, Picpay)
- UpcomingExpensesSection (lista de despesas pendentes)
- FinancialFlowChart (gráfico de área anual)
- DetailedStatementTable (tabela com busca e paginação)

**Componentes Base (UI):**
- Button, Input, Avatar, Icon, Card, ProgressCircle, Text

### Tokens Identificados (Inferidos)

**Cores Semânticas (previstas):**
- `--color-primary` (verde - botão ativo, checkmarks)
- `--color-secondary` (vermelho/laranja - despesas)
- `--color-text-primary`, `--color-text-secondary`, `--color-text-accent`
- `--color-bg-primary`, `--color-bg-secondary`, `--color-bg-sidebar`
- `--color-border`

**Cores Primitivas (necessárias):**
- Famílias: Gray (50-900), Green (50-900), Red/Orange (50-900), Blue (50-900)
- Marcas: Purple (Nubank), Orange (Inter), Green (Picpay)

**Espaçamento:**
- Semânticas: `--spacing-container`, `--spacing-section`, `--spacing-card`
- Primitivas: xs (4px), sm (8px), md (16px), lg (24px), xl (32px), 2xl (48px), 3xl (64px)

**Tipografia:**
- Font family, sizes (heading-1/2/3, body, small, caption), weights (normal, semibold, bold)
- Line heights (tight, normal, relaxed)

**Shape:**
- Border radius: sm (4px), md (8px), lg (12px), full (9999px)

**Nota:** Tokens ainda precisam ser validados no Figma MCP para confirmação de nomes e valores exatos.

### Arquitetura Proposta

**Estrutura de Pastas:**
```
src/
├── components/
│   ├── layout/ (Sidebar, Header, MobileHeader)
│   ├── dashboard/ (organismos do dashboard)
│   └── ui/ (componentes atômicos)
├── pages/ (Dashboard, Cards, Transactions, Profile)
├── hooks/ (useSidebar, useResponsive, etc)
├── styles/ (tokens.css, globals.css, tailwind.config.ts)
└── types/
```

**Hierarquia:**
- Layout → Páginas → Organismos → Moléculas → Átomos

**Estratégia:**
- Reutilização máxima (Card base)
- Composição sobre herança
- TypeScript strict
- Hooks para lógica complexa
- Design system first (sempre tokens)

### Navegação

**Desktop (≥1280px):**
- Sidebar fixa esquerda (expandida ~240-280px / colapsada ~64-80px)
- Empurra conteúdo (não sobrepõe)
- Toggle via header

**Mobile/Tablet (<1280px):**
- Sidebar não renderiza
- Header mobile com drawer/overlay

### Arquivos Criados

- `ANALISE-PROMPT-0.md` (análise detalhada completa)
- `DOCUMENTATION.md` (este arquivo)

### Conversões

Nenhuma conversão realizada ainda. Conversões serão documentadas durante implementação seguindo hierarquia: semântica → primitiva → conversão.

### Próximos Passos

**PROMPT 1**: Estrutura Base
- Setup Vite + React + TypeScript
- Configurar Tailwind com breakpoints
- Criar estrutura de pastas
- Setup tokens.css
- Configuração inicial do projeto

---

## Sequência Completa de Prompts

### 🏗️ Configuração Base

#### PROMPT 1: Estrutura Base e Configuração
**Categoria:** Configuração | **Status:** `[ ]` Pendente  
**Descrição:** Configurar estrutura de pastas React, Tailwind CSS com variáveis do Figma, tipos TypeScript fundamentais (Transaction, Goal, CreditCard, BankAccount, FamilyMember) e React Router com 5 rotas principais.  
**Dependências:** Nenhuma (após PROMPT 0)

---

### 🧭 Layout e Navegação

#### PROMPT 2: Sistema de Layout e Navegação Desktop
**Categoria:** Layout | **Status:** `[ ]` Pendente  
**Descrição:** Implementar Sidebar com estados expandido/colapsado, botão de toggle na borda direita, tooltips quando colapsada, item ativo destacado (fundo preto, texto branco, ícone verde-limão), transições suaves.  
**Dependências:** PROMPT 1

#### PROMPT 3: Sistema de Layout e Navegação Mobile
**Categoria:** Layout | **Status:** `[ ]` Pendente  
**Descrição:** Criar HeaderMobile fixo no topo (<1024px), MenuDropdown com animação slide-in de cima, lógica de fechamento (item clicado/X/overlay), breakpoint 1024px - sidebar não aparece, header mobile não aparece acima.  
**Dependências:** PROMPT 1, PROMPT 2

---

### 💾 Gerenciamento de Estado

#### PROMPT 4: Context Global e Gerenciamento de Estado
**Categoria:** Estado | **Status:** `[ ]` Pendente  
**Descrição:** Criar FinanceProvider com 5 arrays (transactions, goals, creditCards, bankAccounts, familyMembers), funções CRUD para cada entidade, filtros globais (selectedMember, dateRange, transactionType, searchText), funções de cálculo derivadas (getFilteredTransactions, calculateTotalBalance, etc), hook useFinance. **IMPORTANTE:** NÃO usar localStorage - apenas React state.  
**Dependências:** PROMPT 1

---

### 📊 Dashboard Components

#### PROMPT 5: Cards de Resumo Financeiro
**Categoria:** Dashboard | **Status:** `[ ]` Pendente  
**Descrição:** BalanceCard (fundo preto, círculo verde desfocado, badge crescimento percentual), IncomeCard (fundo branco, ícone seta baixo-esquerda), ExpenseCard (fundo branco, ícone seta cima-direita), animação de contagem nos valores (800ms).  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 6: Header do Dashboard com Controles
**Categoria:** Dashboard | **Status:** `[ ]` Pendente  
**Descrição:** Campo de busca em tempo real, botão de filtros (popover desktop/modal mobile), FilterPopover (glassmorphism, opções rádio tipo transação), seletor de período (calendário interativo, atalhos rápidos), widget membros da família (avatares sobrepostos, clique aplica filtro), botão "Nova Transação".  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 7: Carrossel de Gastos por Categoria
**Categoria:** Dashboard | **Status:** `[ ]` Pendente  
**Descrição:** CategoryDonutCard (gráfico donut 64px, percentual central, nome categoria, valor formatado), carrossel scrollável horizontal (mouse wheel, drag, setas), gradiente de máscara nas bordas, hover nos cards.  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 8: Gráfico de Fluxo Financeiro
**Categoria:** Dashboard | **Status:** `[ ]` Pendente  
**Descrição:** FinancialFlowChart usando Recharts, área chart com duas séries (receitas verde-limão gradiente, despesas preto gradiente), tooltip interativo com linha vertical, eixos formatados (meses abreviados, valores compactos R$ 2k), grid tracejado sutil.  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 9: Widget de Cartões de Crédito
**Categoria:** Dashboard | **Status:** `[ ]` Pendente  
**Descrição:** CreditCardsWidget com fundo cinza claro, lista vertical de cartões, cada card mostra ícone colorido (tema preto/verde/branco), nome, fatura atual, limite disponível, badge percentual de uso, hover com elevação, clique abre modal detalhes.  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 10: Widget de Próximas Despesas
**Categoria:** Dashboard | **Status:** `[ ]` Pendente  
**Descrição:** Lista de despesas pendentes ordenadas por vencimento, cada item mostra descrição, data "Vence dia DD/MM", origem (conta/cartão), valor, botão check circular. Ao marcar como paga: anima, remove da lista, cria recorrência se aplicável. Estado vazio quando sem pendências.  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 11: Tabela de Transações Detalhada
**Categoria:** Dashboard | **Status:** `[ ]` Pendente  
**Descrição:** TransactionsTable com 7 colunas (Avatar, Data, Descrição com ícone tipo, Categoria, Conta/Cartão, Parcelas, Valor), busca local + select tipo, filtros combinados (globais + locais), zebra striping, hover nas linhas, paginação (5 por vez), ordenação por data descrescente.  
**Dependências:** PROMPT 1, PROMPT 4, PROMPT 6

---

### 🗂️ Modais

#### PROMPT 12: Modal de Nova Transação
**Categoria:** Modal | **Status:** `[ ]` Pendente  
**Descrição:** Modal fullscreen dividido em header/conteúdo/footer, toggle tipo (Receita/Despesa), campos (valor R$, descrição, categoria com "+ Nova Categoria", membro, conta/cartão agrupado), parcelamento condicional (só cartão + despesa), checkbox despesa recorrente (azul destacado), validações completas, toast sucesso.  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 13: Modal de Adicionar Membro
**Categoria:** Modal | **Status:** `[ ]` Pendente  
**Descrição:** Formulário com nome completo, função/papel (combobox com sugestões), avatar (URL ou upload), renda mensal opcional, validações, toast sucesso, novo membro aparece imediatamente nos avatares do header.  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 14: Modal de Adicionar Cartão
**Categoria:** Modal | **Status:** `[ ]` Pendente  
**Descrição:** Toggle tipo (Conta Bancária/Cartão de Crédito), campos comuns (nome, titular), campos condicionais conta (saldo inicial), campos condicionais cartão (fechamento, vencimento, limite, últimos 4 dígitos, tema visual - 3 cards clicáveis Black/Lime/White), validações, toast sucesso.  
**Dependências:** PROMPT 1, PROMPT 4

#### PROMPT 15: Modal de Detalhes do Cartão
**Categoria:** Modal | **Status:** `[ ]` Pendente  
**Descrição:** Modal maior mostrando informações completas (limite, fatura, disponível, percentual, datas, últimos dígitos), representação visual de uso (donut ou barra), tabela de despesas vinculadas (filtrado do contexto), paginação se >10, botões ação (Ver Extrato, Adicionar Despesa, Editar, Fechar).  
**Dependências:** PROMPT 1, PROMPT 4, PROMPT 9

#### PROMPT 16: Modal de Filtros Mobile
**Categoria:** Modal | **Status:** `[ ]` Pendente  
**Descrição:** Modal slide-in de baixo (mobile), header fixo, conteúdo scrollável, footer fixo com botão "Aplicar Filtros". Seções: tipo transação (3 botões), membro família (botões com avatar), período (calendário um mês). Estado temporário até aplicar, descarta ao fechar sem aplicar.  
**Dependências:** PROMPT 1, PROMPT 3, PROMPT 4

---

### 📱 Views Completas

#### PROMPT 17: View Completa de Cartões
**Categoria:** View | **Status:** `[ ]` Pendente  
**Descrição:** CardsView com header "Cartões de Crédito" + botão "Novo Cartão", grid responsivo (1 col mobile, 2 tablet, 3 desktop), cada card mostra informações detalhadas (limite, fatura, disponível, percentual, datas, dígitos, tema visual), barra progresso/gráfico, botões ação. Estado vazio se sem cartões. Ordenação por fatura ou alfabética.  
**Dependências:** PROMPT 1, PROMPT 4, PROMPT 9

#### PROMPT 18: View Completa de Transações
**Categoria:** View | **Status:** `[ ]` Pendente  
**Descrição:** TransactionsView com header + botão "Nova Transação", barra filtros avançados (busca, tipo, categoria, conta/cartão, membro, período, status), linha resumo estatísticas (totais receitas/despesas/diferença/quantidade), tabela expandida (10 por página, ordenação clicável headers), botão exportar CSV/PDF, estado vazio.  
**Dependências:** PROMPT 1, PROMPT 4, PROMPT 11

#### PROMPT 19: View de Perfil - Aba Informações
**Categoria:** View | **Status:** `[ ]` Pendente  
**Descrição:** ProfileView com sistema de abas ("Informações" / "Configurações"), aba Informações mostra perfil usuário (avatar 120px, nome, função, email, renda), seção membros família (lista com avatar, nome, função, renda), hover e clicável, botão vermelho "Sair" logout.  
**Dependências:** PROMPT 1, PROMPT 4

---

### ⚙️ Funcionalidades Adicionais

#### PROMPT 20: View de Perfil - Aba Configurações
**Categoria:** View | **Status:** `[ ]` Pendente  
**Descrição:** Aba Configurações com seções: Preferências exibição (toggle modo escuro desabilitado, select moeda/data), Notificações (4 toggles com labels), Gerenciar Categorias (listas receita/despesa com botões adicionar, ícones editar/deletar), Dados e Privacidade (botões exportar/limpar com confirmação), Sobre (versão, links).  
**Dependências:** PROMPT 1, PROMPT 4, PROMPT 19

#### PROMPT 21: Animações e Transições Globais
**Categoria:** UX | **Status:** `[ ]` Pendente  
**Descrição:** Transições navegação (fade-out/in), animações entrada cards (fade-in + slide-up com stagger), animações hover consistentes (botões, cards, avatares), animações loading valores (contagem 800ms), barras progresso (preenchimento 1000ms), modais (fade + scale), toasts (slide-in direita), skeleton loaders, micro-interações, respeitar prefers-reduced-motion.  
**Dependências:** Todos anteriores

#### PROMPT 22: Formatação e Utilitários
**Categoria:** Utilitários | **Status:** `[ ]` Pendente  
**Descrição:** Funções formatação moeda (formatCurrency R$ 1.234,56, formatCompactCurrency R$ 2,5k, parseCurrencyInput), formatação datas (formatDate DD/MM/AAAA, formatDateLong extenso, formatDateRange intervalo, formatRelativeDate relativo), manipulação arrays (groupByCategory, filterByDateRange, sortByDate), cálculos financeiros (calculatePercentage, calculateDifference, calculateInstallmentValue), validações (isValidEmail, isValidCPF, isValidDate, isPositiveNumber), geração IDs (generateUniqueId), organizar em arquivos separados por categoria, JSDoc comments.  
**Dependências:** PROMPT 1, PROMPT 4

---

### 🎨 Finalização

#### PROMPT 23: Responsividade e Ajustes Finais
**Categoria:** Responsividade | **Status:** `[ ]` Pendente  
**Descrição:** Revisão completa responsividade mobile-first, breakpoints oficiais (mobile <768px, tablet ≥768px <1280px, desktop ≥1280px <1920px, wide ≥1920px), layout fluido (width 100%, max-width para limites), sidebar só desktop (≥1280px), header mobile só <1280px, grids responsivos (1/2/3/4 colunas), espaçamentos (px-4/6/8), tipografia responsiva, tabela mobile vira cards, gráficos adaptam, modais fluídos, touch targets 44x44px, acessibilidade básica, validação 375/768/1280/1920px.  
**Dependências:** Todos anteriores

#### PROMPT 24: Testes e Validação Final
**Categoria:** Testes | **Status:** `[ ]` Pendente  
**Descrição:** Fluxo teste completo jornada usuário, validação cálculos financeiros, validação filtros combinados, validação formatações (moeda R$ 1.234,56, data DD/MM/AAAA, percentual 35,5%), validação responsividade (redimensionamento gradual), validação modais (todos modais, overlays, fechamentos), validação acessibilidade (teclado, leitor tela), validação performance (DevTools, memory leaks), correção bugs encontrados, tratamento erros, mensagens feedback, README.md completo.  
**Dependências:** Todos anteriores

#### PROMPT FINAL: Revisão e Entrega
**Categoria:** Finalização | **Status:** `[ ]` Pendente  
**Descrição:** Checklist completo qualidade (5 seções, navegação, context, cálculos, filtros, modais, design system, responsividade, animações, formatações, acessibilidade), revisão organização código (pastas, nomes, responsabilidades, tipos, imports), revisão comentários documentação (JSDoc, explicativos, remover obsoletos, README), otimização performance (re-renders, imagens, bundle size, imports), preparação Supabase (TODO comments, estrutura dados), documentação componentes principais (lista, props, hooks), relatório final (totais, funcionalidades, próximos passos).  
**Dependências:** Todos anteriores

---

## Comandos Úteis

- `npm run dev` - Iniciar servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run preview` - Preview do build

---

## Notas Importantes

- **Hierarquia de Variáveis OBRIGATÓRIA**: semântica → primitiva → conversão
- **Build obrigatório** antes de cada commit
- **Nunca usar valores hardcoded** quando existir variável equivalente
- **Layout 100% fluido** - containers principais sempre `width: 100%`
- **Mobile-first** - design base sempre mobile, breakpoints apenas evoluem
