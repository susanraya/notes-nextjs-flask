<!-- sdlc:auto:start adr -->
# ADR-0001: Use Next.js 15 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Next.js 15
- Plain React SPA
- SvelteKit

## Decision Outcome

Chosen option: Next.js 15, because Delivers the entire notes experience as a responsive client-side app, exported as static assets. All state (create/edit/delete/list/search) is handled in the browser with IndexedDB persistence; reads its only backend URL from NEXT_PUBLIC_API_BASE_URL.

## Consequences

Next.js's server-side rendering and API-route features are unused here since the app is a static, client-only SPA, but it remains the platform-standard framework and keeps the project aligned with the scaffold.
<!-- sdlc:auto:end adr -->