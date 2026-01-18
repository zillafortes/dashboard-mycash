# PROMPT 0: Análise e Planejamento Inicial
**Data:** 2025-01-20  
**Status:** ✅ CONCLUÍDO

---

## 1. COMPONENTES VISUAIS IDENTIFICADOS

### Layout Estrutural
- **Sidebar (Desktop)**: Painel vertical fixo esquerdo
  - Logo "Mycash+"
  - Navegação: "Home" (ativo), "Cartões"
  - Perfil do usuário (avatar, nome, email) no rodapé
  - Estado: Expandida (com texto) / Colapsada (apenas ícones) - inferido do ícone de seta no header

- **Header (Top Bar)**: Barra superior do conteúdo principal
  - Ícone de seta esquerda (collapse/expand sidebar)
  - Campo de busca "Pesquisar" com ícone
  - Seletor de período "01 Jan - 31 Jan 2026" com ícone calendário
  - Avatares de usuários (3 círculos)
  - Botão "Nova transação" (pill-shaped, dark gray)

- **Main Content Area**: Área scrollável com fundo branco

### Cards e Widgets (Nível Organismo)

**Top Row - Summary Cards (4 cards):**
- `SummaryCard` com:
  - Ícone circular de progresso
  - Categoria (Aluguel, Alimentação, Mercado, Academia)
  - Percentual (25%, 15%, 5%, 3%)
  - Valor (R$ 4.000,00, R$ 2.000,00, R$ 1.500,00, R$ 120,00)
  - Padrão visual: Card branco, bordas arredondadas

**Middle Row - Financial Overview Cards (3 cards):**
- `FinancialOverviewCard` para:
  - **Saldo total**: Ícone cifrão grande, valor em azul bold (R$ 2.000,00)
  - **Receitas**: Ícone seta para baixo, valor dark bold (R$ 12.000,00)
  - **Despesas**: Ícone seta para cima, valor dark bold (R$ 10.000,00)

**Right Column - Cards & Contas:**
- `CardsAccountsSection`:
  - Título com ícone "+" e setas navegação (esquerda/direita)
  - Lista de 3 contas:
    - `AccountCardItem`: Logo (Nubank/Purple, Inter/Orange, Picpay/Green), valor, "Vence dia XX", "**** 5897"

**Right Column - Próximas Despesas:**
- `UpcomingExpensesSection`:
  - Título com ícone "+"
  - Lista de 5 itens:
    - `UpcomingExpenseItem`: Valor, "Vence dia DD/MM", "Crédito Nubank **** 5897", ícone checkmark verde

**Bottom Left - Fluxo Financeiro:**
- `FinancialFlowChart`:
  - Gráfico de área (Area Chart)
  - Eixo X: Meses (JAN-DEZ)
  - Eixo Y: Valores (R$ 0,00 a R$ 17.500)
  - Duas áreas sobrepostas:
    - Receitas (verde/amarelo)
    - Despesas (vermelho/laranja)
  - Legenda com pontos verde/vermelho

**Bottom Right - Extrato Detalhado:**
- `DetailedStatementTable`:
  - Barra de filtros: Campo busca "Buscar lançamentos" + Dropdown "Despesas"
  - Tabela com colunas:
    - Membro (com avatares)
    - Datas
    - Descrição (com ícones de seta para cima)
    - Categorias
    - Conta/cartão
    - Parcelas
    - Valor
  - Paginação: "Mostrando 1 a 5 de 17", números (1 2 3 4 5), setas navegação

### Componentes Atômicos Identificados
- `Button` (vários estilos: pill-shaped primary, secondary)
- `Input` (busca, com ícone)
- `Avatar` (circular, com imagem ou iniciais)
- `Icon` (setas, calendário, lupa, checkmark, casa, cartão, etc)
- `ProgressCircle` (indicador circular de progresso)
- `Text` (múltiplos tamanhos e pesos)
- `Card` (container base com bordas arredondadas e fundo branco)

---

## 2. VARIÁVEIS DO DESIGN SYSTEM

### Cores (Inferidas do Design)

**Semânticas (necessárias, mas não confirmadas no Figma ainda):**
- `--color-primary` (verde brilhante - botão Home ativo, checkmarks)
- `--color-secondary` (vermelho/laranja - área Despesas no gráfico)
- `--color-success` (verde - checkmarks, área Receitas)
- `--color-text-primary` (dark gray/black - texto principal)
- `--color-text-secondary` (gray - texto secundário, datas, percentuais)
- `--color-text-accent` (azul - valor "Saldo total")
- `--color-bg-primary` (branco - cards e conteúdo principal)
- `--color-bg-secondary` (light gray - fundo da página)
- `--color-bg-sidebar` (dark gray - sidebar)
- `--color-border` (gray claro - bordas de cards)

