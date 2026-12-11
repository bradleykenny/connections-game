"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

const THEME_COLORS = ["--color-1", "--color-2", "--neutral-5", "--neutral-9"];

// Win celebration in the theme's colours. Skipped for reduced motion.
export default function Confetti() {
  const [colors, setColors] = useState<string[] | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const styles = getComputedStyle(document.documentElement);
    setColors(THEME_COLORS.map((name) => styles.getPropertyValue(name).trim()));
  }, []);

  if (!colors) return null;

  return (
    <ReactConfetti
      colors={colors}
      recycle={false}
      numberOfPieces={300}
      className="!fixed inset-0"
    />
  );
}
