<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- No database
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Provisioned as the platform default. It holds no tables for this product because notes live only in the browser; it is available if cloud backup/sync is ever adopted, which is currently out of scope.

## Consequences

Sits idle, so it incurs minimal cost but provides no function today; sized at the smallest tier.
<!-- sdlc:auto:end adr -->