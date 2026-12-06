"use client";

// ============================================================
// GATE-ES STUDY STORE — topic dashboard state
// ------------------------------------------------------------
// Navigation (active cluster/block/topic across the whole GATE
// ES syllabus), per-topic stage progress, timed test attempts,
// practice-set completion, submission log and the daily
// activity ledger that powers the GitHub-style calendar.
// ============================================================

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useNotesStore } from "./notes-store";
import { blockOfTopic, BLOCK_META } from "@/lib/data/gate-es";

// ---------- shapes ----------

export interface TopicAttempt {
  questionId: string;
  chosen: number | null; // option index (null = skipped)
  chosenText?: string; // NAT input
  correct: boolean;
  secTaken: number;
}

export interface TestAttempt {
  at: string; // ISO
  score: number; // marks
  maxScore: number;
  correct: number;
  total: number;
  timeSec: number;
  attempts: TopicAttempt[];
  /** per-subtopic concept accuracy */
  perSubtopic: Record<string, { correct: number; total: number }>;
}

export interface PracticeAttempt {
  at: string;
  correct: number;
  total: number;
  timeSec: number;
}

export interface TopicProgress {
  /** furthest unlocked stage: 0..6 (0 briefing, 1 learn, 2 bank, 3 practice, 4 test, 5 report, 6 submitted) */
  stage: number;
  learnedSubtopics: string[];
  practiceSetsDone: Record<string, PracticeAttempt>;
  test?: TestAttempt;
  submittedAt?: string;
  /** bank question ids already attempted (stage 2) */
  bankAttempted: string[];
}

export interface DayActivity {
  /** total study minutes logged this day */
  minutes: number;
  /** topic ids submitted this day */
  topicsDone: string[];
  /** tests / practice sets finished this day */
  tests: number;
  sessions: number;
}

const todayKey = () => new Date().toISOString().slice(0, 10);

const emptyProgress = (): TopicProgress => ({
  stage: 0,
  learnedSubtopics: [],
  practiceSetsDone: {},
  bankAttempted: [],
});

// ---------- store ----------

export interface GateStore {
  activeTopicId: string | null;
  activeBlockId: string | null;
  activeClusterId: string | null;
  /** subtopic jump intent — consumed by the topic dashboard */
  pendingSubtopicId: string | null;

  /** topicId → progress */
  progress: Record<string, TopicProgress>;
  /** YYYY-MM-DD → activity ledger */
  activity: Record<string, DayActivity>;

  // navigation — also flips the app view
  openTopic: (topicId: string) => void;
  openBlock: (blockId: string) => void;
  openCluster: (clusterId: string) => void;
  /** open a topic AND jump straight to one of its subtopics (learn stage) */
  openSubtopic: (topicId: string, subtopicId: string) => void;
  /** clear the pending subtopic jump after the topic dashboard consumed it */
  clearPendingSubtopic: () => void;

  // stage engine
  setStage: (topicId: string, stage: number) => void;
  toggleSubtopicLearned: (topicId: string, subtopicId: string) => void;
  markBankAttempted: (topicId: string, questionId: string) => void;
  savePracticeSet: (topicId: string, setId: string, a: PracticeAttempt) => void;
  saveTest: (topicId: string, a: TestAttempt) => void;
  submitTopic: (topicId: string) => void;
  resetTopic: (topicId: string) => void;

  // activity
  logMinutes: (minutes: number) => void;
}

