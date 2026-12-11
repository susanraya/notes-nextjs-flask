# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK · approved · source: requirements:technology stack

Product owner approved a fixed technology stack: Flask backend, Next.js frontend, AWS hosting, PostgreSQL provisioned but not used for note data.

Backend: Flask 3.0. Frontend: Next.js 15. Cloud: AWS, chosen because the app is just static files served to one person's browser with no traffic, accounts, or server-side data, so hosting cost should be minimal. Database: PostgreSQL 16, the platform standard, but explicitly not used to store notes -- notes live only in browser local storage with no server-side account or backup; Postgres sits idle unless cloud backup/sync is added later (explicitly ruled out for now). Design must use exactly these technologies, no substitutions.

### REQ-SERVICES · approved · source: requirements:technology stack

No backend services are used for note data; AWS is used only for static hosting of the app for a single user.

The app is served as static files to one person's browser. There is no server-side account, no stored data, and no API-backed note service -- all note data stays client-side in the browser. PostgreSQL is provisioned as the platform default but is effectively idle for this product since no cloud storage is in scope.

**Related:** REQ-STACK

### REQ-SCOPE · approved · source: requirements:scope

Scope covers the full plain-text note lifecycle, a single searchable list, and login-free, payment-free use on one device. Explicitly excludes sync, accounts, and rich formatting.

In scope: create/edit/delete a plain-text note; single flat list of notes, newest-edited first; type-to-filter search across all note text; notes kept in the browser on one device with no cloud backup/sync; responsive web app for modern browsers (no native app); no login or accounts; free with no payments or billing. Out of scope -- do not design or build: cloud backup and cross-device sync; user login/accounts; rich text formatting, images, and attachments.

### REQ-FEAT-OPENING · approved · source: requirements:Opening the app

The app must be usable instantly with no sign-in and no payment of any kind.

Open and use without signing in: on load, the user can view, create, edit, delete, and search notes without signing in or creating an account. Free with no payments: no payment, billing, or subscription options are shown; all functionality is free.

### REQ-FEAT-WRITING · approved · source: requirements:Writing notes

Covers creating, editing, and deleting plain-text notes, including discarding blank notes.

Create a plain-text note: new note text is saved with no title, tag, or folder required; content is plain text only (line breaks allowed), no rich formatting/images/attachments. Discard empty notes: a note left blank and abandoned is not kept in the list. Edit an existing note: text changes are saved and shown on reopening; the most-recently-edited time updates to now. Delete a note: removes it from the list and storage; it does not reappear on subsequent views.

### REQ-FEAT-LIST-SEARCH · approved · source: requirements:Notes list & search

Defines the single recency-ordered list and type-to-filter search behavior, including empty and no-match states.

Recency-ordered flat list: all notes in one flat list, most-recently-edited first; editing/saving a note moves it to the top. Empty list and first note: with no saved notes, list shows empty and user can create their first note. Type-to-filter search: list filters live as the user types, matching typed text as a plain substring/keyword anywhere in note text. No matches and clearing search: no-match search shows an empty list with an indication of no matches; clearing the search box restores the full list, ordered by most-recently-edited first.

### REQ-FEAT-STORAGE · approved · source: requirements:Storage & device

Notes persist only in the browser on the single device where they were created.

Notes kept in this browser: notes persist across close/reopen of the app in the same browser; they do not appear in a different browser or device.

### REQ-NFR-001 · approved · source: requirements:NFR-001

Privacy requirement: notes never leave the user's own browser/device.

[privacy] Notes are kept only in the browser on the one device where they were written; never sent to a server account, cloud backup, or sync; visible only to the person using that browser.

### REQ-NFR-002 · approved · source: requirements:NFR-002

Usability requirement: zero setup or login friction.

[usability] A person can open the app in a browser and immediately view, create, edit, delete, and search notes, with no login, account creation, or other setup step.

### REQ-NFR-003 · approved · source: requirements:NFR-003

Compatibility requirement: responsive behavior across modern browsers and screen sizes.

[compatibility] The app works as a responsive web application in modern browsers, adapting layout so list, note editing, and search remain usable on both small phone screens and large desktop screens; no native mobile or desktop app is provided.

### REQ-NFR-004 · approved · source: requirements:NFR-004

Accepted-risk requirement: no backup means data loss on browser-data clear is permanent and intentional.

[availability] (accepted risk) Notes exist only in this browser on this one device; clearing browser data permanently deletes them with no recovery. This lack of backup, sync, and recovery is a knowingly accepted limitation of the product.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Create a plain-text note, Edit an existing note, Delete a note, Single flat list of notes, newest-edited first, Type-to-filter search across all note text, Notes kept in the browser on one device, with no cloud backup or sync, Responsive web app for modern browsers, with no native mobile or desktop app, No login or accounts — open the app and start writing, Free to use, with no payments or billing

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Flask | — |
| cloud | AWS | The app is just static files served to one person's browser, so it needs only cheap, reliable hosting that handles the occasional visit. AWS does this comfortably and is the platform standard; for a free single-user notes tool its cost here should be minimal since there is no traffic, no accounts and no data to store server-side. |
| database | PostgreSQL | This is the platform's standard database, but your notes deliberately never reach it: you confirmed all notes live in the browser's local storage with no server-side account or backup. It is provisioned as the default and effectively sits idle for this product unless you later decide you do want cloud backup or sync, which you explicitly ruled out for now. |
| frontend | Next.js | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Create, edit, and delete plain-text notes

