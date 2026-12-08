// ============================================================
// GATE ES 2027 · SMART STUDY · LECTURE SOURCE LAYER
// ------------------------------------------------------------
// The Water & Wastewater Engineering lecture plan, embedded into
// the Smart Study track sessions on the days whose chapters need
// video teaching. This mirrors the main app's verified triage
// (staged/lecture-source.ts — the CHAT.PDF lecture map), but is
// fully STANDALONE (zero main-app imports) so the Smart Study
// app keeps its self-contained contract.
//
// Verified URLs (oEmbed-checked, do NOT re-guess):
//   · NPTEL "Civil — Water & Wastewater Engineering" 40L playlist
//     (PL1BFC82F3A63B4172) — every triaged lecture deep-links to
//     its exact video id below.
//   · FM Maha-Revision one-shot (~11 h, Unacademy AIR-1) — owns
//     all fluid-mechanics chapters (the NPTEL course has NO FM).
//   · OCF pair (GATE Wallah CE 2027) — channel-flow chapters.
//
// Triage rules carried over from the chat verdicts:
//   · WQP block = SEALED by the user → no video rows at all.
//   · Hydrology = NO playlist covers it → honest app-notes row.
//   · Examon-first chapters get on-demand rows (open only when a
//     concept doesn't land from the deep notes).
//   · Population forecasting has never been asked in the 5 papers
//     (trend dossier verdict) → no video spend.
// Pure data + pure helpers — no React, no imports.
// ============================================================

export type SmartLecturePlan = "notes" | "watch" | "ondemand" | "appnotes";

export interface SmartLectureRef {
  id: string;
  /** smart chapter id the lecture is embedded into */
  chapter: string;
  source: "NPTEL-WWE" | "FM-ONESHOT" | "OCF" | "APP-NOTES";
  title: string;
  minutes: number;
  plan: SmartLecturePlan;
  /** playback speed prescription */
  speed?: string;
  /** why this lecture + segment stamps */
  note?: string;
  /** verified URL (undefined for app-notes rows) */
  url?: string;
}

// ---------------- verified URL constants ----------------

const NPTEL_LIST = "PL1BFC82F3A63B4172";

const NPTEL_VIDEO_IDS: Record<number, string> = {
  8: "eknrvqLtbsc", 9: "Q3oBgiEdcNU", 10: "C8ghKCUfcQk", 11: "wUl5E1SZqBo",
  15: "ilvthF0_3GI", 16: "VTUWwgeIxWM", 18: "Bhe6Tj2Ebys", 19: "cdeScYRotrU",
  20: "4yF_yjRZ00I", 21: "h_6X7ldx6OE", 22: "GkzMzUCPJ4U", 23: "mxCcIX_M0pw",
  38: "-clXHOKhfmA",
};

const FM_ONESHOT_URL = "https://www.youtube.com/live/X5a0b7-ESXA";
const OCF_1_URL = "https://www.youtube.com/live/38Hj2y8WFwY";
const OCF_2_URL = "https://www.youtube.com/live/EbkuL_ERSbs";

const nptelUrl = (no: number): string | undefined => {
  const id = NPTEL_VIDEO_IDS[no];
  return id ? `https://www.youtube.com/watch?v=${id}&list=${NPTEL_LIST}` : undefined;
};

// ---------------- the lecture map ----------------

