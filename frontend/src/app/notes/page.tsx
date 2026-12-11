// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
"use client";
// Generated screens hold state and handle events, which a server component
// cannot do. Next.js renders on the server unless a module says otherwise.

/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm } from "@/blocks";
import { listNotes, saveNote, createDraftId, setActiveNoteId } from "@/lib/notes";

const { Button, Input, Label, Empty } = UI;

const { Plus, Search, X, AlertCircle, CheckCircle } = Icons;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function pad(n) {
  return String(n).padStart(2, "0");
}

function clockOf(d) {
  return pad(d.getHours()) + ":" + pad(d.getMinutes());
}

function when(iso) {
  const d = new Date(iso);
  const now = new Date();
  const mins = (now - d) / 60000;
  if (mins < 1) return "just now";
  if (mins < 60) return Math.round(mins) + " min ago";
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((today - day) / 86400000);
  if (days <= 0) return "Today " + clockOf(d);
  if (days === 1) return "Yesterday " + clockOf(d);
  if (days < 7) return DAYS[d.getDay()] + " " + clockOf(d);
  return d.getDate() + " " + MONTHS[d.getMonth()];
}

function splitNote(content) {
  const lines = content.split("\n");
  return {
    head: lines[0],
    rest: lines.slice(1).join(" ").trim(),
  };
}