Full note lifecycle (create, edit, delete) for a single private user keeping plain-text notes in the browser. No titles, tags, formatting, images, or attachments — plain text only.

### US-001: Create a new plain-text note

**Priority:** critical

> As a personal notes user, I want to create a new plain-text note and type its content, so that I can quickly capture a thought without any setup or login.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I have opened the app | I choose to create a new note and type some text | a new note containing that text is added and saved, with no title, tag, or folder required |
| AC-002 | I am creating a note | I type plain text including line breaks | the text is stored as plain text only, with no rich formatting, images, or attachments available |
| AC-003 | I have created a note and left it empty with no text | I move away from it | the app does not retain a blank note in the list |

### US-002: Edit an existing note

**Priority:** critical

> As a personal notes user, I want to open an existing note and change its text, so that I can keep my notes up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have at least one saved note | I open that note and change its text | the updated text is saved and shown when I view the note again |
| AC-005 | I have edited a note's text | the change is saved | the note's most-recently-edited time is updated to the current time |

### US-003: Delete a note

**Priority:** high

> As a personal notes user, I want to delete a note I no longer want, so that I can remove clutter from my list.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I have at least one saved note | I delete that note | the note is removed from the list and is no longer stored |
| AC-007 | I have deleted a note | I view the list again | the deleted note does not reappear |

## EPIC-002: View and search the notes list

A single flat list of notes ordered by most recently edited (newest first), with a type-to-filter search that performs a plain substring/keyword match across all note text. No titles, tags, or folders.

### US-004: View notes as a single recency-ordered flat list

**Priority:** critical

> As a personal notes user, I want to see all my notes in one flat list with the most recently edited first, so that my latest work is easy to find without organising into folders.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I have several saved notes | I open the app | all notes appear in a single flat list ordered by most recently edited, newest first |
| AC-009 | I edit an existing note | the change is saved | that note moves to the top of the list as the most recently edited |
| AC-010 | I have no saved notes | I open the app | the list is shown as empty and I am able to create my first note |

### US-005: Type-to-filter search across all note text

**Priority:** high

> As a personal notes user, I want to type search terms and filter the list to notes whose text matches, so that I can find a note quickly across all my notes.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | I have several saved notes | I type text into the search box | the list filters as I type to show only notes whose text contains the typed text as a plain substring/keyword match |
| AC-012 | I have typed a search term that no note matches | the filter is applied | the list shows no notes and indicates there are no matches |
| AC-013 | I have an active search filter | I clear the search box | the full list of notes returns, ordered by most recently edited first |

## EPIC-003: Local, login-free, free responsive web app

The app is a responsive web application for modern browsers with no native mobile or desktop app. Notes are stored only in the browser on one device with no cloud backup or sync; there is no login or account; and the product is free with no payments.

### US-006: Open the app and start writing with no login

**Priority:** critical

> As a personal notes user, I want to open the app and use it immediately without any login or account, so that I can start taking notes with zero friction.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I navigate to the app in a modern browser | the app loads | I can view, create, edit, delete, and search notes without signing in or creating an account |
| AC-015 | I am using the app | I look for payment, billing, or subscription options | none are present and all functionality is free to use |

### US-007: Notes stored locally in the browser on one device

**Priority:** critical

> As a personal notes user, I want my notes to persist in this browser on this device, so that they are still there when I come back, kept private and simple.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I have created notes in this browser | I close and reopen the app in the same browser on the same device | my notes are still present (assumption: notes persist in the browser via IndexedDB/localStorage on this one device, with no server account, cloud backup, or cross-device sync) |
| AC-017 | I use the app on a different device or a different browser | I open it | my notes do not appear there, because notes are stored only in the browser on the device where they were created |
| AC-018 | I clear my browser data for the app | I reopen the app | my notes are gone and cannot be recovered (assumption: this is the accepted 'no backup' behaviour) |

### US-008: Use the app responsively across screen sizes

**Priority:** medium

> As a personal notes user, I want the app to adapt to my screen size in a modern browser, so that I can take notes comfortably on phone or desktop without a native app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I open the app on a small (mobile) screen in a modern browser | the app loads | the list, note editing, and search remain usable with a layout that fits the screen |
| AC-020 | I open the app on a large (desktop) screen in a modern browser | the app loads | the same features are usable with a layout suited to the larger screen (assumption: delivered as a responsive web app only, with no native mobile or desktop app) |
<!-- sdlc:auto:end epics -->
