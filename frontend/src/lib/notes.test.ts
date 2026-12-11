import { beforeEach, describe, expect, it } from "vitest";

import { createDraftId, deleteNote, discardIfEmpty, getNote, listNotes, saveNote } from "./notes";

beforeEach(() => {
  window.localStorage.clear();
});

describe("notes storage", () => {
  it("[AC-001] saves a new note with just its text, with no title, tag or folder required", () => {
    const id = createDraftId();
    const saved = saveNote(id, "Buy milk");

    expect(saved).not.toBeNull();
    expect(saved).toMatchObject({ id, content: "Buy milk" });
    expect(Object.keys(saved!).sort()).toEqual(["content", "createdAt", "editedAt", "id"]);

    const all = listNotes();
    expect(all).toHaveLength(1);
    expect(all[0].content).toBe("Buy milk");
  });

  it("[AC-001] adds the note to the saved list so it can be found again", () => {
    const id = createDraftId();
    saveNote(id, "First note");

    expect(listNotes().map((n) => n.id)).toContain(id);
    expect(getNote(id)?.content).toBe("First note");
  });

  it("[AC-002] stores plain text exactly as typed, including line breaks", () => {
    const id = createDraftId();
    const text = "Line one\nLine two\n\nLine four";
    const saved = saveNote(id, text);

    expect(saved?.content).toBe(text);
    expect(getNote(id)?.content).toBe(text);
  });

  it("[AC-002] keeps the content a plain string with no markup or attachment fields", () => {
    const id = createDraftId();
    const saved = saveNote(id, "<b>not bold</b> just text");

    expect(saved?.content).toBe("<b>not bold</b> just text");
    expect(saved).not.toHaveProperty("html");
    expect(saved).not.toHaveProperty("attachments");
  });

  it("[AC-003] does not save a note that is left empty", () => {
    const id = createDraftId();
    const saved = saveNote(id, "");

    expect(saved).toBeNull();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] does not save a note that is only whitespace", () => {
    const id = createDraftId();
    const saved = saveNote(id, "   \n  \n ");

    expect(saved).toBeNull();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] removes a note that becomes empty again after it was saved", () => {
    const id = createDraftId();
    saveNote(id, "Something");
    expect(listNotes()).toHaveLength(1);

    const result = saveNote(id, "");
    expect(result).toBeNull();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] discardIfEmpty removes a blank draft when leaving the note", () => {
    const id = createDraftId();
    saveNote(id, "Temporary");
    discardIfEmpty(id, "");

    expect(getNote(id)).toBeUndefined();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] discardIfEmpty leaves a note with text untouched", () => {
    const id = createDraftId();
    saveNote(id, "Keep me");
    discardIfEmpty(id, "Keep me");

    expect(getNote(id)?.content).toBe("Keep me");
  });

  it("[AC-003] discardIfEmpty is a no-op for a draft that was never saved", () => {
    const id = createDraftId();
    expect(() => discardIfEmpty(id, "")).not.toThrow();
    expect(listNotes()).toHaveLength(0);
  });

  it("deleteNote removes a saved note", () => {
    const id = createDraftId();
    saveNote(id, "Gone soon");
    deleteNote(id);

    expect(getNote(id)).toBeUndefined();
  });

  it("lists notes newest edit first", () => {
    const a = createDraftId();
    saveNote(a, "First");
    const b = createDraftId();
    saveNote(b, "Second");

    const all = listNotes();
    expect(all[0].id).toBe(b);
    expect(all[1].id).toBe(a);
  });
});