export default function Screen() {
  const navigate = useNavigate();
  const line = brand.neutralColor + "33";
  const tint = brand.neutralColor + "14";

  const [notes, setNotes] = React.useState([]);
  const [query, setQuery] = React.useState("");
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [composerKey, setComposerKey] = React.useState(0);
  const [justAdded, setJustAdded] = React.useState(null);
  const [saved, setSaved] = React.useState(null);

  React.useEffect(() => {
    setNotes(listNotes());
  }, []);

  const q = query.trim().toLowerCase();
  const visible = q ? notes.filter((n) => n.content.toLowerCase().includes(q)) : notes;

  function mark(text) {
    if (!q) return text;
    const lower = text.toLowerCase();
    const out = [];
    let i = 0;
    let k = 0;
    while (i <= text.length) {
      const at = lower.indexOf(q, i);
      if (at === -1) {
        out.push(text.slice(i));
        break;
      }
      if (at > i) out.push(text.slice(i, at));
      out.push(
        <mark
          key={k++}
          className="rounded-full px-1"
          style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }}
        >
          {text.slice(at, at + q.length)}
        </mark>,
      );
      i = at + q.length;
    }
    return out;
  }

  function createNote(values) {
    // AC-001: no title, tag or folder is required or collected, just the text.
    // AC-003: a blank submission is never added to the list.
    const content = String(values && values.content ? values.content : "");
    const id = createDraftId();
    const note = saveNote(id, content);
    if (!note) return;
    setNotes(listNotes());
    setJustAdded(note.id);
    setSaved(splitNote(note.content).head);
    setQuery("");
    setComposerOpen(false);
    setComposerKey(composerKey + 1);
  }

  function openNote(id) {
    setActiveNoteId(id);
    navigate("note-detail");
  }

  const btnFocus = {
    outlineColor: brand.primaryColor,
  };

  return (
    <div
      className="mx-auto w-full max-w-[640px] px-5 py-5"
      style={{
        backgroundColor: brand.backgroundColor,
        color: brand.accentColor,
        fontFamily: brand.fontBody,
      }}
    >
      <style>{`
        @keyframes nimIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .nim-in { animation: nimIn 200ms cubic-bezier(0.4,0,0.2,1); }
        @media (prefers-reduced-motion: reduce) { .nim-in { animation: none; } }
      `}</style>

      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1
            className="text-[20px] font-semibold tracking-tight"
            style={{ fontFamily: brand.fontHeading }}
          >
            Notes
          </h1>
          <p className="mt-1 text-[14px]" style={{ color: brand.neutralColor }}>
            Everything you have written on this device, newest change first.
          </p>
        </div>
        <Button
          data-testid="new-note-btn"
          onClick={() => {
            setComposerOpen(true);
            setSaved(null);
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor, ...btnFocus }}
        >
          <Plus size={16} aria-hidden="true" />
          New note
        </Button>
      </header>

      {composerOpen && (
        <section
          className="nim-in mt-5 rounded-[12px] border p-5"
          style={{ borderColor: line }}
          aria-label="New note"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="text-[16px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
              New note
            </h2>
            <Button
              onClick={() => {
                setComposerOpen(false);
                setComposerKey(composerKey + 1);
              }}
              className="min-h-[44px] rounded-[12px] border px-5 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: brand.backgroundColor,
                color: brand.accentColor,
                borderColor: line,
                ...btnFocus,
              }}
            >
              Discard
            </Button>
          </div>
          <p className="mb-2 text-[12px]" style={{ color: brand.neutralColor }}>
            Plain text with line breaks. No title needed, and a note with nothing in it is not kept.
          </p>
          <DataForm
            key={composerKey}
            fields={[
              {
                key: "content",
                label: "Note text",
                type: "textarea",
                required: true,
                placeholder: "Write whatever is in your head.",
              },
            ]}
            submitLabel="Save note"
            successMessage="Saved on this device."
            onSubmit={createNote}
          />
        </section>
      )}

      {saved && (
        <div
          role="status"
          data-testid="note-saved-banner"
          className="nim-in mt-5 flex items-start justify-between gap-2 rounded-[12px] border p-2.5"
          style={{ borderColor: line, backgroundColor: tint }}
        >
          <p className="flex items-start gap-2 text-[14px]">
            <CheckCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span>
              Saved. “{saved.length > 44 ? saved.slice(0, 44) + "..." : saved}” is at the top of the
              list.
            </span>
          </p>
          <button
            type="button"
            onClick={() => setSaved(null)}
            aria-label="Dismiss the saved message"
            className="-m-1 flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={btnFocus}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="mt-5">
        <Label
          htmlFor="note-search"
          className="mb-1.5 block text-[12px] font-medium"
          style={{ color: brand.neutralColor }}
        >
          Search every note
        </Label>
        <div className="relative">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
            style={{ color: brand.neutralColor }}
          />
          <Input
            id="note-search"
            data-testid="note-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
            placeholder="Search your notes"
            className="h-11 w-full rounded-[12px] border pl-9 pr-11 text-[16px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: line,
              color: brand.accentColor,
              backgroundColor: brand.backgroundColor,
              ...btnFocus,
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear the search"
              className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={btnFocus}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        <p
          aria-live="polite"
          className="mt-1.5 text-[12px] [font-variant-numeric:tabular-nums]"
          style={{ color: brand.neutralColor }}
        >
          {q
            ? visible.length + " of " + notes.length + " notes contain “" + query.trim() + "”"
            : notes.length + " notes, newest change first"}
        </p>
      </div>

      <section className="mt-5" aria-label="Your notes">
        <h2 className="sr-only">Note list</h2>

        {visible.length > 0 && (
          <ul
            data-testid="notes-list"
            className="overflow-hidden rounded-[12px] border"
            style={{ borderColor: line }}
          >
            {visible.map((note) => {
              const parts = splitNote(note.content);
              return (
                <li
                  key={note.id}
                  data-testid="note-list-item"
                  className={"border-t first:border-t-0 " + (note.id === justAdded ? "nim-in" : "")}
                  style={{ borderColor: line }}
                >
                  <button
                    type="button"
                    onClick={() => openNote(note.id)}
                    className="flex w-full items-start justify-between gap-5 px-5 py-2.5 text-left transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[color:var(--nim-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2"
                    style={{ "--nim-hover": tint, ...btnFocus }}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[16px] leading-6">
                        {mark(parts.head)}
                      </span>
                      {parts.rest && (
                        <span
                          className="mt-1 block truncate text-[14px] leading-5"
                          style={{ color: brand.neutralColor }}
                        >
                          {mark(parts.rest)}
                        </span>
                      )}
                    </span>
                    <span
                      className="shrink-0 whitespace-nowrap pt-1 text-[12px] [font-variant-numeric:tabular-nums]"
                      style={{ color: brand.neutralColor }}
                    >
                      {when(note.editedAt)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {visible.length === 0 && q && (
          <div className="rounded-[12px] border p-5" style={{ borderColor: line }}>
            <Empty
              title={"Nothing written mentions “" + query.trim() + "”"}
              description="Search reads the whole text of every note, so a shorter word usually finds it. Clear the search to get the full list back."
              action={
                <Button
                  onClick={() => setQuery("")}
                  className="min-h-[44px] rounded-[12px] px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: brand.primaryColor,
                    color: brand.backgroundColor,
                    ...btnFocus,
                  }}
                >
                  Clear the search
                </Button>
              }
            />
          </div>
        )}

        {notes.length === 0 && !q && (
          <div
            data-testid="notes-empty"
            className="rounded-[12px] border p-5"
            style={{ borderColor: line }}
          >
            <Empty
              title="Nothing written yet"
              description="Notes you write stay in this browser on this device. Start with the thought you are trying not to lose."
              action={
                <Button
                  onClick={() => setComposerOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: brand.primaryColor,
                    color: brand.backgroundColor,
                    ...btnFocus,
                  }}
                >
                  <Plus size={16} aria-hidden="true" />
                  Write the first note
                </Button>
              }
            />
          </div>
        )}
      </section>

      <footer className="mt-5 border-t pt-5" style={{ borderColor: line }}>
        <p className="max-w-[380px] text-[12px] leading-5" style={{ color: brand.neutralColor }}>
          Kept in this browser on this device. No account, no copy anywhere else. Clearing your
          browser data removes these notes for good.
        </p>
      </footer>
    </div>
  );
}
