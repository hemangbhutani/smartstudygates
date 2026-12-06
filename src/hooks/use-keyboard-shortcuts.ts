"use client";

import { useEffect } from "react";
import { useNotesStore } from "@/store/notes-store";
import { getTopicsByModule, getModule } from "@/lib/data";
import { toast } from "sonner";

/**
 * Global keyboard shortcuts:
 *  /         → focus search (handled in sidebar via ref; here we switch to notes view + focus)
 *  d         → dashboard
 *  n         → notes
 *  p         → PYQ bank
 *  e         → EZNumerical
 *  q / z     → daily sprint
 *  f / b     → flashcards
 *  s         → formula sheet
 *  h / r     → short notes
 *  o / y     → playlist compare
 *  j / k     → next / previous topic (in notes view)
 *  t         → toggle theme (delegated to next-themes via window event)
 *  ?         → show shortcuts help
 *  Escape    → close mobile sidebar / clear search
 */
export function useKeyboardShortcuts() {
  const view = useNotesStore((s) => s.view);
  const setView = useNotesStore((s) => s.setView);
  const activeTopicId = useNotesStore((s) => s.activeTopicId);
  const activeModuleId = useNotesStore((s) => s.activeModuleId);
  const setActiveTopic = useNotesStore((s) => s.setActiveTopic);
  const subject = useNotesStore((s) => s.subject);
  const setMobileSidebar = useNotesStore((s) => s.setMobileSidebar);
  const setSearch = useNotesStore((s) => s.setSearch);
  const search = useNotesStore((s) => s.search);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't intercept when typing in inputs
      // NOTE: e.target can be document/window (not an Element) after
      // programmatic focus/clicks — guard before calling Element methods.
      const target = e.target as HTMLElement | null;
      const isElement = target instanceof HTMLElement;
      const isTyping =
        isElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          target.getAttribute("contenteditable") === "true");

      // Escape always works
      if (e.key === "Escape") {
        setMobileSidebar(false);
        if (search) setSearch("");
        return;
      }

      if (isTyping) return;
      // Skip if modifier keys (except for our shortcuts)
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      switch (key) {
        case "/":
          e.preventDefault();
          setView("notes");
          // focus search input after a tick
          setTimeout(() => {
            const el = document.querySelector<HTMLInputElement>(
              'input[placeholder*="Search"]'
            );
            el?.focus();
          }, 60);
          break;
        case "d":
          setView("dashboard");
          break;
        case "a":
          setView("waterplan");
          break;
        case "z":
          setView("sprint");
          break;
        case "h":
          setView("shortnotes");
          break;
        case "w":
          setView("flowcharts");
          break;
        case "n":
          setView("notes");
          break;
        case "p":
          setView("pyq");
          break;
        case "l":
          setView("pyqlib");
          break;
        case "v":
          setView("solver");
          break;
        case "e":
          setView("eznumerical");
          break;
        case "q":
          setView("sprint");
          break;
        case "f":
          setView("flashcards");
          break;
        case "s":
          setView("formulas");
          break;
        case "y":
          setView("playlists");
          break;
        case "m":
          setView("month1");
          break;
        case "c":
          setView("scorecov");
          break;
        case "x":
          setView("triage");
          break;
        case "o":
          setView("playlists");
          break;
        case "b":
          setView("flashcards");
          break;
        case "r":
          setView("shortnotes");
          break;
        case "g":
          setView("settings");
          break;
        case "t":
          // Toggle theme via next-themes (read current from html class)
          if (document.documentElement.classList.contains("dark")) {
            document.documentElement.classList.remove("dark");
          } else {
            document.documentElement.classList.add("dark");
          }
          break;
        case "?":
          toast.info("Keyboard Shortcuts", {
            description: "d=Dashboard · z/q=Daily Sprint · n=Notes · p=PYQ · l=PYQ Library · v=PYQ Solver Lab · k=Question Bank · e=EZNumerical · f/b=Flashcards · s=Formulas · h/r=Short Notes · w=Flowcharts · y/o=Playlist Compare · m=Month 1 Water Plan · c=Score Projection · x=22+/25 Cut List · g=Settings · Shift+F=Focus · /=Search · ?=Help",
            duration: 6000,
          });
          break;
        case "j":
        case "k": {
          if (view !== "notes" || !activeTopicId) return;
          const mod = activeModuleId ? getModule(activeModuleId) : null;
          if (!mod) return;
          const topics = getTopicsByModule(mod.id);
          const idx = topics.findIndex((t) => t.id === activeTopicId);
          if (idx === -1) return;
          const nextIdx = key === "j" ? idx + 1 : idx - 1;
          if (nextIdx < 0 || nextIdx >= topics.length) return;
          setActiveTopic(topics[nextIdx].id, mod.id);
          break;
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [
    view,
    activeTopicId,
    activeModuleId,
    subject,
    search,
    setView,
    setActiveTopic,
    setMobileSidebar,
    setSearch,
  ]);
}
