// Plain-text note storage and creation logic.
//
// There are no endpoints for this story (US-001): notes live only in this
// browser, in localStorage. A note is never saved with a title, tag or
// folder (AC-001), its content is kept as plain text exactly as typed,
// including line breaks, with no rich formatting (AC-002), and a note left
// empty is never retained (AC-003).

export interface Note {
  id: string;
  content: string;
  createdAt: string;
  editedAt: string;
}

const NOTES_KEY = "notes";
const ACTIVE_NOTE_KEY = "notes:active-id";

function hasStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readRaw(): Note[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n): n is Note =>
        n &&
        typeof n.id === "string" &&
        typeof n.content === "string" &&
        typeof n.createdAt === "string" &&
        typeof n.editedAt === "string",
    );
  } catch {
    return [];
  }
}

function writeRaw(notes: Note[]): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch {
    // Storage unavailable or full: the caller's in-memory state is the
    // source of truth for this render, nothing more we can do here.
  }
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "n-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

/** Every saved note, plain text content only, newest edit first. */
export function listNotes(): Note[] {
  return [...readRaw()].sort((a, b) =>
    a.editedAt === b.editedAt ? 0 : a.editedAt < b.editedAt ? 1 : -1,
  );
}

export function getNote(id: string): Note | undefined {
  return readRaw().find((n) => n.id === id);
}

/**
 * Save `content` as plain text under `id`, with no title, tag or folder
 * (AC-001) and no transformation of its line breaks or formatting (AC-002).
 * An empty (or whitespace-only) note is not written at all, and if it
 * already existed it is removed instead (AC-003): callers that want to
 * discard-on-leave can simply call this once more with the final content.
 */
export function saveNote(id: string, content: string): Note | null {
  const notes = readRaw();
  const now = new Date().toISOString();
  const isEmpty = content.trim().length === 0;
  const existing = notes.find((n) => n.id === id);

  if (isEmpty) {
    if (existing) {
      writeRaw(notes.filter((n) => n.id !== id));
    }
    return null;
  }

  const saved: Note = {
    id,
    content,
    createdAt: existing ? existing.createdAt : now,
    editedAt: now,
  };
  const next = existing ? notes.map((n) => (n.id === id ? saved : n)) : [saved, ...notes];
  writeRaw(next);
  return saved;
}

/** Create a new, as-yet-unsaved note id to type into; nothing is written until it has text. */
export function createDraftId(): string {
  return makeId();
}

/** Remove `id` if, and only if, it has no text left (AC-003). Safe to call on an unsaved draft id. */
export function discardIfEmpty(id: string, content: string): void {
  if (content.trim().length === 0) {
    const notes = readRaw();
    if (notes.some((n) => n.id === id)) {
      writeRaw(notes.filter((n) => n.id !== id));
    }
  }
}

export function deleteNote(id: string): void {
  writeRaw(readRaw().filter((n) => n.id !== id));
}

export function getActiveNoteId(): string | null {
  if (!hasStorage()) return null;
  try {
    return window.localStorage.getItem(ACTIVE_NOTE_KEY);
  } catch {
    return null;
  }
}

export function setActiveNoteId(id: string): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(ACTIVE_NOTE_KEY, id);
  } catch {
    // Nothing to do if storage is unavailable.
  }
}
