import { render, screen, fireEvent, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Page from "./page";
import { saveNote, createDraftId } from "@/lib/notes";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {} }),
  usePathname: () => "/notes",
}));

beforeEach(() => {
  window.localStorage.clear();
});

describe("Notes screen", () => {
  it("[AC-001] shows a newly created note in the list after saving it with just its text", async () => {
    render(<Page />);

    expect(screen.getByTestId("notes-empty")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("new-note-btn"));
    const textarea = screen.getByLabelText(/note text/i);
    fireEvent.change(textarea, { target: { value: "Remember the dentist" } });
    fireEvent.click(screen.getByRole("button", { name: /save note/i }));

    const list = await screen.findByTestId("notes-list");
    expect(within(list).getByText(/Remember the dentist/)).toBeInTheDocument();
  });

  it("[AC-001] the new note form has no title, tag or folder field", () => {
    render(<Page />);
    fireEvent.click(screen.getByTestId("new-note-btn"));

    expect(screen.queryByLabelText(/title/i)).toBeNull();
    expect(screen.queryByLabelText(/tag/i)).toBeNull();
    expect(screen.queryByLabelText(/folder/i)).toBeNull();
  });

  it("[AC-003] never lists a note that was saved empty", () => {
    const id = createDraftId();
    saveNote(id, ""); // not persisted, mirrors a note left blank

    render(<Page />);

    expect(screen.getByTestId("notes-empty")).toBeInTheDocument();
    expect(screen.queryByTestId("notes-list")).toBeNull();
  });

  it("[AC-003] reflects that an existing saved note with text is listed", () => {
    saveNote(createDraftId(), "A real note");

    render(<Page />);

    const list = screen.getByTestId("notes-list");
    expect(within(list).getByText(/A real note/)).toBeInTheDocument();
    expect(screen.queryByTestId("notes-empty")).toBeNull();
  });
});
