# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Approved v1 architecture for a single-user, login-free personal notes app. Notes live entirely in the browser; the provisioned Flask/PostgreSQL backend is idle for this product beyond a health check.

Stack: Next.js 15 frontend, Flask 3.0 backend, PostgreSQL 16, AWS. All note data (create, edit, delete, recency-ordered list, type-to-filter search) runs client-side in the browser (IndexedDB/localStorage) on one device, with no network calls for note content. The Flask API and PostgreSQL database are provisioned as platform standards but sit idle: no accounts, no server-side notes, no backup or sync (explicitly out of scope). Frontend static assets and the API are served from separate origins; the API's only surface is a minimal health endpoint requiring no authentication since there is no server-side data.

**Related:** ARCH-COMP-WEB, ARCH-COMP-LOCALSTORE, ARCH-COMP-API, ARCH-COMP-DB

### ARCH-COMP-WEB · approved · source: architecture:components.web

Notes Web App: a responsive Next.js 15 single-page app delivering the entire notes experience client-side.

Provides create/edit/delete of plain-text notes, a flat recency-ordered list, and type-to-filter search. Persists all notes locally in the browser and sends no note content to any server.

**Related:** ARCH-COMP-LOCALSTORE

### ARCH-COMP-LOCALSTORE · approved · source: architecture:components.local_store

Browser Local Store: on-device persistence of notes via IndexedDB, with localStorage as a simple fallback.

Holds the single source of truth for all notes on this one device. Cleared only when the user clears browser data -- accepted as no-backup behaviour by design.

**Related:** ARCH-COMP-WEB

### ARCH-COMP-API · approved · source: architecture:components.api

Flask API: platform-standard backend, provisioned but effectively idle for this product.

Serves only a health endpoint; stores no note content because all notes remain in the browser.

**Related:** NFR-001

### ARCH-COMP-DB · approved · source: architecture:components.db

PostgreSQL Database: platform-standard relational database, provisioned as default but intentionally unused.

No accounts, no server-side notes, no backup/sync for this product. Available only if future cloud backup/sync is chosen, which is currently out of scope.

### ARCH-CP-CREATE · approved · source: architecture:critical_paths.create_and_persist_a_note

User creates a new plain-text note; it is saved to the browser local store with a created/edited timestamp.

A note left empty on blur is discarded rather than persisted.

**Related:** ARCH-COMP-WEB, ARCH-COMP-LOCALSTORE, ARCH-ENTITY-NOTE

### ARCH-CP-EDIT · approved · source: architecture:critical_paths.edit_note_and_reorder_by_recency

User edits an existing note's text; the edited timestamp updates to now and the list re-sorts, moving the note to the top.

List ordering is driven by recency of edit, recalculated on every save.

**Related:** ARCH-COMP-WEB, ARCH-COMP-LOCALSTORE, ARCH-ENTITY-NOTE

### ARCH-CP-SEARCH · approved · source: architecture:critical_paths.type_to_filter_search

As the user types in the search box, the list filters client-side to notes containing the typed substring, case-insensitive.

Ordering remains newest-edited first while filtered. Clearing the box restores the full list; no matches shows an empty-state message.

**Related:** ARCH-COMP-WEB, ARCH-COMP-LOCALSTORE

### ARCH-ENTITY-NOTE · approved · source: architecture:entities.note

The sole data entity: a note with id, content, created_at, and edited_at fields.

Stored entirely in the browser local store; no server-side representation exists.

**Related:** ARCH-COMP-LOCALSTORE

### ARCH-ENDPOINT-HEALTH · approved · source: architecture:endpoints./health

GET /health is the only backend endpoint, a liveness/readiness probe for the provisioned Flask API.

Returns a simple status; handles no note data, consistent with the backend being idle for this product.

**Related:** ARCH-COMP-API

### ARCH-DEPLOY-WEB · approved · source: architecture:deployment_nodes.web-static-hosting

Web static hosting node: Next.js 15 static export served from Amazon S3 + CloudFront.

Static assets (HTML/JS/CSS) served over CDN.

**Related:** ARCH-COMP-WEB

### ARCH-DEPLOY-API · approved · source: architecture:deployment_nodes.api-service

API service node: Flask 3.0 running under Python 3.12 (gunicorn) on a small AWS container/instance.

Minimal-tier hosting consistent with the API's idle role (health check only).

**Related:** ARCH-COMP-API

### ARCH-DEPLOY-DB · approved · source: architecture:deployment_nodes.postgres-db

Database node: managed PostgreSQL 16 on Amazon RDS.

Provisioned as platform default; holds no tables for this product currently.

**Related:** ARCH-COMP-DB

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions.frontend

Frontend chosen: Next.js 15, over alternatives Plain React SPA and SvelteKit.

Delivers the entire notes experience as a responsive client-side app, exported as static assets. All state (create/edit/delete/list/search) is handled in the browser with IndexedDB persistence. Reads its only backend URL from NEXT_PUBLIC_API_BASE_URL.

**Related:** ARCH-COMP-WEB

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions.backend

Backend chosen: Flask 3.0, over alternatives No backend and FastAPI.

Provisioned as the platform-standard backend, exposing only a health endpoint since no note content reaches the server (per NFR-001).

**Related:** ARCH-COMP-API, NFR-001

### ARCH-TECH-DATABASE · approved · source: architecture:technology_decisions.database

Database chosen: PostgreSQL 16, over alternatives No database and SQLite.

