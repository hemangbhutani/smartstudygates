"use client";

// ============================================================
// GATE ES 2027 · RATTA APP — shared state
// ------------------------------------------------------------
// Self-contained context store for the standalone ratta app.
// ZERO imports from the main app's stores — persistence is plain
// localStorage under dedicated keys:
//   · ratta-syllabus-done-v1  (legacy key — existing progress is
//     preserved when the old 4-tab view upgrades to this app)
//   · ratta-app-progress-v1    (cards, quiz log, activity/streak)
// The staged plan upgraded from the 6-stage flow to the 8-stage
// flow (briefing…debrief) — planStages keys are migrated on load
// via LEGACY_STAGE_MAP so progress survives the upgrade.
// ============================================================

import * as React from "react";
import { LEGACY_STAGE_MAP, migrateTo16Stages, type SmartDayType } from "@/lib/data/smart-study-plan";

const LS_DONE = "ratta-syllabus-done-v1";
const LS_PROGRESS = "ratta-app-progress-v1";

export interface RattaCardStat {
  seen: number;
  correct: number;
  wrong: number;
}

export interface RattaQuizLogEntry {
  date: string; // ISO
  correct: number;
  total: number;
  /** optional chapter ids covered by the sprint (analytics upgrade) */
  chapters?: string[];
}

export interface RattaSessionEntry {
  id: string;
  date: string; // ISO — when completed
  minutes: number; // total active minutes across slots
  slotsDone: number; // 0–4 routine slots completed
  phaseId: string | null; // plan phase active at completion (P0…P4)
}

interface RattaProgress {
  cardStats: Record<string, RattaCardStat>;
  quizLog: RattaQuizLogEntry[];
  activity: Record<string, number>; // yyyy-mm-dd → interactions
  sessions?: RattaSessionEntry[]; // completed ratta sessions
  planStages?: Record<string, boolean>; // staged-plan stage completion ("d{day}:{sessionId}:{stage}")
  /** per-plan-day type override — "d3": "college-day" etc. (the
   *  college-exam reality: eve = drill only, exam day = light env) */
  dayTypes?: Record<string, SmartDayType>;
}

interface RattaStoreCtx {
  loaded: boolean;
  done: Record<string, boolean>;
  cardStats: Record<string, RattaCardStat>;
  quizLog: RattaQuizLogEntry[];
  activity: Record<string, number>;
  sessions: RattaSessionEntry[];
  planStages: Record<string, boolean>;
  dayTypes: Record<string, SmartDayType>;
  toggleDone: (id: string) => void;
  gradeCard: (id: string, remembered: boolean) => void;
  logQuiz: (correct: number, total: number, chapters?: string[]) => void;
  logSession: (entry: Omit<RattaSessionEntry, "id" | "date">) => void;
  togglePlanStage: (key: string) => void;
  setDayType: (dayN: number, type: SmartDayType) => void;
  resetPlanStages: () => void;
  resetSyllabus: () => void;
  resetCards: () => void;
  resetQuizLog: () => void;
  resetAll: () => void;
}

const Ctx = React.createContext<RattaStoreCtx | null>(null);

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** migrate legacy 6-stage keys (examples/pyqs/nyqs/sprint) to the 8-stage ids —
 *  "d1:d1-t1:pyqs" → "d1:d1-t1:practice". notes/analysis pass through untouched. */
