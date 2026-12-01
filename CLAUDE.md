# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

One-page personal portfolio (Vite + React 19 + TypeScript). Not a git repo yet. No test framework is installed.

## Teaching mode

The owner is new to React/CSS and is learning by coding this site themselves. Act as a teacher: explain concepts, give hints and small snippets, review their code, and do not write feature code for them unless asked. Read `LEARNING.md` at the start of a session for what has been taught, past mistakes and the current unfinished task; append a new lesson section to it when asked to summarise.

## Commands

- `npm run dev`: Vite dev server with HMR
- `npm run build`: type-check (`tsc -b`, project references) then `vite build` to `dist/`
- `npm run lint`: Oxlint (not ESLint), configured in `.oxlintrc.json`
- `npm run preview`: serve the built `dist/`

## Structure

- Entry: `index.html` → `src/main.tsx` → `src/App.tsx`, which only composes the pieces below.
- Content lives in data files, not JSX: shared personal details in `src/profile.ts` (used by Header, About, Footer); each section keeps its own list next to it (`sections/<Name>/<name>.data.ts`), which also exports the item type.
- `src/components/<Name>/`: page chrome (Header, Footer). `src/sections/<Name>/`: one folder per page section (About, Skills, Projects, Journey), each with sub-components (e.g. `ProjectCard`). Every `.tsx` with styles has its own same-named `.css` next to it, imported at the top; all CSS is merged globally, so class names are prefixed with the component name.
- Design tokens (colours, fonts) and the shared `main > section` layout live in `src/index.css`; fonts load from Google Fonts in `index.html`. Dark theme = `:root[data-theme="dark"]` overriding the same tokens, set by `components/Header/ThemeToggle.tsx`; components must use tokens, never hard-coded colours, or they break in dark mode.
- Section ids (`#about`, `#skills`, …) must match the links in `Header.tsx`.
- `public/` files are served at `/` unchanged; `src/assets/` files are imported and bundled.
- TypeScript uses project references: `tsconfig.app.json` covers `src/`, `tsconfig.node.json` covers `vite.config.ts`.
- Lint rules enforce `react/rules-of-hooks` (error) and `react/only-export-components` (warn; keeps HMR working, so component files should export only components).
