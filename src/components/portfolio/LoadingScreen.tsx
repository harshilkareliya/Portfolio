import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[#0B1120]"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand shadow-glow">
              <span className="font-display text-2xl font-bold text-white">HK</span>
              <span className="absolute inset-0 rounded-2xl ring-1 ring-white/30 animate-pulse-glow" />
            </div>
            <div className="text-xs uppercase tracking-[0.4em] text-cyan-300">
              Loading
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
