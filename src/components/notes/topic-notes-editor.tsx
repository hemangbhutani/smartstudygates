"use client";

import * as React from "react";
import { useNotesStore } from "@/store/notes-store";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  StickyNote,
  Save,
  Trash2,
  Edit3,
  Check,
  X,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

/** Personal notes editor for a topic — persisted to localStorage via Zustand. */
export function TopicNotesEditor({ topicId }: { topicId: string }) {
  const note = useNotesStore((s) => s.topicNotes[topicId] || "");
  const setTopicNote = useNotesStore((s) => s.setTopicNote);
  const deleteTopicNote = useNotesStore((s) => s.deleteTopicNote);

  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(note);

  React.useEffect(() => {
    setDraft(note);
  }, [note]);

  const save = () => {
    setTopicNote(topicId, draft.trim());
    setEditing(false);
    toast.success("Note saved", {
      description: "Your personal note is stored locally for this topic.",
      duration: 2000,
    });
  };

  const cancel = () => {
    setDraft(note);
    setEditing(false);
  };

  const remove = () => {
    deleteTopicNote(topicId);
    setDraft("");
    setEditing(false);
    toast.success("Note deleted");
  };

  if (!editing && !note) {
    return (
      <button
        onClick={() => setEditing(true)}
        className="group flex w-full items-center gap-2 rounded-lg border border-dashed border-border bg-muted/30 p-2.5 text-left text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent/40 hover:text-foreground"
      >
        <StickyNote className="h-3.5 w-3.5 shrink-0" />
        <span className="flex-1">Add a personal note for this topic…</span>
        <Edit3 className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
      </button>
    );
  }

  if (editing) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border-2 border-primary/40 bg-card p-2.5"
      >
        <div className="mb-1.5 flex items-center gap-1.5">
          <StickyNote className="h-3.5 w-3.5 text-primary" />
          <span className="text-[11px] font-semibold text-foreground">
            Your note
          </span>
          <span className="ml-auto text-[9px] tabular-nums text-muted-foreground">
            {draft.length} chars
          </span>
        </div>
        <Textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          autoFocus
          placeholder="Write key takeaways, doubts, mnemonics, examples… (saved locally)"
          className="min-h-[100px] resize-y border-0 bg-transparent p-0 text-[12px] leading-relaxed focus-visible:ring-0"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1 text-[9px] text-muted-foreground">
            <Info className="h-2.5 w-2.5" /> Stored in your browser
          </span>
          <div className="flex gap-1.5">
            {note ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={remove}
                className="h-7 gap-1 px-2 text-[11px] text-rose-600 hover:text-rose-700"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            ) : null}
            <Button
              variant="ghost"
              size="sm"
              onClick={cancel}
              className="h-7 gap-1 px-2 text-[11px]"
            >
              <X className="h-3 w-3" /> Cancel
            </Button>
            <Button
              size="sm"
              onClick={save}
              className="h-7 gap-1 px-2 text-[11px] bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <Check className="h-3 w-3" /> Save
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Display saved note (read mode)
  return (
    <div className="group rounded-lg border border-amber-300/60 bg-amber-50/60 p-2.5 dark:border-amber-800/40 dark:bg-amber-950/20">
      <div className="mb-1 flex items-center gap-1.5">
        <StickyNote className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
        <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
          Your note
        </span>
        <div className="ml-auto flex gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => setEditing(true)}
            className="rounded p-1 text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-950/40"
            aria-label="Edit note"
          >
            <Edit3 className="h-3 w-3" />
          </button>
          <button
            onClick={remove}
            className="rounded p-1 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            aria-label="Delete note"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>
      <p className="whitespace-pre-wrap break-words text-[12px] leading-relaxed text-foreground/90">
        {note}
      </p>
    </div>
  );
}
