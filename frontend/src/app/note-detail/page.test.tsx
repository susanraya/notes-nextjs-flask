import { render, screen, fireEvent } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";
import { getActiveNoteId, listNotes, saveNote, setActiveNoteId } from "@/lib/notes";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/note-detail",
}));

beforeEach(() => {
  window.localStorage.clear();
  push.mockClear();
});

describe("Note screen", () => {
  it("[AC-001] lets a new note be typed and saved with no title, tag or folder field", () => {
    render(<Page />);

    const box = screen.getByTestId("note-content-input");
    fireEvent.change(box, { target: { value: "Pick up the keys" } });

    expect(screen.queryByLabelText(/title/i)).toBeNull();
    expect(screen.queryByLabelText(/tag/i)).toBeNull();
    expect(screen.queryByLabelText(/folder/i)).toBeNull();

    const id = getActiveNoteId();
    expect(id).toBeTruthy();
    const all = listNotes();
    expect(all).toHaveLength(1);
    expect(all[0].content).toBe("Pick up the keys");
  });

  it("[AC-002] preserves line breaks and keeps the text plain, with no formatting controls", () => {
    render(<Page />);

    const box = screen.getByTestId("note-content-input");
    const text = "First line\nSecond line\n\nFourth line";
    fireEvent.change(box, { target: { value: text } });

    expect(box).toHaveValue(text);
    const id = getActiveNoteId()!;
    expect(listNotes().find((n) => n.id === id)?.content).toBe(text);

    expect(screen.queryByRole("button", { name: /bold/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /italic/i })).toBeNull();
    expect(screen.queryByLabelText(/attach/i)).toBeNull();
  });

  it("[AC-003] does not keep a note that is left empty when leaving the screen", () => {
    render(<Page />);

    const id = getActiveNoteId()!;
    fireEvent.click(screen.getByTestId("back-to-notes-btn"));

    expect(push).toHaveBeenCalled();
    expect(listNotes().find((n) => n.id === id)).toBeUndefined();
  });

  it("[AC-003] discards an existing note that was typed, then fully erased, on leaving", () => {
    render(<Page />);

    const box = screen.getByTestId("note-content-input");
    fireEvent.change(box, { target: { value: "temporary thought" } });
    expect(listNotes()).toHaveLength(1);

    fireEvent.change(box, { target: { value: "" } });
    fireEvent.click(screen.getByTestId("back-to-notes-btn"));

    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] keeps a note with text when leaving the screen", () => {
    render(<Page />);

    const box = screen.getByTestId("note-content-input");
    fireEvent.change(box, { target: { value: "keep this one" } });
    fireEvent.click(screen.getByTestId("back-to-notes-btn"));

    expect(listNotes()).toHaveLength(1);
    expect(listNotes()[0].content).toBe("keep this one");
  });

  it("opens an existing note set as active by the Notes screen", () => {
    const id = crypto.randomUUID();
    saveNote(id, "Existing content\nwith a line break");
    setActiveNoteId(id);

    render(<Page />);

    expect(screen.getByTestId("note-content-input")).toHaveValue(
      "Existing content\nwith a line break",
    );
  });

  it("[AC-004] saves the changed text of an existing note and shows it again on reopen", () => {
    const id = crypto.randomUUID();
    saveNote(id, "Original text");
    setActiveNoteId(id);

    const { unmount } = render(<Page />);
    const box = screen.getByTestId("note-content-input");
    fireEvent.change(box, { target: { value: "Updated text" } });

    expect(listNotes().find((n) => n.id === id)?.content).toBe("Updated text");
    unmount();

    setActiveNoteId(id);
    render(<Page />);
    expect(screen.getByTestId("note-content-input")).toHaveValue("Updated text");
  });

  it("[AC-005] updates the most-recently-edited time shown when a note's text is changed", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T10:00:00.000Z"));

    const id = crypto.randomUUID();
    saveNote(id, "Original text");
    setActiveNoteId(id);

    render(<Page />);
    const before = screen.getByTestId("note-save-status").textContent;

    vi.setSystemTime(new Date("2024-01-02T12:30:00.000Z"));
    const box = screen.getByTestId("note-content-input");
    fireEvent.change(box, { target: { value: "Updated text" } });

    const after = screen.getByTestId("note-save-status").textContent;
    expect(after).not.toBe(before);

    const storedEditedAt = listNotes().find((n) => n.id === id)?.editedAt;
    expect(storedEditedAt).toBe("2024-01-02T12:30:00.000Z");

    vi.useRealTimers();
  });
});