export const useGateStore = create<GateStore>()(
  persist(
    (set) => ({
      activeTopicId: "fm-props",
      activeBlockId: "s4-hyd",
      activeClusterId: "water",
      /** transient — set by openSubtopic, consumed by the topic dashboard */
      pendingSubtopicId: null,
      progress: {},
      activity: {},

      openTopic: (topicId) => {
        const block = blockOfTopic(topicId);
        const blockId = block?.id ?? null;
        set((s) => ({
          activeTopicId: topicId,
          activeBlockId: blockId,
          activeClusterId: block?.cluster ?? s.activeClusterId,
          progress: s.progress[topicId] ? s.progress : { ...s.progress, [topicId]: s.progress[topicId] ?? emptyProgress() },
        }));
        useNotesStore.getState().setView("topicdash");
      },

      openBlock: (blockId) => {
        set((s) => {
          const meta = BLOCK_META(blockId);
          // if the active topic belongs to a different block, drop it —
          // the breadcrumb chain (cluster › block › topic) must stay consistent
          const topicBelongs = s.activeTopicId
            ? blockOfTopic(s.activeTopicId)?.id === blockId
            : false;
          return {
            activeBlockId: blockId,
            activeClusterId: meta?.cluster ?? s.activeClusterId,
            activeTopicId: topicBelongs ? s.activeTopicId : null,
          };
        });
        useNotesStore.getState().setView("blockdash");
      },

      openCluster: (clusterId) => {
        set((s) => {
          // if the current topic/block chain belongs to another cluster, reset
          // it — you are now AT the cluster level of the new cluster
          const chainBlock = s.activeTopicId
            ? blockOfTopic(s.activeTopicId)
            : s.activeBlockId
              ? BLOCK_META(s.activeBlockId)
              : null;
          const mismatch = chainBlock ? chainBlock.cluster !== clusterId : false;
          return {
            activeClusterId: clusterId,
            activeTopicId: mismatch ? null : s.activeTopicId,
            activeBlockId: mismatch ? null : s.activeBlockId,
          };
        });
        useNotesStore.getState().setView("clusterdash");
      },

      openSubtopic: (topicId, subtopicId) => {
        const block = blockOfTopic(topicId);
        set((s) => ({
          activeTopicId: topicId,
          activeBlockId: block?.id ?? null,
          activeClusterId: block?.cluster ?? s.activeClusterId,
          pendingSubtopicId: subtopicId,
          progress: s.progress[topicId] ? s.progress : { ...s.progress, [topicId]: s.progress[topicId] ?? emptyProgress() },
        }));
        useNotesStore.getState().setView("topicdash");
      },

      clearPendingSubtopic: () => set({ pendingSubtopicId: null }),

      setStage: (topicId, stage) => {
        set((s) => {
          const cur = s.progress[topicId] ?? emptyProgress();
          // stage only moves forward (regression via explicit actions only)
          const next = { ...cur, stage: Math.max(cur.stage, stage) };
          return { progress: { ...s.progress, [topicId]: next } };
        });
      },

      toggleSubtopicLearned: (topicId, subtopicId) => {
        set((s) => {
          const cur = s.progress[topicId] ?? emptyProgress();
          const learned = cur.learnedSubtopics.includes(subtopicId)
            ? cur.learnedSubtopics.filter((x) => x !== subtopicId)
            : [...cur.learnedSubtopics, subtopicId];
          return { progress: { ...s.progress, [topicId]: { ...cur, learnedSubtopics: learned } } };
        });
      },

      markBankAttempted: (topicId, questionId) => {
        set((s) => {
          const cur = s.progress[topicId] ?? emptyProgress();
          if (cur.bankAttempted.includes(questionId)) return {};
          return {
            progress: {
              ...s.progress,
              [topicId]: { ...cur, bankAttempted: [...cur.bankAttempted, questionId] },
            },
          };
        });
      },

      savePracticeSet: (topicId, setId, a) => {
        set((s) => {
          const cur = s.progress[topicId] ?? emptyProgress();
          const day = todayKey();
          const act = s.activity[day] ?? { minutes: 0, topicsDone: [], tests: 0, sessions: 0 };
          return {
            progress: {
              ...s.progress,
              [topicId]: {
                ...cur,
                stage: Math.max(cur.stage, 4),
                practiceSetsDone: { ...cur.practiceSetsDone, [setId]: a },
              },
            },
            activity: { ...s.activity, [day]: { ...act, sessions: act.sessions + 1 } },
          };
        });
      },

      saveTest: (topicId, a) => {
        set((s) => {
          const cur = s.progress[topicId] ?? emptyProgress();
          const day = todayKey();
          const act = s.activity[day] ?? { minutes: 0, topicsDone: [], tests: 0, sessions: 0 };
          return {
            progress: {
              ...s.progress,
              [topicId]: { ...cur, stage: Math.max(cur.stage, 5), test: a },
            },
            activity: { ...s.activity, [day]: { ...act, tests: act.tests + 1 } },
          };
        });
      },

      submitTopic: (topicId) => {
        set((s) => {
          const cur = s.progress[topicId] ?? emptyProgress();
          const day = todayKey();
          const act = s.activity[day] ?? { minutes: 0, topicsDone: [], tests: 0, sessions: 0 };
          const topicsDone = act.topicsDone.includes(topicId)
            ? act.topicsDone
            : [...act.topicsDone, topicId];
          return {
            progress: {
              ...s.progress,
              [topicId]: { ...cur, stage: 6, submittedAt: new Date().toISOString() },
            },
            activity: { ...s.activity, [day]: { ...act, topicsDone } },
          };
        });
      },

      resetTopic: (topicId) => {
        set((s) => ({
          progress: { ...s.progress, [topicId]: emptyProgress() },
        }));
      },

      logMinutes: (minutes) => {
        set((s) => {
          const day = todayKey();
          const act = s.activity[day] ?? { minutes: 0, topicsDone: [], tests: 0, sessions: 0 };
          return { activity: { ...s.activity, [day]: { ...act, minutes: act.minutes + minutes } } };
        });
      },
    }),
    {
      name: "gate-es-study-v1",
      partialize: (s) => ({
        activeTopicId: s.activeTopicId,
        activeBlockId: s.activeBlockId,
        activeClusterId: s.activeClusterId,
        progress: s.progress,
        activity: s.activity,
      }),
    }
  )
);
