"use client";

// ============================================================
// GATE ES 2027 · RATTA STRATEGY — standalone app · ENTRY
// ------------------------------------------------------------
// Thin wrapper: page.tsx renders this in "ratta" mode
// (URL: /?app=ratta, opened by the RATTA button in the main
// header). The actual app — provider, shell, sidebar, views —
// lives in ./ratta/. No main-app code is imported or touched.
// ============================================================

import { RattaProvider } from "./ratta/ratta-store";
import { RattaShell } from "./ratta/ratta-shell";

export function RattaAppView({ onExit }: { onExit: () => void }) {
  return (
    <RattaProvider>
      <RattaShell onExit={onExit} />
    </RattaProvider>
  );
}
