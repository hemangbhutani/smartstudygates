// ============================================================
// HYDROLOGY SPRINT — DAYS 8-12
// GATE ES 2027 · Section 4 · Water Resources and Env. Hydraulics
// D8 precipitation & measurement · D9 abstractions+runoff+hydrographs
// D10 flood estimation & frequency · D11 wells & groundwater
// D12 streamflow measurement + hydro weekly test (weak-spot sweep)
// ============================================================

import type { WaterDayContent } from "./types";
import { HYDRO_DAY_11 } from "./water-days-hydro-d11";
import { HYDRO_DAY_8 } from "./water-days-hydro-d8";
import { HYDRO_DAY_10 } from "./water-days-hydro-d10";
import { HYDRO_DAY_9 } from "./water-days-hydro-d9";
import { HYDRO_DAY_12 } from "./water-days-hydro-d12";

export const DAYS_GATE_SECTION =
  "Section 4 · Water Resources and Environmental Hydraulics";

export const HYDRO_DAYS: WaterDayContent[] = [
  // ------------------------------------------------ DAY 8
  // deep rebuild — see hydro day 8 file
  HYDRO_DAY_8,

  // ------------------------------------------------ DAY 9
  // deep rebuild — see hydro day 9 file
  HYDRO_DAY_9,

  // ------------------------------------------------ DAY 10
  // deep rebuild — see hydro day 10 file
  HYDRO_DAY_10,

  // ------------------------------------------------ DAY 11
  // Deep rebuild (wells & groundwater, WQP-Day-1 rich blocks) — water-days-hydro-d11.ts
  HYDRO_DAY_11,

  // ------------------------------------------------ DAY 12
  // deep rebuild — see hydro day 12 file
  HYDRO_DAY_12,
];