export const SMART_LECTURES: SmartLectureRef[] = [
  // ===== FLUID MECHANICS TRIO (Sec 4) — FM one-shot + OCF pair =====
  {
    id: "sm-lec-darcy",
    chapter: "darcy",
    source: "FM-ONESHOT",
    title: "Pipes: Darcy · minor losses · laminar vs turbulent",
    minutes: 110,
    plan: "notes",
    speed: "1.25×",
    url: FM_ONESHOT_URL,
    note: "Segment stamps: 7:40:45 Darcy · 7:48:47 minor losses · 8:04:00 laminar (stop 8:34:00) · 9:02:00 turbulent/Moody. The NPTEL course has NO fluid mechanics — this one-shot is the only shared source that teaches pipe flow as one connected GATE course.",
  },
  {
    id: "sm-lec-buoy-1",
    chapter: "buoy-bern",
    source: "FM-ONESHOT",
    title: "Hydrostatic forces · buoyancy & flotation",
    minutes: 80,
    plan: "notes",
    speed: "1.25×",
    url: FM_ONESHOT_URL,
    note: "Stamps 2:51:15→4:10:55 continuous: plane forces → curved Fv/Fh → buoyancy & flotation. Hydrostatics-on-gates is the single highest-probability FM question family (asked 4/5 years).",
  },
  {
    id: "sm-lec-buoy-2",
    chapter: "buoy-bern",
    source: "FM-ONESHOT",
    title: "Bernoulli · venturi/orifice/Pitot · HGL/TEL",
    minutes: 68,
    plan: "notes",
    speed: "1.25×",
    url: FM_ONESHOT_URL,
    note: "Stamps 6:55:07→7:40:05. The venturimeter + differential-manometer pattern was a 2022 NAT (2 marks) — the trend dossier flags its re-ask as fresh territory.",
  },
  {
    id: "sm-lec-manning-1",
    chapter: "manning",
    source: "OCF",
    title: "OCF basics — Froude, Chezy/Manning, best sections, specific energy",
    minutes: 73,
    plan: "notes",
    speed: "1.1-1.25×",
    url: OCF_1_URL,
    note: "Timestamps: velocity distribution 6:08 · uniform flow 11:00 · Froude 18:30 · Chezy/Manning 22:01 · best hydraulic sections 36:51 · specific energy 44:12. Critical depth/velocity was asked 2023 AND 2026 — due again in 2027.",
  },
  {
    id: "sm-lec-manning-2",
    chapter: "manning",
    source: "OCF",
    title: "Transitions · GVF profiles · hydraulic jump",
    minutes: 100,
    plan: "notes",
    speed: "1.1-1.25×",
    url: OCF_2_URL,
    note: "Timestamps: transitions 0:50 · hump 15:59 · GVF 38:36–1:14:36 · jump 1:14:38. SKIP surge & celerity at 1:21:11 — NOT in the ES syllabus.",
  },
  {
    id: "sm-lec-manning-3",
    chapter: "manning",
    source: "NPTEL-WWE",
    title: "L38 · Sanitary Sewerage System — Manning sewer design",
    minutes: 56,
    plan: "notes",
    speed: "1.1-1.25×",
    url: nptelUrl(38),
    note: "NOTES — Manning's equation applied to sewer design; pairs the OCF channel theory with the ES paper's sewer-hydraulics asks (Manning partial-flow 2025, crown corrosion 2024).",
  },
  {
    id: "sm-lec-darcy-2",
    chapter: "darcy",
    source: "NPTEL-WWE",
    title: "L16 · Introduction to Domestic Wastewater Treatment",
    minutes: 58,
    plan: "watch",
    speed: "1.5-1.75×",
    url: nptelUrl(16),
    note: "Conceptual framing only — watch fast, no notes. Sets the pipe/treatment context the Darcy chapters plug into.",
  },

  // ===== WASTEWATER TREATMENT (Sec 5) — NPTEL notes lectures =====
  {
    id: "sm-lec-bod",
    chapter: "bod",
    source: "NPTEL-WWE",
    title: "L20 · Wastewater Treatment Reactor Analysis",
    minutes: 58,
    plan: "notes",
    speed: "1.1-1.25×",
    url: nptelUrl(20),
    note: "NOTES — batch/CMR/PFR kinetics, the highest PYQ-value lecture of the treatment arc: reactor volume ratios were asked 2024, 2025 AND 2026. BOD kinetics ride the same first-order engine.",
  },
  {
    id: "sm-lec-asp-1",
    chapter: "asp",
    source: "NPTEL-WWE",
    title: "L21 · Biological Unit Processes — Activated Sludge Process",
    minutes: 58,
    plan: "notes",
    speed: "1.1-1.25×",
    url: nptelUrl(21),
    note: "NOTES — F/M, MLSS, SRT: THE core numerical topic of S5. Reactor kinetics + ASP mass balance appear every single paper (7 questions each 2022–2026).",
  },
  {
    id: "sm-lec-asp-2",
    chapter: "asp",
    source: "NPTEL-WWE",
    title: "L22–L23 · ASP Modifications + Contd.",
    minutes: 115,
    plan: "notes",
    speed: "1.1-1.25×",
    url: nptelUrl(22),
    note: "Two-lecture set — process variants (extended aeration etc.) + the completed ASP numbers. Watch L22 then L23 (id mxCcIX_M0pw) from the playlist.",
  },
  {
    id: "sm-lec-disinf",
    chapter: "disinf",
    source: "NPTEL-WWE",
    title: "L15 · Disinfection",
    minutes: 58,
    plan: "ondemand",
    url: nptelUrl(15),
    note: "ON-DEMAND — the deep notes carry chlorination/CT/breakpoint fully; open this only if a mechanism doesn't land. Examon-first triage carried over.",
  },
  {
    id: "sm-lec-sed-1",
    chapter: "sed-coag",
    source: "NPTEL-WWE",
    title: "L8–L9 · Sedimentation (+ Contd.)",
    minutes: 116,
    plan: "ondemand",
    url: nptelUrl(8),
    note: "ON-DEMAND — Stokes settling + type I/II/III classification live in the deep notes; the video is backup (then L9, id Q3oBgiEdcNU). Settling types + Stokes alternate years — due 2027.",
  },
  {
    id: "sm-lec-sed-2",
    chapter: "sed-coag",
    source: "NPTEL-WWE",
    title: "L10–L11 · Coagulation and Flocculation (+ Contd.)",
    minutes: 115,
    plan: "ondemand",
    url: nptelUrl(10),
    note: "ON-DEMAND — coag-floc was asked 2022 AND 2026 (the 2026 MSQ probed perikinetic/orthokinetic + Stern + zeta); the deep notes carry it, this is the deepen-out (then L11, id wUl5E1SZqBo).",
  },

  // ===== MICROBIOLOGY (Sec 3) — the S3 track lectures =====
  {
    id: "sm-lec-disease",
    chapter: "disease",
    source: "NPTEL-WWE",
    title: "L18 · Introduction to Microbiology",
    minutes: 58,
    plan: "ondemand",
    url: nptelUrl(18),
    note: "The S3-track lecture — disease–organism rows are a 5/6-paper hit; the deep-notes table is primary, this is the framing watch.",
  },
  {
    id: "sm-lec-micro",
    chapter: "micro-matrix",
    source: "NPTEL-WWE",
    title: "L19 · Microbiology",
    minutes: 58,
    plan: "ondemand",
    url: nptelUrl(19),
    note: "Completes the S3 pair — Monod/growth-curve mechanics. Monod kinetics asked 2021, 2023, 2024, 2025, 2026.",
  },

  // ===== HONEST no-video rows (the deep notes ARE the source) =====
  {
    id: "sm-lec-hydro",
    chapter: "hydro-plugs",
    source: "APP-NOTES",
    title: "Hydrology — no playlist covers it",
    minutes: 0,
    plan: "appnotes",
    note: "Every shared playlist skips hydrology. The deep notes + question reps ARE the course here — do not hunt video for this chapter. φ-index / Thiem / return period are the on-trend engines.",
  },
  {
    id: "sm-lec-wqp",
    chapter: "wqp",
    source: "APP-NOTES",
    title: "WQP block — sealed (already done)",
    minutes: 0,
    plan: "appnotes",
    note: "The WQP block is sealed by prior study (NPTEL L2–6 triaged skip). The IS 10500 pair-table drill in the deep notes is the only work left here.",
  },
];

