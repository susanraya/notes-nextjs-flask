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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Search, X, AlertCircle, CheckCircle } = Icons;

const NOW = new Date("2026-12-11T10:24:00");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const SEED_NOTES = [
  {
    id: "n-241",
    content:
      "Kimchi fried rice\nDay-old rice only, 2 tbsp of the kimchi juice, sesame oil goes in last off the heat.",
    created_at: "2026-12-09T20:02:00",
    edited_at: "2026-12-11T09:12:00",
  },
  {
    id: "n-240",
    content:
      "Ask the letting agent two things: when the boiler service is actually booked, and whether the shed stays with the flat.",
    created_at: "2026-12-11T08:03:00",
    edited_at: "2026-12-11T08:03:00",
  },
  {
    id: "n-239",
    content:
      "Rina's birthday is Saturday the 20th. She said no gifts.\nIgnore that. The green enamel pan from the stall on Dale Street.",
    created_at: "2026-12-10T21:38:00",
    edited_at: "2026-12-10T21:40:00",
  },
  {
    id: "n-238",
    content:
      "5k Tuesday 27:41. Thursday 26:58, left calf tight on the climb back up Oak Road. Walk the first ten minutes next time.",
    created_at: "2026-12-10T07:15:00",
    edited_at: "2026-12-10T07:15:00",
  },
  {
    id: "n-237",
    content:
      "Library list: the Hilary Mantel essays, the Tokarczuk one Dan kept talking about, Bluets, anything by Annie Ernaux.",
    created_at: "2026-12-08T19:02:00",
    edited_at: "2026-12-08T19:02:00",
  },
  {
    id: "n-236",
    content:
      "Desk is 142 x 68, fits under the window. Needs 90cm clear behind for the cable tray, so the radiator shelf has to come off.",
    created_at: "2026-12-07T15:19:00",
    edited_at: "2026-12-07T15:26:00",
  },
  {
    id: "n-235",
    content:
      "Mum on the phone: knee appointment moved to 7 Jan, Tomas is back in Lisbon in March, and she wants the kimchi recipe written down.",
    created_at: "2026-12-05T18:11:00",
    edited_at: "2026-12-05T18:11:00",
  },
  {
    id: "n-234",
    content:
      "Things to stop doing in meetings: filling the silence, answering the question I wish they had asked, apologising before I start.",
    created_at: "2026-11-29T11:44:00",
    edited_at: "2026-11-29T11:48:00",
  },
];

function pad(n) {
  return String(n).padStart(2, "0");
}

function clockOf(d) {
  return pad(d.getHours()) + ":" + pad(d.getMinutes());
}