Provisioned as the platform default. Holds no tables for this product because notes live only in the browser; available if cloud backup/sync is ever adopted, currently out of scope.

**Related:** ARCH-COMP-DB

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions.cloud

Cloud chosen: AWS, over alternatives Cloudflare Pages and Netlify.

Platform-standard cloud. Static SPA on S3+CloudFront gives cheap, reliable hosting for occasional single-user visits; the Flask API and RDS run on minimal tiers.

**Related:** ARCH-DEPLOY-WEB, ARCH-DEPLOY-API, ARCH-DEPLOY-DB
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | Notes Web App | Next.js 15 | Responsive Next.js single-page app that provides the entire notes experience: create/edit/delete plain-text notes, a flat recency-ordered list, and type-to-filter search. Persists all notes locally in the browser; sends no note content to any server. | — |
| local_store | Browser Local Store | Browser IndexedDB / localStorage (accessed from Next.js 15) | On-device persistence of notes via IndexedDB (with localStorage as a simple fallback). Holds the single source of truth for all notes on this one device; cleared only when the user clears browser data (accepted no-backup behaviour). | — |
| api | Flask API | Flask 3.0 | Platform-standard backend, provisioned but effectively idle for this product. Serves only a health endpoint; stores no note content because all notes remain in the browser. | db |
| db | PostgreSQL Database | PostgreSQL 16 | Platform-standard relational database, provisioned as the default and intentionally unused by this product (no accounts, no server-side notes, no backup/sync). Available only if future cloud backup/sync is later chosen, which is currently out of scope. | — |

```mermaid
graph TD
  c_web["Notes Web App"]
  c_local_store["Browser Local Store"]
  c_api["Flask API"]
  c_db["PostgreSQL Database"]
  c_api --> c_db
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create and persist a note

User creates a new plain-text note and types content; the note is saved to the browser local store with a created/edited timestamp. A note left empty on blur is discarded rather than persisted.

- **Components:** web, local_store
- **Modules:** noteStore, NoteEditor, useNotes
- **Key functions:** createNote(), saveNoteContent(id, text), discardIfEmpty(id, text), putNote(note)

```mermaid
sequenceDiagram
  participant U as User
  participant UI as NoteEditor
  participant S as noteStore
  participant DB as IndexedDB
  U->>UI: Click new note and type text
  UI->>S: saveNoteContent(id, text)
  S->>DB: putNote(note with editedAt now)
  DB-->>S: ok
  U->>UI: Move away leaving note empty
  UI->>S: discardIfEmpty(id, text)
  S->>DB: deleteNote(id) if empty
  DB-->>S: ok
```

### Edit note and reorder by recency

User opens an existing note and changes its text; the edited timestamp is updated to now and the list re-sorts so the note moves to the top as most recently edited.

- **Components:** web, local_store
- **Modules:** noteStore, NoteEditor, NoteList, useNotes
- **Key functions:** saveNoteContent(id, text), touchEditedAt(id), listNotesByRecency(), putNote(note)

```mermaid
sequenceDiagram
  participant U as User
  participant UI as NoteEditor
  participant S as noteStore
  participant DB as IndexedDB
  participant L as NoteList
  U->>UI: Edit note text
  UI->>S: saveNoteContent(id, text)
  S->>S: touchEditedAt(id) to now
  S->>DB: putNote(note)
  DB-->>S: ok
  S->>L: listNotesByRecency()
  L-->>U: Note shown at top of list
```

### Type-to-filter search

As the user types in the search box, the list filters client-side to notes whose text contains the typed substring (case-insensitive), still ordered newest-edited first; clearing the box restores the full list; no matches shows an empty-state message.

- **Components:** web, local_store
- **Modules:** SearchBar, NoteList, useNotes, noteStore
- **Key functions:** onSearchChange(query), filterNotes(notes, query), listNotesByRecency()

```mermaid
sequenceDiagram
  participant U as User
  participant SB as SearchBar
  participant H as useNotes
  participant S as noteStore
  participant L as NoteList
  U->>SB: Type search term
  SB->>H: onSearchChange(query)
  H->>S: listNotesByRecency()
  S-->>H: all notes
  H->>H: filterNotes(notes, query)
  H->>L: render filtered or empty state
  L-->>U: Matching notes or no matches message
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| web-static-hosting | Next.js 15 static export on Amazon S3 + CloudFront | Static assets (HTML/JS/CSS) served over CDN | CDN-cached, effectively unlimited for single-user low traffic | dev |
| api-service | Flask 3.0 API | Python 3.12 (gunicorn) on a small AWS container/instance | Single small instance; idle for this product apart from health checks | dev |
| postgres-db | PostgreSQL 16 (Amazon RDS) | Managed PostgreSQL 16 | Smallest instance; provisioned but idle (no tables used) | dev |

| Source | Target | Protocol |
|---|---|---|
| web-static-hosting | api-service | HTTPS (health only) |
| api-service | postgres-db | TCP/5432 (idle) |

```mermaid
graph LR
  n_web_static_hosting["web-static-hosting<br/>Next.js 15 static export on Amazon S3 + CloudFront"]
  n_api_service["api-service<br/>Flask 3.0 API"]
  n_postgres_db["postgres-db<br/>PostgreSQL 16 (Amazon RDS)"]
  n_web_static_hosting -->|"HTTPS (health only)"| n_api_service
  n_api_service -->|"TCP/5432 (idle)"| n_postgres_db
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Next.js 15 | [ADR-0001](adr/frontend.md) |
| Backend | Flask 3.0 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