// ---------------- pure helpers ----------------

/** Lecture refs embedded in a session, by its chapter ids (stable order, deduped). */
export function lecturesForChapters(chapterIds: string[]): SmartLectureRef[] {
  if (!Array.isArray(chapterIds) || chapterIds.length === 0) return [];
  const out: SmartLectureRef[] = [];
  for (const id of chapterIds) {
    for (const l of SMART_LECTURES) {
      if (l.chapter === id && !out.some((x) => x.id === l.id)) {
        out.push(l);
      }
    }
  }
  return out;
}

/** Parse the raw YouTube video id out of any verified URL shape used here. */
export function smartLectureVideoId(url?: string): string | undefined {
  if (!url) return undefined;
  const live = url.match(/youtube\.com\/live\/([a-zA-Z0-9_-]{6,})/);
  if (live) return live[1];
  const v = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (v) return v[1];
  return undefined;
}

/** Privacy-enhanced embed URL for the in-app player. */
export function smartLectureEmbedUrl(url?: string): string | undefined {
  const id = smartLectureVideoId(url);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1` : undefined;
}

/** Plan chip label for the runner. */
export const SMART_LECTURE_PLAN_LABEL: Record<SmartLecturePlan, string> = {
  notes: "TAKE NOTES",
  watch: "WATCH-ONLY",
  ondemand: "ON-DEMAND",
  appnotes: "APP NOTES = SOURCE",
};
