# Repository Guidelines

## Project Structure & Module Organization
- `src/app/` contains the Next.js App Router routes and layouts.
- `src/components/` holds shared UI components; `src/hooks/`, `src/lib/`, `src/stores/`, and `src/types/` contain hooks, utilities, state stores, and types.
- `docs/` includes project-wide documentation; check `docs/WORKLOG.md` before starting work.
- Config lives at the repo root (e.g., `next.config.js`, `tailwind.config.ts`, `tsconfig.json`).

## Build, Test, and Development Commands
- `npm run dev` starts the local dev server at `http://localhost:3000`.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` runs Next.js ESLint checks.
- `npm run test` runs Jest tests (currently allows empty test suites).
- `npm run test:watch` runs Jest in watch mode.

## Coding Style & Naming Conventions
- TypeScript + React with Next.js App Router.
- Indentation is 2 spaces; prefer single quotes in TS/TSX to match existing files.
- Use module alias `@/` for `src/` imports (configured in Jest and TS).
- Tailwind CSS is used for styling; keep class names readable and grouped logically.

## Testing Guidelines
- Jest + Testing Library (`jest.config.js`, `jest.setup.js`).
- Test files should follow `*.test.ts(x)` or `__tests__/` conventions under `src/`.
- Run `npm run test` locally before submitting changes that impact logic or UI behavior.

## Commit & Pull Request Guidelines
- Git history is not available in this workspace, so no commit message convention could be verified.
- Use concise, imperative commit messages and include scope when helpful (e.g., `feat(auth): add login form validation`).
- PRs should include a short summary, linked issue (if any), and screenshots or screen recordings for UI changes.

## Configuration & Docs Tips
- Copy `.env.example` to `.env.local` for local development.
- When adding endpoints, env vars, or dependencies, update the relevant docs under `docs/` as described in `docs/AGENTS.md`.
