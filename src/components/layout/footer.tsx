"use client";

import { useNotesStore } from "@/store/notes-store";
import { subjects } from "@/lib/data";
import { totalNoteBlocks, totalFormulas } from "@/lib/data";
import { pyqBank } from "@/lib/data/pyq";
import { flashcards } from "@/lib/data/flashcards";
import { Heart, BookOpen, FileQuestion, Calculator } from "lucide-react";

export function Footer() {
  const subject = useNotesStore((s) => s.subject);
  const currentSubject = subjects.find((s) => s.id === subject)!;
  const pyqCount = pyqBank.filter((p) => p.subjectId === subject).length;
  const fcCount = flashcards.filter((f) => f.subjectId === subject).length;

  return (
    <footer className="no-print mt-auto border-t border-border bg-muted/30 px-4 py-3">
      <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-muted-foreground sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            <strong className="text-foreground">{totalNoteBlocks}</strong> note
            sections
          </span>
          <span className="flex items-center gap-1">
            <Calculator className="h-3 w-3" />
            <strong className="text-foreground">{totalFormulas}</strong>{" "}
            formulas
          </span>
          <span className="flex items-center gap-1">
            <FileQuestion className="h-3 w-3" />
            <strong className="text-foreground">{pyqCount}</strong> PYQs ·{" "}
            <strong className="text-foreground">{fcCount}</strong> flashcards in{" "}
            <span className="font-semibold text-primary">
              {currentSubject.shortName}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>Built for GATE ES 2027 aspirants</span>
          <Heart className="h-3 w-3 fill-rose-400 text-rose-500" />
        </div>
      </div>
    </footer>
  );
}
