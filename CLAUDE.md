# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**@click/design-system-b2b** — A React component library for the B2B product team at Click. Components are developed in isolation using Storybook as the component explorer and documentation platform.

## Tech Stack

- **React 19** with **TypeScript** (strict mode)
- **Vite** in library mode — outputs ESM (`.mjs`) and CJS (`.cjs`) with bundled `.d.ts`
- **Storybook 10** (`@storybook/react-vite`) — addons: docs, a11y, vitest, chromatic
- **Vitest** + **@testing-library/react** for unit tests (jsdom environment)
- **ESLint 9** (flat config) + **Prettier**

## MCP Integrations

- **Context7**: Up-to-date documentation lookup for React, Storybook, and any library
- **Figma MCP** (`https://mcp.figma.com/mcp`): Inspect Figma files, extract tokens, verify specs
- **Agent Skills** (`vercel-labs/agent-skills`): React best practices, composition patterns, web design guidelines — loaded from `.agents/skills/`

## Commands

```bash
# Development
npm run dev              # Start Storybook dev server (port 6006)
npm run build            # Build the component library (Vite)
npm run build-storybook  # Build static Storybook site

# Quality
npm run lint             # ESLint check
npm run lint:fix         # ESLint auto-fix
npm run typecheck        # TypeScript type checking (tsc --noEmit)
npm run test             # Run all unit tests (vitest run)
npm run test:watch       # Run tests in watch mode
npm run test -- src/components/Button/Button.test.tsx  # Run a single test file

# Formatting
npm run format           # Prettier format all files
npm run format:check     # Check formatting without writing
```

## Architecture

```
src/
  components/        # UI components (each in its own folder)
    Button/
      Button.tsx           # Component implementation
      Button.stories.tsx   # Storybook stories
      Button.test.tsx      # Unit tests
      index.ts             # Public export
  tokens/            # Design tokens (colors, spacing, typography)
  hooks/             # Shared React hooks
  utils/             # Internal utilities
  index.ts           # Library entry point — all public exports
  test-setup.ts      # Vitest setup (@testing-library/jest-dom)
```

### Component Conventions

- Every component lives in `src/components/<ComponentName>/` with co-located stories, tests, and an `index.ts` barrel export.
- All public components must be re-exported from `src/index.ts`.
- Props interfaces are named `<ComponentName>Props` and exported alongside the component.
- Design tokens in `src/tokens/` are the single source of truth for visual values.

### Storybook

- Stories use CSF3 format (Component Story Format 3).
- Import types from `@storybook/react-vite` (not `@storybook/react`).
- Each component must have at least a Default story and stories covering key visual states.
- Use `args` and `argTypes` for interactive controls. Tag stories with `['autodocs']` for auto-generated docs.

### Build Output

The library builds to `dist/` with dual format:
- `dist/index.mjs` — ESM
- `dist/index.cjs` — CommonJS
- `dist/index.d.ts` — Bundled TypeScript declarations

Consumers import via `@click/design-system-b2b`. React and ReactDOM are peer dependencies (not bundled).