**Primitivas (necessárias):**
- Família Gray: `--gray-50`, `--gray-100`, `--gray-200`, `--gray-300`, `--gray-400`, `--gray-500`, `--gray-600`, `--gray-700`, `--gray-800`, `--gray-900`
- Família Verde (Primary): `--green-50` a `--green-900` (para primary/success)
- Família Vermelho/Laranja (Secondary/Error): `--red-50` a `--red-900` ou `--orange-50` a `--orange-900`
- Família Azul (Accent): `--blue-50` a `--blue-900`
- Cores de Marca (específicas):
  - Nubank: Purple (`--brand-nubank` ou primitiva `--purple-500`)
  - Inter: Orange (`--brand-inter` ou primitiva `--orange-500`)
  - Picpay: Green (`--brand-picpay` ou primitiva `--green-500`)

### Espaçamento (Inferido)

**Semânticas:**
- `--spacing-container` (padding interno dos containers principais)
- `--spacing-section` (espaçamento entre seções)
- `--spacing-card` (padding interno dos cards)

**Primitivas (escala sugerida):**
- `--spacing-xs` (4px)
- `--spacing-sm` (8px)
- `--spacing-md` (16px)
- `--spacing-lg` (24px)
- `--spacing-xl` (32px)
- `--spacing-2xl` (48px)
- `--spacing-3xl` (64px)

**Breakpoints (conforme rules):**
- Mobile: base (< 768px)
- Tablet: `md` (≥ 768px)
- Desktop: `lg` (≥ 1280px)
- Wide: `xl` (≥ 1920px)

### Tipografia (Inferida)

**Semânticas:**
- `--font-family-base` (sans-serif)
- `--font-size-heading-1`, `--font-size-heading-2`, `--font-size-heading-3`
- `--font-size-body`, `--font-size-small`, `--font-size-caption`
- `--font-weight-normal` (400)
- `--font-weight-semibold` (600)
- `--font-weight-bold` (700)

**Line Heights:**
- `--line-height-tight`, `--line-height-normal`, `--line-height-relaxed`

### Shape/Border Radius (Inferido)

**Semânticas:**
- `--radius-sm` (bordas sutis)
- `--radius-md` (cards padrão)
- `--radius-lg` (cards maiores)
- `--radius-full` (pill-shaped, avatares, botões circulares)

**Valores sugeridos:**
- sm: 4px
- md: 8px
- lg: 12px
- full: 9999px (pill)

---

## 3. ESTRUTURA DE NAVEGAÇÃO

### Desktop (≥ 1280px)
- **Sidebar**: Fixa à esquerda
  - **Estado Expandido**: Largura ~240-280px (inferido), mostra texto + ícones
  - **Estado Colapsado**: Largura ~64-80px (inferido), apenas ícones
  - Empurra o conteúdo principal (não sobrepõe)
  - Botão toggle no header (seta esquerda/direita)

- **Header**: Top bar no conteúdo principal
  - Funcionalidades: busca, filtro de período, avatares, botão "Nova transação"

### Mobile/Tablet (< 1280px)
- **Sidebar**: NÃO RENDERIZA (conforme rules)
- **Header Mobile**: 
  - Botão menu (abre drawer/overlay)
  - Ações principais (ex: "Nova transação")
  - Busca possivelmente em overlay

### Transições
- Clique em "Cartões" na sidebar → navega para página Cartões
- Clique em "Home" → retorna ao Dashboard
- Sidebar expand/collapse → animação suave (inferido)
- Mobile menu → overlay/drawer de cima ou lateral

---

## 4. ARQUITETURA PROPOSTA

