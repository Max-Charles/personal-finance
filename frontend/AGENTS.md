<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Atomic Design

All UI components live under `components/` and follow Atomic Design. Place every new component in exactly one layer. Compose upward: a layer may import from itself or from lower layers.

```
components/
  atoms/        # primitives
  molecules/    # small combinations of atoms
  organisms/    # distinct sections of a screen
  templates/    # page skeletons
app/            # Next.js routes; fetch data and render a template
```

### Atoms — `components/atoms/`

Atoms are the smallest UI building blocks. Each atom maps to one primitive control or display element and stays reusable across the whole app.

- Examples: `Button`, `Input`, `Label`, `Icon`, `Text`, `Amount`
- Receive all values and callbacks through props
- Contain presentation and local interaction only (hover, focus, disabled)
- Stay domain-agnostic: an atom labeled `Amount` formats a number; it does not know about a specific account or transaction

### Molecules — `components/molecules/`

Molecules combine a few atoms into one reusable unit with a single purpose.

- Examples: `FormField` (label + input + error text), `SearchBar` (input + button), `CurrencyField`
- Own the layout and wiring between their atoms
- May hold small local UI state (open/closed, input focus)
- Stay reusable: a molecule is a control or compact widget, not a full screen section

### Organisms — `components/organisms/`

Organisms are relatively complex, self-contained sections of the interface. They form recognizable regions of a page.

- Examples: `AppHeader`, `AccountSummary`, `TransactionList`, `BudgetCard`, `SidebarNav`
- Compose atoms, molecules, and other organisms
- May accept domain-shaped props (a list of transactions, an account balance)
- Render one section of UI; data fetching stays in `app/` routes or dedicated data helpers

### Templates — `components/templates/`

Templates define the skeleton of a page: which organisms appear, and where. They show structure and placeholder or prop-driven content.

- Examples: `DashboardTemplate`, `TransactionsTemplate`, `SettingsTemplate`
- Compose organisms (and lower layers when needed) into a full-page layout
- Accept content and data as props or slots
- Leave routing, data fetching, and metadata to `app/` pages

These Atomic Design templates are layout components. They are separate from the Next.js `template.tsx` route file convention.

### Pages — `app/`

Next.js `page.tsx` files are the Atomic Design pages layer. A page loads data, then renders a template with that data.

### Placement rules

1. Create a new component in the lowest layer that fits. Promote it only when it grows into the next layer's responsibility.
2. Import from the same layer or a lower layer: templates → organisms → molecules → atoms.
3. Keep `app/` files thin: fetch, map data, render a template.
4. Name components in PascalCase and colocate each component with its styles.
5. Style with styled-components. Mark files that use styled-components, state, or browser APIs with `"use client"`.
