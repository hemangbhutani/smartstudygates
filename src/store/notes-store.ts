 =>
        set((s) => ({
          superSessionRecords: [...s.superSessionRecords, r].slice(-400),
        })),
      updateTopicTracker: (blockId, patch) =>
        set((s) => {
          const prev = s.superTopicTracker[blockId] ?? {
            blockId,
            attempted: 0,
            correct: 0,
            accuracy: 0,
            lastTouchedDay: null,
            lastTouchedAt: null,
            repeatFlag: false,
          };
          const merged = { ...prev, ...patch };
          if (merged.attempted > 0) {
            merged.accuracy = Math.round((merged.correct / merged.attempted) * 100);
          }
          // auto-flag for repeat if accuracy drops below 60%
          if (merged.attempted >= 5 && merged.accuracy < 60 && !merged.repeatFlag) {
            merged.repeatFlag = true;
            merged.repeatReason =
              merged.repeatReason ?? `Accuracy ${merged.accuracy}% below 60% threshold — repeat this block.`;
          }
          return {
            superTopicTracker: { ...s.superTopicTracker, [blockId]: merged },
          };
        }),
      flagTopicRepeat: (blockId, reason) =>
        set((s) => {
          const prev = s.superTopicTracker[blockId] ?? {
            blockId,
            attempted: 0,
            correct: 0,
            accuracy: 0,
            lastTouchedDay: null,
            lastTouchedAt: null,
            repeatFlag: false,
          };
          return {
            superTopicTracker: {
              ...s.superTopicTracker,
              [blockId]: { ...prev, repeatFlag: true, repeatReason: reason },
            },
          };
        }),
      clearTopicRepeat: (blockId) =>
        set((s) => {
          const prev = s.superTopicTracker[blockId];
          if (!prev) return s;
          return {
            superTopicTracker: {
              ...s.superTopicTracker,
              [blockId]: { ...prev, repeatFlag: false, repeatReason: undefined },
            },
          };
        }),
      setDayJournal: (day, text) =>
        set((s) => ({
          superDayJournals: { ...s.superDayJournals, [day]: text },
        })),
      toggleSessionItem: (sessionId, itemId) =>
        set((s) => {
          const current = s.superSessionItems[sessionId] ?? [];
          const next = current.includes(itemId)
            ? current.filter((id) => id !== itemId)
            : [...current, itemId];
          return {
            superSessionItems: { ...s.superSessionItems, [sessionId]: next },
          };
        }),
      resetSessionItems: (sessionId) =>
        set((s) => {
          const next = { ...s.superSessionItems };
          delete next[sessionId];
          return { superSessionItems: next };
        }),
      armSprintQuestion: (sessionId, itemId, meta) =>
        set((s) => {
          const sess = s.superSessionAnswers[sessionId] ?? {};
          const prev = sess[itemId];
          // never overwrite an already-submitted answer
          if (prev && prev.answeredAt) return s;
          const rec: StagedSprintAnswer = prev
            ? { ...prev, ...meta, shownAt: prev.shownAt ?? new Date().toISOString() }
            : { ...meta, shownAt: new Date().toISOString(), answeredAt: null, durationMs: null, chosenAnswer: null, correct: null };
          return {
            superSessionAnswers: { ...s.superSessionAnswers, [sessionId]: { ...sess, [itemId]: rec } },
          };
        }),
      submitSprintAnswer: (sessionId, itemId, chosenAnswer, correct) =>
        set((s) => {
          const sess = s.superSessionAnswers[sessionId] ?? {};
          const prev = sess[itemId];
          if (!prev) return s; // must arm first
          const now = new Date().toISOString();
          const shownMs = prev.shownAt ? Date.parse(prev.shownAt) : Date.parse(now);
          const durationMs = Math.max(0, Date.parse(now) - shownMs);
          return {
            superSessionAnswers: {
              ...s.superSessionAnswers,
              [sessionId]: { ...sess, [itemId]: { ...prev, chosenAnswer, correct, answeredAt: now, durationMs } },
            },
          };
        }),
      clearSprintAnswer: (sessionId, itemId) =>
        set((s) => {
          const sess = s.superSessionAnswers[sessionId] ?? {};
          const next = { ...sess };
          delete next[itemId];
          return { superSessionAnswers: { ...s.superSessionAnswers, [sessionId]: next } };
        }),
      setSuperSessionActive: (sessionId) => set(() => ({ superSessionActive: sessionId })),
      toggleStagedSkipNotes: (sessionId) =>
        set((s) => {
          const prev = s.stagedSkipNotes[sessionId] ?? false;
          return {
            stagedSkipNotes: { ...s.stagedSkipNotes, [sessionId]: !prev },
          };
        }),
      setActiveArtifact: (artifactId) => set(() => ({ activeArtifactId: artifactId })),
      resetSuperDashboard: () =>
        set(() => ({
          sprintDaysDone: [1],
          superSubjectActive: "ga_maths",
          activeClusterId: null,
          activeBlockId: null,
          superSessionRecords: [],
          superTopicTracker: {},
          superDayJournals: {},
          superSessionItems: {},
          superSessionAnswers: {},
          superSessionActive: null,
          stagedSkipNotes: {},
          activeArtifactId: null,
        })),

      // ----- ADAPTIVE JOURNEY actions -----
      startJourney: () =>
        set((s) => {
          if (s.journey.started) return s;
          return {
            journey: {
              ...emptyJourney(),
              started: true,
              startedAt: new Date().toISOString(),
              decisionLog: [
                {
                  id: `dec-${Date.now()}`,
                  ts: new Date().toISOString(),
                  type: "start" as const,
                  blockId: "b1",
                  title: "Journey started",
                  reason: "Block 1 unlocked — the numerical language.",
                  evidence: "User pressed Start My Journey.",
                },
              ],
            },
          };
        }),
      resetJourney: () => set(() => ({ journey: emptyJourney() })),
      applyJourneyMockResult: (mockId, pct) =>
        set((s) => {
          const { next } = applyMockOutcome(s.journey, mockId, pct);
          return { journey: next };
        }),
      applyJourneySprintOutcome: (topicResults) =>
        set((s) => {
          const { next } = applySprintOutcome(s.journey, topicResults);
          return { journey: next };
        }),

      // ----- FOUNDATION PLAN actions -----
      startFoundationPlan: () =>
        set(() => ({
          foundationPlan: {
            ...emptyFoundationPlan(),
            startDate: todayStr(),
            currentDay: 1,
          },
        })),
      completeFoundationDay: (day) =>
        set((s) => {
          const fp = s.foundationPlan;
          return {
            foundationPlan: {
              ...fp,
              dayCompletions: {
                ...fp.dayCompletions,
                [day]: { topicsStudied: [] },
              },
              currentDay: Math.min(20, Math.max(fp.currentDay, day + 1)),
            },
          };
        }),
      setFoundationDay: (day) =>
        set((s) => ({
          foundationPlan: {
            ...s.foundationPlan,
            currentDay: Math.min(20, Math.max(1, day)),
          },
        })),
      resetFoundationPlan: () => set(() => ({ foundationPlan: emptyFoundationPlan() })),
    }),
    {
      name: "gate-es-notes-v2",
      version: 4,
      migrate: (persisted: any, version: number) => {
        // v3 upgrade: redirect legacy "dashboard" view to the new "superdash",
        // and seed the new super-dashboard fields if missing.
        if (!persisted) return persisted;
        if (version < 3 && persisted.view === "dashboard") {
          persisted.view = "superdash";
        }
        if (!Array.isArray(persisted.sprintDaysDone)) {
          persisted.sprintDaysDone = [1];
        } else if (!persisted.sprintDaysDone.includes(1)) {
          // ensure Day 1 stays seeded
          persisted.sprintDaysDone = [1, ...persisted.sprintDaysDone].sort(
            (a: number, b: number) => a - b
          );
        }
        if (typeof persisted.superSubjectActive !== "string") {
          persisted.superSubjectActive = "ga_maths";
        }
        if (!Array.isArray(persisted.superSessionRecords)) {
          persisted.superSessionRecords = [];
        }
        if (typeof persisted.superTopicTracker !== "object" || persisted.superTopicTracker === null) {
          persisted.superTopicTracker = {};
        }
        if (typeof persisted.superDayJournals !== "object" || persisted.superDayJournals === null) {
          persisted.superDayJournals = {};
        }
        if (typeof persisted.superSessionItems !== "object" || persisted.superSessionItems === null || Array.isArray(persisted.superSessionItems)) {
          persisted.superSessionItems = {};
        }
        if (typeof persisted.superSessionAnswers !== "object" || persisted.superSessionAnswers === null || Array.isArray(persisted.superSessionAnswers)) {
          persisted.superSessionAnswers = {};
        }
        if (typeof persisted.stagedSkipNotes !== "object" || persisted.stagedSkipNotes === null || Array.isArray(persisted.stagedSkipNotes)) {
          persisted.stagedSkipNotes = {};
        }
        if (typeof persisted.activeArtifactId !== "string") {
          persisted.activeArtifactId = null;
        }
        // adaptive journey + foundation plan (reconstructed slices)
        if (!persisted.journey || typeof persisted.journey !== "object" || !persisted.journey.topicRecords) {
          persisted.journey = {
            started: false,
            startedAt: null,
            currentBlockId: "b1",
            completedBlockIds: [],
            topicRecords: {},
            boosted: {},
            decisionLog: [],
            sprintsCompleted: 0,
            mocksDone: {},
          };
        }
        if (!Array.isArray(persisted.blockedQuestions)) {
          persisted.blockedQuestions = [];
        }
        if (!persisted.foundationPlan || typeof persisted.foundationPlan !== "object") {
          persisted.foundationPlan = {
            startDate: null,
            currentDay: 1,
            dayCompletions: {},
            sprintCount: 0,
            mockResults: {},
          };
        }
        return persisted;
      },
      partialize: (s) => ({
        bookmarks: s.bookmarks,
        readTopics: s.readTopics,
        studiedTopics: s.studiedTopics,
        collapsedModules: s.collapsedModules,
        sidebarCollapsed: s.sidebarCollapsed,
        themePreference: s.themePreference,
        subject: s.subject,
        quizHistory: s.quizHistory,
        studyDays: s.studyDays,
        topicNotes: s.topicNotes,
        weeklyGoal: s.weeklyGoal,
        weeklyHoursGoal: s.weeklyHoursGoal,
        topicReadDates: s.topicReadDates,
        watchedLectures: s.watchedLectures,
        studySessions: s.studySessions,
        answerHistory: s.answerHistory,
        sprintHistory: s.sprintHistory,
        prepStartDate: s.prepStartDate,
        weakConcepts: s.weakConcepts,
        difficultyLevel: s.difficultyLevel,
        dailyGoalQuestions: s.dailyGoalQuestions,
        weeklyGoalSprints: s.weeklyGoalSprints,
        monthlyGoalMocks: s.monthlyGoalMocks,
        errorLockBook: s.errorLockBook,
        pyqFilterTags: s.pyqFilterTags,
        pyqVariableShifts: s.pyqVariableShifts,
        solverSessions: s.solverSessions,
        pyqBankStatus: s.pyqBankStatus,
        sprintDaysDone: s.sprintDaysDone,
        superSubjectActive: s.superSubjectActive,
        activeClusterId: s.activeClusterId,
        activeBlockId: s.activeBlockId,
        superSessionRecords: s.superSessionRecords,
        superTopicTracker: s.superTopicTracker,
        superDayJournals: s.superDayJournals,
        superSessionItems: s.superSessionItems,
        superSessionAnswers: s.superSessionAnswers,
        stagedSkipNotes: s.stagedSkipNotes,
        activeArtifactId: s.activeArtifactId,
        journey: s.journey,
        blockedQuestions: s.blockedQuestions,
        foundationPlan: s.foundationPlan,
      }),
    }
  )
);

