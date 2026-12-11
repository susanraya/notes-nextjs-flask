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
import {
  getActiveNoteId,
  setActiveNoteId,
  createDraftId,
  getNote,
  saveNote,
  discardIfEmpty,
  deleteNote,
} from "@/lib/notes";

const { Button, Textarea, Label, Empty } = UI;

const { Check, Trash, ArrowLeft, AlertCircle } = Icons;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function stamp(d) {
  const p = (n) => String(n).padStart(2, "0");
  return (
    d.getDate() +
    " " +
    MONTHS[d.getMonth()] +
    " " +
    d.getFullYear() +
    " at " +
    p(d.getHours()) +
    ":" +
    p(d.getMinutes())
  );
}

function clock(d) {
  const p = (n) => String(n).padStart(2, "0");
  return p(d.getHours()) + ":" + p(d.getMinutes());
}

export default function Screen() {
  const navigate = useNavigate();
  const fg = brand.primaryColor;
  const ink = brand.accentColor;
  const muted = brand.neutralColor;
  const hair = brand.neutralColor + "33";

  const [noteId, setNoteId] = React.useState(null);
  const [content, setContent] = React.useState("");
  const [editedAt, setEditedAt] = React.useState(() => new Date());
  const [confirming, setConfirming] = React.useState(false);
  const [deleted, setDeleted] = React.useState(false);

  const contentRef = React.useRef(content);
  contentRef.current = content;
  const noteIdRef = React.useRef(noteId);
  noteIdRef.current = noteId;

  // Load the note the Notes screen pointed at, or start a fresh, unsaved
  // draft. Nothing is written to storage until there is text (AC-001, AC-003).
  React.useEffect(() => {
    const active = getActiveNoteId();
    if (active) {
      const existing = getNote(active);
      if (existing) {
        setNoteId(active);
        setContent(existing.content);
        setEditedAt(new Date(existing.editedAt));
        return;
      }
    }
    const draft = createDraftId();
    setActiveNoteId(draft);
    setNoteId(draft);
    setContent("");
    setEditedAt(new Date());
  }, []);

  // AC-003: leaving the screen with no text behind never keeps a blank note.
  React.useEffect(() => {
    return () => {
      if (noteIdRef.current) discardIfEmpty(noteIdRef.current, contentRef.current);
    };
  }, []);

  function handleChange(e) {
    const next = e.target.value;
    setContent(next);
    if (!noteId) return;
    // AC-002: the text is stored exactly as typed, including line breaks, as
    // plain text with no rich formatting.
    const saved = saveNote(noteId, next);
    if (saved) setEditedAt(new Date(saved.editedAt));
  }

  function goToList() {
    if (noteId) discardIfEmpty(noteId, content);
    navigate("notes");
  }

  const trimmed = content.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = content.length;
  const isEmpty = trimmed.length === 0;

  const statusText = isEmpty
    ? "Not saved. An empty note is not kept."
    : "Saved to this browser at " + clock(editedAt);

  const focusRing =
    "focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div
      className="min-h-full w-full"
      style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody }}
    >
      <style>{`
        @keyframes nimIn { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }
        .nim-in { animation: nimIn 200ms cubic-bezier(0.4,0,0.2,1) }
        .nim-t { transition: background-color 150ms cubic-bezier(0.4,0,0.2,1), color 150ms cubic-bezier(0.4,0,0.2,1), border-color 150ms cubic-bezier(0.4,0,0.2,1), opacity 100ms cubic-bezier(0.4,0,0.2,1) }
        @media (prefers-reduced-motion: reduce) { .nim-in { animation: none } .nim-t { transition: none } }
      `}</style>

      <div className="mx-auto w-full max-w-[640px] px-5 py-5">
        <header className="mb-5">
          <button
            type="button"
            data-testid="back-to-notes-btn"
            onClick={goToList}
            className={
              "nim-t -ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2.5 text-[14px] hover:opacity-70 " +
              focusRing
            }
            style={{ color: muted, outlineColor: ink }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {isEmpty ? "Leave without keeping this note" : "All notes"}
          </button>

          <h1
            className="mt-2 text-[20px] font-semibold tracking-tight"
            style={{ fontFamily: brand.fontHeading }}
          >
            Note
          </h1>
          <p className="mt-1 text-[14px] tabular-nums" style={{ color: muted }}>
            {isEmpty
              ? "No title, tag or folder is needed to start writing."
              : "Last edited " + stamp(editedAt)}
          </p>
        </header>

        {deleted ? (
          <div className="nim-in">
            <Empty
              title="Note deleted"
              description="It lived only in this browser, so there is nothing left to restore. Your other notes are untouched."
              action={<Button onClick={() => navigate("notes")}>Back to all notes</Button>}
            />
          </div>
        ) : (
          <>
            <section className="rounded-[12px] border" style={{ borderColor: hair }}>
              <div
                className="relative flex items-center justify-between gap-2 border-b px-5 py-2"
                style={{ borderColor: hair }}
              >
                <Label
                  htmlFor="note-text"
                  className="text-[12px] font-normal"
                  style={{ color: muted }}
                >
                  Note text, plain text only
                </Label>
                <span className="text-[12px] tabular-nums" style={{ color: muted }}>
                  {words} words, {chars} characters
                </span>
              </div>

              <Textarea
                id="note-text"
                data-testid="note-content-input"
                value={content}
                onChange={handleChange}
                rows={14}
                spellCheck="true"
                placeholder="Start typing. Line breaks are kept, nothing else is added."
                className={
                  "w-full resize-none rounded-none rounded-b-[12px] border-0 bg-transparent px-5 py-5 text-[16px] leading-[1.6] " +
                  focusRing
                }
                style={{
                  color: ink,
                  outlineColor: ink,
                  outlineOffset: "-2px",
                  fontFamily: brand.fontBody,
                }}
              />
            </section>

            <p
              data-testid="note-save-status"
              className="mt-2 flex items-center gap-1.5 text-[12px] tabular-nums"
              style={{ color: muted }}
              aria-live="polite"
            >
              {!isEmpty ? <Check size={12} aria-hidden="true" /> : null}
              {statusText}
            </p>

            {isEmpty ? (
              <p className="nim-in mt-2 text-[12px] leading-[1.5]" style={{ color: muted }}>
                This note is empty. If you leave it that way, it is not kept in the list.
              </p>
            ) : null}

            <div className="my-5" style={{ borderTop: "1px solid " + hair }} />

            {confirming ? (
              <div
                className="nim-in rounded-[12px] border px-5 py-4"
                style={{ borderColor: ink }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setConfirming(false);
                }}
              >
                <h2 className="text-[16px] font-semibold">Delete this note?</h2>
                <p className="mt-1 text-[14px] leading-[1.5]" style={{ color: muted }}>
                  It is stored only in this browser on this device, with no backup, so it cannot be
                  brought back.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    autoFocus
                    data-testid="confirm-delete-btn"
                    className={focusRing}
                    style={{
                      backgroundColor: ink,
                      color: brand.backgroundColor,
                      outlineColor: ink,
                    }}
                    onClick={() => {
                      if (noteId) deleteNote(noteId);
                      setConfirming(false);
                      setDeleted(true);
                    }}
                  >
                    <Trash size={14} aria-hidden="true" /> Delete permanently
                  </Button>
                  <Button
                    variant="secondary"
                    className={focusRing}
                    style={{ outlineColor: ink }}
                    onClick={() => setConfirming(false)}
                  >
                    Keep note
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  data-testid="delete-note-btn"
                  onClick={() => setConfirming(true)}
                  className={
                    "nim-t inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-[14px] hover:opacity-70 " +
                    focusRing
                  }
                  style={{ borderColor: hair, color: ink, outlineColor: ink }}
                >
                  <Trash size={14} aria-hidden="true" /> Delete note
                </button>
                <span className="text-[12px]" style={{ color: muted }}>
                  Changes save as you type.
                </span>
              </div>
            )}
          </>
        )}

        <footer className="mt-5 pt-5" style={{ borderTop: "1px solid " + hair }}>
          <p className="text-[12px] leading-[1.5]" style={{ color: muted }}>
            Every note is kept in this browser on this device. No account, no sync, no backup.
            Clearing your browser data clears the notes with it.
          </p>
        </footer>
      </div>
    </div>
  );
}
