# App shell plan

Build the shell of the personal finance app on mock data, so I can see income, spending, saving, investments, net worth and mortgage progress at a glance, and record each month against my targets.

## Decisions

- **User:** single person (no partner split).
- **Currency:** GBP, formatted with `en-GB` (`£1,234.56`).
- **Data:** mock data held in memory only. Edits reset on refresh. A backend comes later and plugs in behind `useFinance()`.
- **Monthly entries:** one total per category per month (no individual line items).
- **Categories:** grouped (e.g. Housing → Mortgage, Council tax, Energy).
- **Savings and investment balances:** separate from monthly contributions. Recording £500 into an ISA does not change the ISA balance; balances are updated by hand.
- **Net worth includes:** current/cash accounts, savings accounts, premium bonds, ISAs and investment accounts, pensions, property.
- **Mortgage:** calculated from the loan terms, with any month overridable using statement figures. No overpayments, rate changes or LTV for now.
- **Overview period:** toggle between Last month, This year and All time. Tiles show the period total and the monthly average.
- **Out of scope:** forecasts, persistence, authentication.

## Data model — `frontend/lib/finance/`

- `types.ts`
  - `CategoryGroup`: `id`, `name`, `order`
  - `Category`: `id`, `groupId`, `name`, `kind` (`income` | `expense` | `saving` | `investment`), `cadence` (`monthly` | `yearly`), `target` (per month for monthly, per year for yearly), `archived`
  - `MonthlyEntry`: `month` (`YYYY-MM`), `amounts` (`Record<categoryId, number>`), `note?`
  - `Account`: `id`, `name`, `type` (`cash` | `savings` | `premiumBonds` | `investment` | `pension`), `balances` (`Record<YYYY-MM, number>`)
  - `Property`: `name`, `values` (`Record<YYYY-MM, number>`), `purchasePrice`, `deposit`
  - `Mortgage`: `principal`, `annualRate`, `termMonths`, `startMonth`, `monthlyPayment`, `overrides` (`Record<YYYY-MM, { interest, capital, balance }>`)
- `mockData.ts`: about 12 months of realistic data, including grouped categories, a yearly holiday item, several accounts and a mortgage.
- `calculations.ts` (pure functions, no React)
  - `periodSummary(data, period)`: totals and monthly averages for income, expenses, savings and investments, plus left over
  - `budgetStatus(data, month)`: actual vs target per monthly category, grouped
  - `yearlyItemsStatus(data, year)`: spent so far vs annual target, plus expected set-aside to date
  - `mortgageSchedule(mortgage)`: amortisation rows with overrides applied
  - `mortgageSummary(data, period)`: total paid, interest paid, capital repaid, balance, equity (split into repayments vs property value change)
  - `netWorth(data, month)` and `netWorthHistory(data)`
- `FinanceProvider.tsx` + `useFinance()`: in-memory state seeded from mock data, with actions to add/update categories, monthly entries, account balances, property values and mortgage terms/overrides. Mounted in `app/layout.tsx`.

## Pages

### Overview — `/`

- Period toggle: Last month / This year / All time
- Four headline tiles: Income, Expenses (vs target), Savings, Investments — period total plus monthly average
- Second row: Net worth (with change over the period), Mortgage (balance, equity, interest paid in period), Left over
- Spending against targets, grouped, with over/under badges
- Yearly items progress (e.g. "Holidays: £1,800 of £3,000")
- "Start check-in" links to the current month's entry

### Money — `/money` (tabs)

- **Monthly** — `/money/monthly`: list of months with income, expenses and left over; add a month. `/money/monthly/[month]`: edit amounts in collapsible groups, pre-filled from targets for new months, live over/under per category.
- **Budget** — `/money/budget`: add, edit and archive groups and categories; set targets; switch monthly/yearly.
- **Accounts** — `/money/accounts`: accounts grouped by type with latest balance; update balance for a chosen month; property value.
- **Mortgage** — `/money/mortgage`: loan terms form, summary tiles, monthly schedule table with per-row overrides.

### Forecast — `/forecast`

Stays a placeholder.

## Components

| Layer | Components |
| --- | --- |
| Atoms | `Amount`, `Badge`, `Select`, `Label` |
| Molecules | `StatTile`, `FormField`, `CurrencyField`, `MonthPicker`, `SegmentedControl`, `TargetBar`, `Tabs`, `Dialog` |
| Organisms | `OverviewTiles`, `NetWorthCard`, `MortgageSummaryCard`, `BudgetStatusList`, `YearlyItemsCard`, `MoneySubNav`, `MonthList`, `MonthlyEntryForm`, `CategoryTargetsTable`, `AccountsList`, `MortgageTermsForm`, `MortgageSchedule` |
| Templates | `DashboardTemplate`, `MoneyTemplate` |

Existing pieces to reuse: `Button`, `IconButton`, `Input`, `Text`, `Card`, `ProgressBar`, `AccountMenu`, `AppHeader`, `PageTemplate`.

## Tasks

### 1. Data foundation

- [ ] Types in `lib/finance/types.ts`
- [ ] Mock data in `lib/finance/mockData.ts`
- [ ] Calculation functions in `lib/finance/calculations.ts`
- [ ] GBP formatting helper
- [ ] `FinanceProvider` and `useFinance()`, mounted in `app/layout.tsx`

### 2. Building blocks

- [ ] Atoms: `Amount`, `Badge`, `Select`, `Label`
- [ ] Molecules: `StatTile`, `FormField`, `CurrencyField`, `MonthPicker`, `SegmentedControl`, `TargetBar`, `Tabs`, `Dialog`

### 3. Overview

- [ ] `DashboardTemplate`
- [ ] `OverviewTiles` with period toggle
- [ ] `NetWorthCard`, `MortgageSummaryCard`
- [ ] `BudgetStatusList`, `YearlyItemsCard`
- [ ] Wire `app/page.tsx`

### 4. Money structure

- [ ] `MoneyTemplate` and `MoneySubNav`
- [ ] Routes: `/money/monthly`, `/money/monthly/[month]`, `/money/budget`, `/money/accounts`, `/money/mortgage`
- [ ] Empty states

### 5. Budget

- [ ] `CategoryTargetsTable` grouped by category group
- [ ] Add/edit/archive categories and groups via `Dialog`
- [ ] Monthly vs yearly cadence and targets

### 6. Monthly entries

- [ ] `MonthList` with summary per month
- [ ] Add a month, pre-filled from targets
- [ ] `MonthlyEntryForm` with live over/under per category and per group

### 7. Accounts and net worth

- [ ] `AccountsList` grouped by type
- [ ] Add accounts; update balance for a month
- [ ] Update property value for a month
- [ ] Net worth on Overview reflects edits

### 8. Mortgage

- [ ] `MortgageTermsForm`
- [ ] `MortgageSchedule` table with per-month overrides
- [ ] Summary: total paid, interest, capital repaid, balance, equity split

### 9. Polish

- [ ] Responsive check on mobile and desktop
- [ ] `npm run lint` and `npm run build` pass

## Later

- Forecasts and scenarios
- Backend and persistence
- Charts (net worth history, spending trends)
- Overpayments, rate changes, LTV
