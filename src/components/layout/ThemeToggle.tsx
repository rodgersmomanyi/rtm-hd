"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const noopSubscribe = () => () => {};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  // The theme is unknown on the server: false there and during hydration,
  // true on every client render after it.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border)] hover:border-brand-orange transition-colors duration-200 text-[var(--fg)] hover:text-brand-orange"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      whileTap={{ scale: 0.9 }}
      animate={{ rotate: isDark ? 0 : 180 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      {isDark ? <Moon size={16} /> : <Sun size={16} />}
    </motion.button>
  );
}
