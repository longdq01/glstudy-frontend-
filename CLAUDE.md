# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

GLStudy is an English-learning platform for Vietnamese learners. This repo (`gl-frontend`) is the Next.js frontend and BFF (Backend-for-Frontend). It sits in front of two Java/Spring Boot microservices:

- `gl-auth-api` (port 8081) — authentication, users, roles
- `gl-video-api` (port 8082) — videos, subtitles, watch progress

The Next.js API Routes act as a thin proxy/aggregation layer, handling JWT in httpOnly cookies and forwarding `userId` via `X-User-Id` header to downstream services after verifying auth via `gl-auth-api`.

**Current state**: Sprint 1 — project scaffolding in progress. Check `../glstudy-kit/docs/WORKLOG.md` before starting any task to see what's in progress.

## Documentation

All project documentation lives at `../glstudy-kit/docs/` (one level up, shared across all services). **Always read the relevant docs before making any decision or code change.**

### Doc Structure

| Path | Scope |
|---|---|
| `../glstudy-kit/docs/WORKLOG.md` | Cross-service work log — check before starting, update as you work |
| `../glstudy-kit/docs/AGENTS.md` | Cross-service consistency rules for all agents |
| `../glstudy-kit/docs/00-developer-setup.md` | Environment setup across all services |
| `../glstudy-kit/docs/01-project-overview.md` | High-level product overview |
| `../glstudy-kit/docs/02-architecture.md` | System architecture diagram & tech stack |
| `../glstudy-kit/docs/03-database-schema.md` | Database schemas |
| `../glstudy-kit/docs/04-api-specification.md` | Full API contracts across services |
| `../glstudy-kit/docs/05-frontend-architecture.md` | Frontend component structure, routes, state |
| `../glstudy-kit/docs/06-implementation-roadmap.md` | Sprint plan & milestones |
| `../glstudy-kit/docs/frontend/` | Frontend-specific docs (design system, etc.) |
| `../glstudy-kit/docs/gl-auth-api/` | Auth service-specific docs |

## Commands

```bash
# Dev
npm install
npm run dev          # Dev server → http://localhost:3000

# Build & lint
npm run build        # Production build
npm run lint         # ESLint check

# Tests
npm run test         # Jest tests
npm run test:watch   # Watch mode
```

Environment: copy `.env.example` → `.env.local`; key vars:
```env
NEXT_PUBLIC_APP_NAME=GLStudy
NEXT_PUBLIC_API_URL=http://localhost:3000/api
BACKEND_API_URL=http://localhost:8080/api/v1
```

## Frontend Architecture

**Tech stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS + Radix UI, Zustand (client state), React Query (server state), Zod (form validation), Axios.

### Route Groups

```
app/
├── (auth)/            # No sidebar — login, register
├── (main)/            # With sidebar nav — dashboard, videos, profile
└── admin/             # Admin layout — video/user management
```

### Key Files

| Path | Purpose |
|---|---|
| `src/app/api/auth/*/route.ts` | BFF auth endpoints — proxies to gl-auth-api, sets httpOnly cookies |
| `src/app/api/videos/*/route.ts` | BFF video endpoints — proxies to gl-video-api |
| `src/stores/auth-store.ts` | Zustand auth state (user, isAuthenticated, isLoading) |
| `src/stores/video-store.ts` | Zustand video player state (currentTime, subtitleMode, volume) |
| `src/hooks/useAuth.ts` | Auth state & actions |
| `src/hooks/useVideoPlayer.ts` | YouTube IFrame API integration |
| `src/hooks/useSubtitles.ts` | Subtitle sync to playback time |
| `src/hooks/useWatchProgress.ts` | Auto-save every 30s, mark complete at 90% |
| `src/lib/api-client.ts` | Axios wrapper with JWT interceptors |
| `src/lib/validators.ts` | Zod schemas |

### State Management Pattern

- **Auth state**: Zustand, rehydrated from cookie on SSR
- **Video player state**: Zustand, local only (no persistence)
- **Server data**: React Query — `useVideos()`, `useVideo(id)`, `useUserStats()`

### VideoPlayer Key Behaviors

- Subtitles synced via YouTube IFrame API `onStateChange`
- Toggle modes: `en | vi | both | off`
- Auto-save position every 30s via `useWatchProgress` hook
- Mark completed when `currentPosition >= 90%` of `durationSeconds`
- Click subtitle line → seek to that timestamp

## API Contract with Backend

All backend responses use:
```json
{
  "success": true,
  "data": { ... },
  "error": null,
  "timestamp": "ISO-8601"
}
```

BFF endpoints at `/api/...` proxy to backend at `BACKEND_API_URL`. Auth tokens stored in httpOnly cookies by the BFF — never in localStorage.

## Documentation Update Rules

When making changes, always update the relevant docs in `../glstudy-kit/docs/`:

| Change | Update |
|---|---|
| New/modified API endpoint | `../glstudy-kit/docs/frontend/api.md` + `../glstudy-kit/docs/04-api-specification.md` |
| New env variable | `../glstudy-kit/docs/00-developer-setup.md` |
| New dependency | `../glstudy-kit/docs/02-architecture.md` § Tech Stack |
| Service-to-service communication change | Architecture diagram in `../glstudy-kit/docs/02-architecture.md` |
| Design system change | `../glstudy-kit/docs/frontend/design-system.md` |

Check `../glstudy-kit/docs/WORKLOG.md` before starting and update it as you work. Check `../glstudy-kit/docs/AGENTS.md` for the full set of cross-service consistency rules.

## Responsive Breakpoints

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile | < 640px | Single column, bottom nav |
| Tablet | 640–1024px | Two columns, collapsible sidebar |
| Desktop | > 1024px | Three columns, persistent sidebar |