### Estrutura de Pastas

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── SidebarNavItem.tsx
│   │   │   ├── UserProfile.tsx
│   │   │   └── index.ts
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   ├── SearchInput.tsx
│   │   │   ├── DateRangePicker.tsx
│   │   │   └── index.ts
│   │   └── MobileHeader/
│   │       ├── MobileHeader.tsx
│   │       ├── MobileMenu.tsx
│   │       └── index.ts
│   ├── dashboard/
│   │   ├── SummaryCard/
│   │   ├── FinancialOverviewCard/
│   │   ├── CardsAccountsSection/
│   │   ├── UpcomingExpensesSection/
│   │   ├── FinancialFlowChart/
│   │   ├── DetailedStatementTable/
│   │   └── index.ts
│   ├── ui/ (componentes atômicos reutilizáveis)
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Avatar/
│   │   ├── Icon/
│   │   ├── Card/
│   │   ├── ProgressCircle/
│   │   └── index.ts
│   └── shared/ (utilitários compartilhados)
│       └── ...
├── pages/
│   ├── Dashboard/
│   │   └── Dashboard.tsx
│   ├── Cards/
│   │   └── Cards.tsx
│   ├── Transactions/
│   │   └── Transactions.tsx
│   └── Profile/
│       └── Profile.tsx
├── hooks/
│   ├── useSidebar.ts (gerenciamento estado sidebar)
│   ├── useResponsive.ts (breakpoints)
│   └── ...
├── styles/
│   ├── tokens.css (variáveis CSS do design system)
│   ├── globals.css
│   └── tailwind.config.ts
├── types/
│   └── index.ts
├── utils/
│   └── ...
└── App.tsx
```

### Hierarquia de Componentes

**Nível 1 - Layout (Estrutural)**
- `App` → Gerencia roteamento global
- `Layout` → Wrapper: Sidebar (condicional) + Header/MobileHeader + Main Content

**Nível 2 - Páginas (Composição)**
- `Dashboard` → Compõe todos os organismos de dashboard
- `Cards`, `Transactions`, `Profile` → Páginas específicas

**Nível 3 - Organismos (Seções Complexas)**
- `SummaryCardsSection` → Grid de 4 SummaryCard
- `FinancialOverviewSection` → Grid de 3 FinancialOverviewCard
- `CardsAccountsSection` → Lista de AccountCardItem
- `UpcomingExpensesSection` → Lista de UpcomingExpenseItem
- `FinancialFlowChart` → Gráfico com biblioteca (ex: Recharts)
- `DetailedStatementTable` → Tabela com filtros e paginação

**Nível 4 - Moléculas (Componentes Médios)**
- `SummaryCard`, `FinancialOverviewCard`, `AccountCardItem`, `UpcomingExpenseItem`, `TransactionRow`

**Nível 5 - Átomos (Componentes Básicos)**
- `Button`, `Input`, `Avatar`, `Icon`, `Card`, `ProgressCircle`, `Text`

### Estratégia de Componentização

1. **Reutilização Máxima**: Card base reutilizável para todos os cards do dashboard
2. **Composição sobre Herança**: Componentes pequenos e compostos em organismos maiores
3. **Props Tipadas**: TypeScript strict para todas as props
4. **Separação de Responsividade**: Hooks e utils para breakpoints, componentes adaptam via Tailwind
5. **Lógica Separada**: Hooks customizados para estado complexo (sidebar, filtros, paginação)
6. **Design System First**: Sempre usar tokens CSS, nunca valores hardcoded

### Tecnologias e Ferramentas

- **React + TypeScript**: Base do projeto
- **Vite**: Build tool
- **Tailwind CSS**: Estilização utilitária + tokens CSS customizados
- **Supabase**: Backend (futuro, não no escopo inicial)
- **Possíveis bibliotecas**:
  - Recharts ou Chart.js (gráfico de área)
  - React Router (navegação, se necessário)
  - date-fns ou Day.js (manipulação de datas)

---

## 5. CONVERSÕES INICIAIS PREVISTAS

**Valores identificados na imagem que precisarão de conversão:**
- Cores HEX específicas → mapear para tokens semânticos/primitivos
- Espaçamentos em px → tokens de spacing
- Tamanhos de fonte em px → escala tipográfica
- Border radius → tokens de radius

**Nota**: Conversões específicas serão documentadas durante a implementação, seguindo a hierarquia: semântica → primitiva → conversão.

---

## 6. CHECKLIST PRÉ-IMPLEMENTAÇÃO

- [x] Rules relidas e compreendidas
- [x] Design analisado (via imagem e descrição)
- [x] Componentes mapeados
- [x] Variáveis identificadas (inferidas, aguardando confirmação do Figma)
- [x] Navegação entendida
- [x] Arquitetura proposta
- [ ] Acesso ao Figma MCP para validação final de tokens
- [ ] Validação de variáveis semânticas vs primitivas no Figma

---

## PRÓXIMOS PASSOS

**PROMPT 1**: Estrutura Base do Projeto
- Inicializar Vite + React + TypeScript
- Configurar Tailwind CSS com breakpoints customizados
- Criar estrutura de pastas
- Setup tokens.css com variáveis do design system
- Configuração básica do projeto

**Status do PROMPT 0**: ✅ Análise completa realizada. Aguardando acesso ao Figma MCP para validação final dos tokens, mas pronto para prosseguir com estrutura base.
