<!-- sdlc:auto:start adr -->
# ADR-0002: Use Flask 3.0 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Flask 3.0
- No backend
- FastAPI

## Decision Outcome

Chosen option: Flask 3.0, because Provisioned as the platform-standard backend, exposing only a health endpoint since no note content reaches the server (NFR-001).

## Consequences

The backend is effectively idle for this product; it adds negligible cost but exists for platform consistency and future optionality.
<!-- sdlc:auto:end adr -->