export function migratePlanStagesKeys(raw: Record<string, boolean>): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw)) {
    const seg = k.split(":"); // [d{day}, sessionId, stage]
    if (seg.length === 3 && LEGACY_STAGE_MAP[seg[2]]) {
      const nk = `${seg[0]}:${seg[1]}:${LEGACY_STAGE_MAP[seg[2]]}`;
      out[nk] = out[nk] || v; // pyqs+nyqs collapse onto practice — either counts
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function RattaProvider({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = React.useState(false);
  const [done, setDone] = React.useState<Record<string, boolean>>({});
  const [p, setP] = React.useState<RattaProgress>({
    cardStats: {},
    quizLog: [],
    activity: {},
    sessions: [],
    planStages: {},
  });

  // ---- load (client only) ----
  React.useEffect(() => {
    try {
      const rawDone = localStorage.getItem(LS_DONE);
      if (rawDone) setDone(JSON.parse(rawDone) as Record<string, boolean>);
    } catch {
      /* corrupted — start clean */
    }
    try {
      const rawP = localStorage.getItem(LS_PROGRESS);
      if (rawP) {
        const parsed = JSON.parse(rawP) as Partial<RattaProgress>;
        setP({
          cardStats: parsed.cardStats ?? {},
          quizLog: Array.isArray(parsed.quizLog) ? parsed.quizLog : [],
          activity: parsed.activity ?? {},
          sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
          planStages: parsed.planStages
            ? migrateTo16Stages(migratePlanStagesKeys(parsed.planStages))
            : {},
          dayTypes: parsed.dayTypes ?? {},
        });
      }
    } catch {
      /* corrupted — start clean */
    }
    setLoaded(true);
  }, []);

  // ---- persist (after load, on every change) ----
  React.useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(LS_DONE, JSON.stringify(done));
    } catch {
      /* storage unavailable */
    }
    try {
      localStorage.setItem(LS_PROGRESS, JSON.stringify(p));
    } catch {
      /* storage unavailable */
    }
  }, [loaded, done, p]);

  // ---- actions ----
  const toggleDone = React.useCallback((id: string) => {
    setDone((prev) => (id in prev ? { ...prev, [id]: !prev[id] } : { ...prev, [id]: true }));
    setP((prev) => {
      const k = dayKey(new Date());
      return { ...prev, activity: { ...prev.activity, [k]: (prev.activity[k] ?? 0) + 1 } };
    });
  }, []);

  const gradeCard = React.useCallback((id: string, remembered: boolean) => {
    setP((prev) => {
      const s = prev.cardStats[id] ?? { seen: 0, correct: 0, wrong: 0 };
      const k = dayKey(new Date());
      return {
        ...prev,
        cardStats: {
          ...prev.cardStats,
          [id]: {
            seen: s.seen + 1,
            correct: s.correct + (remembered ? 1 : 0),
            wrong: s.wrong + (remembered ? 0 : 1),
          },
        },
        activity: { ...prev.activity, [k]: (prev.activity[k] ?? 0) + 1 },
      };
    });
  }, []);

  const logQuiz = React.useCallback((correct: number, total: number, chapters?: string[]) => {
    setP((prev) => {
      const k = dayKey(new Date());
      return {
        ...prev,
        quizLog: [...prev.quizLog.slice(-99), { date: new Date().toISOString(), correct, total, chapters }],
        activity: { ...prev.activity, [k]: (prev.activity[k] ?? 0) + 1 },
      };
    });
  }, []);

  const resetSyllabus = React.useCallback(() => setDone({}), []);
  const resetCards = React.useCallback(
    () => setP((prev) => ({ ...prev, cardStats: {} })),
    []
  );
  const logSession = React.useCallback((entry: Omit<RattaSessionEntry, "id" | "date">) => {
    setP((prev) => {
      const k = dayKey(new Date());
      return {
        ...prev,
        sessions: [
          ...prev.sessions!.slice(-49),
          { ...entry, id: `s-${Date.now()}`, date: new Date().toISOString() },
        ],
        activity: { ...prev.activity, [k]: (prev.activity[k] ?? 0) + 1 },
      };
    });
  }, []);

  const togglePlanStage = React.useCallback((key: string) => {
    setP((prev) => {
      const k = dayKey(new Date());
      return {
        ...prev,
        planStages: { ...prev.planStages, [key]: !prev.planStages?.[key] },
        activity: { ...prev.activity, [k]: (prev.activity[k] ?? 0) + 1 },
      };
    });
  }, []);

  const setDayType = React.useCallback((dayN: number, type: SmartDayType) => {
    setP((prev) => {
      const k = dayKey(new Date());
      return {
        ...prev,
        dayTypes: { ...(prev.dayTypes ?? {}), [`d${dayN}`]: type },
        activity: { ...prev.activity, [k]: (prev.activity[k] ?? 0) + 1 },
      };
    });
  }, []);

  const resetPlanStages = React.useCallback(
    () => setP((prev) => ({ ...prev, planStages: {} })),
    []
  );

  const resetQuizLog = React.useCallback(
    () => setP((prev) => ({ ...prev, quizLog: [] })),
    []
  );
  const resetAll = React.useCallback(() => {
    setDone({});
    setP({ cardStats: {}, quizLog: [], activity: {}, sessions: [], planStages: {}, dayTypes: {} });
  }, []);

  const value = React.useMemo<RattaStoreCtx>(
    () => ({
      loaded,
      done,
      cardStats: p.cardStats,
      quizLog: p.quizLog,
      activity: p.activity,
      sessions: p.sessions ?? [],
      planStages: p.planStages ?? {},
      dayTypes: p.dayTypes ?? {},
      toggleDone,
      gradeCard,
      logQuiz,
      logSession,
      togglePlanStage,
      setDayType,
      resetPlanStages,
      resetSyllabus,
      resetCards,
      resetQuizLog,
      resetAll,
    }),
    [
      loaded,
      done,
      p.cardStats,
      p.quizLog,
      p.activity,
      p.sessions,
      p.planStages,
      p.dayTypes,
      toggleDone,
      gradeCard,
      logQuiz,
      logSession,
      togglePlanStage,
      setDayType,
      resetPlanStages,
      resetSyllabus,
      resetCards,
      resetQuizLog,
      resetAll,
    ]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useRatta(): RattaStoreCtx {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useRatta must be used within <RattaProvider>");
  return ctx;
}

// ---- streak: consecutive active days ending today (or yesterday) ----
export function computeStreak(activity: Record<string, number>): number {
  const active = new Set(Object.entries(activity).filter(([, n]) => n > 0).map(([k]) => k));
  if (active.size === 0) return 0;
  const dayMs = 86_400_000;
  let cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  if (!active.has(dayKey(cursor))) {
    cursor = new Date(cursor.getTime() - dayMs);
    if (!active.has(dayKey(cursor))) return 0;
  }
  let streak = 0;
  while (active.has(dayKey(cursor))) {
    streak++;
    cursor = new Date(cursor.getTime() - dayMs);
  }
  return streak;
}
