"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { setTheme, resolvedTheme } = useTheme();

  if (!mounted) {
    return (
      <div className="w-[88px] h-9 rounded-xl flex items-center justify-center opacity-0">
        <div className="w-4 h-4" />
      </div>
    );
  }

  const currentTheme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <button
      onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
      className="relative flex items-center justify-between gap-2 px-3 h-9 rounded-xl text-muted-foreground bg-muted/60 border border-border hover:text-foreground hover:bg-muted transition-all shadow-sm"
      aria-label="Toggle Theme"
    >
      <span className="text-xs font-medium tracking-wide">Theme</span>
      <div className="relative w-4 h-4 flex items-center justify-center">
        <motion.div
          initial={false}
          animate={{
            scale: currentTheme === "dark" ? 1 : 0,
            opacity: currentTheme === "dark" ? 1 : 0,
            rotate: currentTheme === "dark" ? 0 : -90,
          }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Moon className="w-3.5 h-3.5" />
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            scale: currentTheme === "light" ? 1 : 0,
            opacity: currentTheme === "light" ? 1 : 0,
            rotate: currentTheme === "light" ? 0 : 90,
          }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Sun className="w-3.5 h-3.5" />
        </motion.div>
      </div>
    </button>
  );
}
