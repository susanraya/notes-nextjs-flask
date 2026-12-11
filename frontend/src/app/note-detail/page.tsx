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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Textarea, Label, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, Trash, ArrowLeft, AlertCircle } = Icons;

const PRODUCT = "notes nextjs flask";

const NOTE = {
  id: "n-1211-04",
  content:
    "Flat viewing, Rua da Alegria 42, Saturday 11:00.\nAsk about the boiler, the parking space and whether the deposit is one month or two.\n\nBring: passport copy, last two payslips, NIF number.\n\nMira's swimming moves to Thursday 17:30 from January. Tell Ana so she can swap the pickup.",
  created_at: "2026-12-09T09:14:00",
  edited_at: "2026-12-11T14:02:00",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function stamp(d) {
  const p = (n) => String(n).padStart(2, "0");
  return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() + " at " + p(d.getHours()) + ":" + p(d.getMinutes());
}

function clock(d) {
  const p = (n) => String(n).padStart(2, "0");
  return p(d.getHours()) + ":" + p(d.getMinutes());
}

const PREVIEWS = [
  { key: "ready", label: "Writing" },
  { key: "loading", label: "Opening" },
  { key: "error", label: "Storage full" },
  { key: "blocked", label: "Storage blocked" },
];

export default function Screen() {
  const navigate = useNavigate();
  const fg = brand.primaryColor;
  const ink = brand.accentColor;
  const muted = brand.neutralColor;
  const hair = brand.neutralColor + "33";

  const [content, setContent] = React.useState(NOTE.content);
  const [editedAt, setEditedAt] = React.useState(new Date(NOTE.edited_at));
  const [save, setSave] = React.useState("saved"); // saved | saving | error | blocked
  const [mode, setMode] = React.useState("ready"); // ready | loading | error | blocked
  const [confirming, setConfirming] = React.useState(false);
  const [deleted, setDeleted] = React.useState(false);

  React.useEffect(() => {
    if (save !== "saving") return;
    const t = setTimeout(() => {
      if (mode === "error") {
        setSave("error");
        return;
      }
      setSave("saved");
      setEditedAt(new Date());
    }, 650);
    return () => clearTimeout(t);
  }, [save, content, mode]);

  function handleChange(e) {
    setContent(e.target.value);
    if (mode === "blocked") {
      setSave("blocked");
      return;
    }
    setSave("saving");
  }

  function preview(key) {
    setConfirming(false);
    setDeleted(false);
    setMode(key);
    if (key === "ready") setSave("saved");
    if (key === "error") setSave("error");
    if (key === "blocked") setSave("blocked");
  }

  const trimmed = content.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = content.length;
  const isEmpty = trimmed.length === 0;

  const statusText =
    save === "saving"
      ? "Saving to this browser"
      : save === "error"
      ? "Not saved. Your text is still on screen."
      : save === "blocked"
      ? "Nothing is being saved while storage is blocked."
      : "Saved to this browser at " + clock(editedAt);

  const focusRing =
    "focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div
      className="min-h-full w-full"
      style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody }}
    >
      <style>{`
        @keyframes nimSweep { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        @keyframes nimIn { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }
        .nim-sweep { transform-origin: left; animation: nimSweep 650ms cubic-bezier(0.4,0,0.2,1) }
        .nim-in { animation: nimIn 200ms cubic-bezier(0.4,0,0.2,1) }
        .nim-t { transition: background-color 150ms cubic-bezier(0.4,0,0.2,1), color 150ms cubic-bezier(0.4,0,0.2,1), border-color 150ms cubic-bezier(0.4,0,0.2,1), opacity 100ms cubic-bezier(0.4,0,0.2,1) }
        @media (prefers-reduced-motion: reduce) { .nim-sweep, .nim-in { animation: none } .nim-t { transition: none } }
      `}</style>

      <div className="mx-auto w-full max-w-[640px] px-5 py-5">
        <header className="mb-5">
          <button
            type="button"
            onClick={() => navigate("notes")}
            className={"nim-t -ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2.5 text-[14px] hover:opacity-70 " + focusRing}
            style={{ color: muted, outlineColor: ink }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {isEmpty ? "Leave without keeping this note" : "All notes"}
          </button>

          <h1 className="mt-2 text-[20px] font-semibold tracking-tight" style={{ fontFamily: brand.fontHeading }}>
            Note
          </h1>
          <p className="mt-1 text-[14px] tabular-nums" style={{ color: muted }}>
            {mode === "loading"
              ? "Reading this note from the browser"
              : "Last edited " + stamp(editedAt) + ". Started 9 Dec 2026."}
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
        ) : mode === "loading" ? (
          <section aria-busy="true" aria-label="Opening note" className="rounded-[12px] border" style={{ borderColor: hair }}>
            <div className="flex items-center justify-between border-b px-5 py-2" style={{ borderColor: hair }}>
              <div className="h-[12px] w-20 animate-pulse rounded-full" style={{ backgroundColor: hair }} />
              <div className="h-[12px] w-28 animate-pulse rounded-full" style={{ backgroundColor: hair }} />
            </div>
            <div className="space-y-2 px-5 py-5">
              {[92, 76, 84, 40, 88, 64].map((w, i) => (
                <div
                  key={i}
                  className="h-[16px] animate-pulse rounded-full"
                  style={{ backgroundColor: hair, width: w + "%" }}
                />
              ))}
            </div>
          </section>
        ) : (
          <>
            {mode === "blocked" ? (
              <div
                className="nim-in mb-5 flex gap-2 rounded-[12px] border px-5 py-4 text-[14px] leading-[1.5]"
                style={{ borderColor: ink, color: ink }}
                role="status"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  <span className="font-semibold">Storage is blocked for this site.</span> Only you can change that, in your
                  browser settings: allow site data for this page, then reload. Until then you can keep typing, but nothing is
                  written to this device.
                </p>
              </div>
            ) : null}

            <section className="rounded-[12px] border" style={{ borderColor: save === "error" ? ink : hair }}>
              <div className="relative flex items-center justify-between gap-2 border-b px-5 py-2" style={{ borderColor: hair }}>
                <Label htmlFor="note-text" className="text-[12px] font-normal" style={{ color: muted }}>
                  Note text, plain text only
                </Label>
                <span className="text-[12px] tabular-nums" style={{ color: muted }}>
                  {words} words, {chars} characters
                </span>
                {save === "saving" ? (
                  <span
                    aria-hidden="true"
                    className="nim-sweep absolute bottom-[-1px] left-0 h-[1px] w-full"
                    style={{ backgroundColor: ink }}
                  />
                ) : null}
              </div>

              <Textarea
                id="note-text"
                value={content}
                onChange={handleChange}
                rows={14}
                spellCheck="true"
                placeholder="Start typing. Line breaks are kept, nothing else is added."
                className={"w-full resize-none rounded-none rounded-b-[12px] border-0 bg-transparent px-5 py-5 text-[16px] leading-[1.6] " + focusRing}
                style={{ color: ink, outlineColor: ink, outlineOffset: "-2px", fontFamily: brand.fontBody }}
              />
            </section>

            <p
              className="mt-2 flex items-center gap-1.5 text-[12px] tabular-nums"
              style={{ color: save === "error" ? ink : muted }}
              aria-live="polite"
            >
              {save === "saved" ? <Check size={12} aria-hidden="true" /> : null}
              {save === "error" ? <AlertCircle size={12} aria-hidden="true" /> : null}
              {statusText}
            </p>

            {save === "error" ? (
              <div
                className="nim-in mt-2 rounded-[12px] border px-5 py-4 text-[14px] leading-[1.5]"
                style={{ borderColor: ink, color: ink }}
                role="alert"
              >
                <p>
                  This browser refused to write the note: the space it gives this site is full. Nothing you typed is lost, it is
                  still in the box above. Delete a few long notes or clear space, then save again.
                </p>
                <Button
                  size="sm"
                  className={"mt-2 " + focusRing}
                  style={{ outlineColor: ink }}
                  onClick={() => {
                    setMode("ready");
                    setSave("saving");
                  }}
                >
                  Save again
                </Button>
              </div>
            ) : null}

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
                  It is stored only in this browser on this device, with no backup, so it cannot be brought back.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    autoFocus
                    className={focusRing}
                    style={{ backgroundColor: ink, color: brand.backgroundColor, outlineColor: ink }}
                    onClick={() => {
                      setConfirming(false);
                      setDeleted(true);
                    }}
                  >
                    <Trash size={14} aria-hidden="true" /> Delete permanently
                  </Button>
                  <Button variant="secondary" className={focusRing} style={{ outlineColor: ink }} onClick={() => setConfirming(false)}>
                    Keep note
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  className={"nim-t inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-[14px] hover:opacity-70 " + focusRing}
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
            {PRODUCT} keeps every note in this browser on this device. No account, no sync, no backup. Clearing your browser data
            clears the notes with it.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[12px]" style={{ color: muted }}>
              Preview state:
            </span>
            {PREVIEWS.map((p) => {
              const on = mode === p.key && !deleted;
              return (
                <button
                  key={p.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => preview(p.key)}
                  className={"nim-t rounded-full border px-3 py-1 text-[12px] " + focusRing}
                  style={{
                    borderColor: on ? ink : hair,
                    backgroundColor: on ? ink : "transparent",
                    color: on ? brand.backgroundColor : muted,
                    outlineColor: ink,
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </footer>
      </div>
    </div>
  );
}