function when(iso) {
  const d = new Date(iso);
  const mins = (NOW - d) / 60000;
  if (mins < 1) return "just now";
  if (mins < 60) return Math.round(mins) + " min ago";
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const today = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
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

  const [notes, setNotes] = React.useState(SEED_NOTES);
  const [query, setQuery] = React.useState("");
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [composerKey, setComposerKey] = React.useState(0);
  const [justAdded, setJustAdded] = React.useState(null);
  const [saved, setSaved] = React.useState(null);
  const [listState, setListState] = React.useState("ready");
  const [readAt, setReadAt] = React.useState("10:24");
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const sorted = [...notes].sort((a, b) => (a.edited_at < b.edited_at ? 1 : -1));
  const q = query.trim().toLowerCase();
  const visible = q ? sorted.filter((n) => n.content.toLowerCase().includes(q)) : sorted;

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
        </mark>
      );
      i = at + q.length;
    }
    return out;
  }

  function createNote(values) {
    const content = String(values && values.content ? values.content : "").trim();
    if (!content) return;
    const now = new Date().toISOString();
    const id = "n-" + (242 + notes.length - SEED_NOTES.length);
    setNotes([{ id, content, created_at: now, edited_at: now }, ...notes]);
    setJustAdded(id);
    setSaved(splitNote(content).head);
    setQuery("");
    setComposerOpen(false);
    setComposerKey(composerKey + 1);
  }

  function reread() {
    setListState("loading");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setListState("ready");
      setReadAt(clockOf(new Date()));
    }, 600);
  }

  const btnFocus = {
    outlineColor: brand.primaryColor,
  };

  return (
    <div
      className="mx-auto w-full max-w-[640px] px-5 py-5"
      style={{ backgroundColor: brand.backgroundColor, color: brand.accentColor, fontFamily: brand.fontBody }}
    >
      <style>{`
        @keyframes nimIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .nim-in { animation: nimIn 200ms cubic-bezier(0.4,0,0.2,1); }
        @media (prefers-reduced-motion: reduce) { .nim-in { animation: none; } }
      `}</style>

      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight" style={{ fontFamily: brand.fontHeading }}>
            Notes
          </h1>
          <p className="mt-1 text-[14px]" style={{ color: brand.neutralColor }}>
            Everything you have written on this device, newest change first.
          </p>
        </div>
        <Button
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
              style={{ backgroundColor: brand.backgroundColor, color: brand.accentColor, borderColor: line, ...btnFocus }}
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
          className="nim-in mt-5 flex items-start justify-between gap-2 rounded-[12px] border p-2.5"
          style={{ borderColor: line, backgroundColor: tint }}
        >
          <p className="flex items-start gap-2 text-[14px]">
            <CheckCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span>
              Saved. “{saved.length > 44 ? saved.slice(0, 44) + "..." : saved}” is at the top of the list.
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
        <Label htmlFor="note-search" className="mb-1.5 block text-[12px] font-medium" style={{ color: brand.neutralColor }}>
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
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
            placeholder="kimchi, boiler, Rina"
            className="h-11 w-full rounded-[12px] border pl-9 pr-11 text-[16px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ borderColor: line, color: brand.accentColor, backgroundColor: brand.backgroundColor, ...btnFocus }}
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
          {listState === "loading"
            ? "Reading this browser..."
            : q
            ? visible.length + " of " + notes.length + " notes contain “" + query.trim() + "”"
            : notes.length + " notes, newest change first"}
        </p>
      </div>

      <section className="mt-5" aria-label="Your notes">
        <h2 className="sr-only">Note list</h2>

        {listState === "error" && (
          <div className="rounded-[12px] border p-5" style={{ borderColor: line }}>
            <p className="flex items-center gap-2 text-[16px] font-medium">
              <AlertCircle size={16} aria-hidden="true" />
              This browser would not open the notes store
            </p>
            <p className="mt-2 text-[14px]" style={{ color: brand.neutralColor }}>
              Private windows and blocked site data stop the app reading what is on this device. Nothing was
              written over, so try reading it again.
            </p>
            <Button
              onClick={reread}
              className="mt-5 min-h-[44px] rounded-[12px] px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor, ...btnFocus }}
            >
              Read this device again
            </Button>
          </div>
        )}

        {listState === "loading" && (
          <div className="rounded-[12px] border" style={{ borderColor: line }} aria-busy="true">
            <span className="sr-only">Opening your notes</span>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-start justify-between gap-5 border-t px-5 py-2.5 first:border-t-0"
                style={{ borderColor: line }}
              >
                <div className="w-full space-y-1.5">
                  <div className="h-4 rounded-full" style={{ backgroundColor: tint, width: i % 2 ? "58%" : "76%" }} />
                  <div className="h-3 rounded-full" style={{ backgroundColor: tint, width: i % 2 ? "40%" : "32%" }} />
                </div>
                <div className="h-3 w-16 shrink-0 rounded-full" style={{ backgroundColor: tint }} />
              </div>
            ))}
          </div>
        )}

        {listState === "ready" && visible.length > 0 && (
          <ul className="overflow-hidden rounded-[12px] border" style={{ borderColor: line }}>
            {visible.map((note) => {
              const parts = splitNote(note.content);
              return (
                <li
                  key={note.id}
                  className={"border-t first:border-t-0 " + (note.id === justAdded ? "nim-in" : "")}
                  style={{ borderColor: line }}
                >
                  <button
                    type="button"
                    onClick={() => navigate("note-detail")}
                    className="flex w-full items-start justify-between gap-5 px-5 py-2.5 text-left transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[color:var(--nim-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2"
                    style={{ "--nim-hover": tint, ...btnFocus }}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[16px] leading-6">{mark(parts.head)}</span>
                      {parts.rest && (
                        <span className="mt-1 block truncate text-[14px] leading-5" style={{ color: brand.neutralColor }}>
                          {mark(parts.rest)}
                        </span>
                      )}
                    </span>
                    <span
                      className="shrink-0 whitespace-nowrap pt-1 text-[12px] [font-variant-numeric:tabular-nums]"
                      style={{ color: brand.neutralColor }}
                    >
                      {when(note.edited_at)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {listState === "ready" && visible.length === 0 && q && (
          <div className="rounded-[12px] border p-5" style={{ borderColor: line }}>
            <Empty
              title={"Nothing written mentions “" + query.trim() + "”"}
              description="Search reads the whole text of every note, so a shorter word usually finds it. Clear the search to get the full list back."
              action={
                <Button
                  onClick={() => setQuery("")}
                  className="min-h-[44px] rounded-[12px] px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor, ...btnFocus }}
                >
                  Clear the search
                </Button>
              }
            />
          </div>
        )}

        {listState === "ready" && notes.length === 0 && !q && (
          <div className="rounded-[12px] border p-5" style={{ borderColor: line }}>
            <Empty
              title="Nothing written yet"
              description="Notes you write stay in this browser on this device. Start with the thought you are trying not to lose."
              action={
                <Button
                  onClick={() => setComposerOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor, ...btnFocus }}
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="max-w-[380px] text-[12px] leading-5" style={{ color: brand.neutralColor }}>
            Kept in this browser on this device. No account, no copy anywhere else. Clearing your browser data
            removes these notes for good.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[12px] [font-variant-numeric:tabular-nums]" style={{ color: brand.neutralColor }}>
              Read at {readAt}
            </span>
            <Button
              onClick={reread}
              disabled={listState === "loading"}
              className="min-h-[44px] rounded-[12px] border px-5 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ backgroundColor: brand.backgroundColor, color: brand.accentColor, borderColor: line, ...btnFocus }}
            >
              {listState === "loading" ? "Reading..." : "Read this device again"}
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
