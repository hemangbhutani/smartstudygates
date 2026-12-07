"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ConfettiPiece {
  id: number;
  x: number; // percentage 0-100
  delay: number;
  duration: number;
  emoji: string;
  size: number;
  drift: number;
}

const EMOJIS = ["🎉", "🎊", "✨", "⭐", "🏆", "🌟", "💫", "🎈"];

/** Generate confetti pieces for a celebration burst. */
function makeConfetti(count = 24): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.3,
    duration: 1.5 + Math.random() * 1.5,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    size: 16 + Math.random() * 16,
    drift: (Math.random() - 0.5) * 60,
  }));
}

interface CelebrationOverlayProps {
  /** Trigger key — when this changes, a new celebration fires. */
  trigger: string | number | null;
  title?: string;
  subtitle?: string;
  onDone?: () => void;
}

/**
 * Full-screen celebration overlay with confetti + message.
 * Shows for ~3s then auto-dismisses. Fires whenever `trigger` changes to a truthy value.
 */
export function CelebrationOverlay({
  trigger,
  title = "Goal Achieved!",
  subtitle,
  onDone,
}: CelebrationOverlayProps) {
  const [show, setShow] = React.useState(false);
  const [pieces, setPieces] = React.useState<ConfettiPiece[]>([]);
  const prevTrigger = React.useRef<string | number | null>(null);

  React.useEffect(() => {
    // Only fire on positive trigger values (not the initial 0)
    if (
      trigger !== null &&
      trigger !== undefined &&
      Number(trigger) > 0 &&
      trigger !== prevTrigger.current
    ) {
      prevTrigger.current = trigger;
      setPieces(makeConfetti(28));
      setShow(true);
      const id = setTimeout(() => {
        setShow(false);
        onDone?.();
      }, 3500);
      return () => clearTimeout(id);
    }
  }, [trigger, onDone]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
          onClick={() => setShow(false)}
        >
          {/* Confetti */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {pieces.map((p) => (
              <motion.div
                key={p.id}
                initial={{
                  top: "-10%",
                  left: `${p.x}%`,
                  opacity: 1,
                  rotate: 0,
                }}
                animate={{
                  top: "110%",
                  left: `${p.x + p.drift}%`,
                  opacity: [1, 1, 0],
                  rotate: 360 * (Math.random() > 0.5 ? 1 : -1) * 3,
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: "easeIn",
                }}
                className="absolute"
                style={{ fontSize: `${p.size}px` }}
              >
                {p.emoji}
              </motion.div>
            ))}
          </div>

          {/* Message card */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative z-10 mx-4 max-w-sm rounded-2xl border-2 border-emerald-300 bg-background p-6 text-center shadow-2xl dark:border-emerald-700"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
              className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-emerald-500 to-teal-500 text-3xl shadow-lg"
            >
              🏆
            </motion.div>
            <h2 className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-2xl font-extrabold text-transparent">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
            ) : null}
            <button
              onClick={() => setShow(false)}
              className="mt-4 rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Continue
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
