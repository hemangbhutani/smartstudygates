// ============================================================
// WATER SUPPLY SPRINT — DAYS 13-16
// GATE ES 2027 · Section 5 · Water & Wastewater Treatment and Mgmt
// D13 demand/intakes · D14 quality+coagulation+sedimentation
// D15 filtration/disinfection/softening · D16 distribution + test
// ============================================================

import type { WaterDayContent } from "./types";
import { WS_DAY_13 } from "./water-days-ws-d13";
import { WS_DAY_14 } from "./water-days-ws-d14";
import { WS_DAY_15 } from "./water-days-ws-d15";
import { WS_DAY_16 } from "./water-days-ws-d16";

export const DAYS_GATE_SECTION =
  "Section 5 · Water & Wastewater Treatment and Management";

export const WS_DAYS: WaterDayContent[] = [
  // ------------------------------------------------ DAY 13
  // Deep rebuild (11 topic-wise sections, WQP-Day-1 rich blocks) — see
  // water-days-ws-d13.ts. Water demand → population forecasting → intakes → pumps.
  WS_DAY_13,

  // ------------------------------------------------ DAY 14
  // deep rebuild — see ws day 14 file
  WS_DAY_14,

  // ------------------------------------------------ DAY 15
  // deep rebuild — see ws day 15 file
  WS_DAY_15,

  // ------------------------------------------------ DAY 16
  // deep rebuild — see ws day 16 file
  WS_DAY_16,
];