// ----- Streak helpers -----

/** Compute topics read in the current calendar week (Mon-Sun). */
export function computeWeeklyProgress(readTopics: string[]): {
  thisWeekCount: number;
  weekStart: string;
  weekEnd: string;
  dayBreakdown: Record<string, number>;
} {
  const now = new Date();
  // Week starts Monday
  const day = now.getDay(); // 0=Sun ... 6=Sat
  const offsetToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() + offsetToMonday);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);

  const fmt = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  // We don't track per-topic timestamps in readTopics (only a set), so we
  // approximate weekly count using studyDays intersection. Topics read this
  // week = those read on a study day within the current week. Since readTopics
  // is unordered, we use studyDays for the *week count* metric instead.
  void readTopics;
  return {
    thisWeekCount: 0,
    weekStart: fmt(monday),
    weekEnd: fmt(sunday),
    dayBreakdown: {},
  };
}

/** Count study days within the current week (Mon-Sun). */
export function computeWeeklyStudyDays(
  studyDays: string[]
): { count: number; weekStart: string; weekEnd: string; days: string[] } {
  const now = new Date();
  const day = now.getDay();
  const offsetToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() + offsetToMonday);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);

  const fmt = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };
  const startStr = fmt(monday);
  const endStr = fmt(sunday);
  const inWeek = studyDays.filter((d) => d >= startStr && d <= endStr);
  return {
    count: inWeek.length,
    weekStart: startStr,
    weekEnd: endStr,
    days: inWeek,
  };
}

export function computeStreak(studyDays: string[]): {
  current: number;
  longest: number;
  thisWeek: number;
} {
  if (studyDays.length === 0) return { current: 0, longest: 0, thisWeek: 0 };
  const set = new Set(studyDays);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Current streak: count back from today (or yesterday if today not studied yet)
  let current = 0;
  let cursor = new Date(today);
  // If today not studied, start from yesterday so streak isn't broken mid-day
  if (!set.has(dateStr(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (set.has(dateStr(cursor))) {
    current++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Longest streak: scan all study days
  const sorted = [...studyDays].sort();
  let longest = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const d of sorted) {
    const cur = new Date(d + "T00:00:00");
    if (prev) {
      const diff = Math.round((cur.getTime() - prev.getTime()) / 86400000);
      if (diff === 1) {
        run++;
      } else if (diff === 0) {
        // duplicate, skip
      } else {
        run = 1;
      }
    } else {
      run = 1;
    }
    if (run > longest) longest = run;
    prev = cur;
  }

  // This week (last 7 days including today)
  let thisWeek = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (set.has(dateStr(d))) thisWeek++;
  }

  return { current, longest, thisWeek };
}

function dateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
