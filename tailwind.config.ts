import type { Config } from "tailwindcss";

// Every key below resolves to a Photo Sharing V2 variable in app/globals.css.
// Tailwind's default type, radius, shadow and weight scales are replaced, so
// only theme keys resolve.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      none: "var(--color-none)",
      "color-1": "var(--color-1)",
      "color-1-transparent": "var(--color-1-transparent)",
      "color-2": "var(--color-2)",
      "color-2-transparent": "var(--color-2-transparent)",
      "neutral-1": "var(--neutral-1)",
      "neutral-2": "var(--neutral-2)",
      "neutral-3": "var(--neutral-3)",
      "neutral-3-transparent": "var(--neutral-3-transparent)",
      "neutral-4": "var(--neutral-4)",
      "neutral-5": "var(--neutral-5)",
      "neutral-6": "var(--neutral-6)",
      "neutral-7": "var(--neutral-7)",
      "neutral-8": "var(--neutral-8)",
      "neutral-9": "var(--neutral-9)",
      "neutral-10": "var(--neutral-10)",
      success: "var(--success)",
      warning: "var(--warning)",
      error: "var(--error)",
      "on-primary": "var(--on-primary)",
      popup: "var(--popup-surface)",
      focus: "var(--focus-ring)",
      tile: {
        DEFAULT: "var(--tile)",
        hover: "var(--tile-hover)",
        selected: "var(--tile-selected)",
        "on-selected": "var(--on-tile-selected)",
      },
      "group-1": { DEFAULT: "var(--group-1)", on: "var(--on-group-1)" },
      "group-2": { DEFAULT: "var(--group-2)", on: "var(--on-group-2)" },
      "group-3": { DEFAULT: "var(--group-3)", on: "var(--on-group-3)" },
      "group-4": { DEFAULT: "var(--group-4)", on: "var(--on-group-4)" },
    },
    fontFamily: {
      sans: "var(--font-ui)",
      heading: "var(--font-brand)",
    },
    fontSize: {
      xxs: [
        "var(--size-xxs)",
        {
          lineHeight: "var(--line-xxs)",
          letterSpacing: "var(--letter-spacing-xxs)",
        },
      ],
      xs: [
        "var(--size-xs)",
        {
          lineHeight: "var(--line-xs)",
          letterSpacing: "var(--letter-spacing-xs)",
        },
      ],
      s: [
        "var(--size-s)",
        {
          lineHeight: "var(--line-s)",
          letterSpacing: "var(--letter-spacing-s)",
        },
      ],
      m: [
        "var(--size-m)",
        {
          lineHeight: "var(--line-m)",
          letterSpacing: "var(--letter-spacing-m)",
        },
      ],
      l: [
        "var(--size-l)",
        {
          lineHeight: "var(--line-l)",
          letterSpacing: "var(--letter-spacing-l)",
        },
      ],
      xl: [
        "var(--size-xl)",
        {
          lineHeight: "var(--line-xl)",
          letterSpacing: "var(--letter-spacing-xl)",
        },
      ],
      xxl: [
        "var(--size-xxl)",
        {
          lineHeight: "var(--line-xxl)",
          letterSpacing: "var(--letter-spacing-xxl)",
        },
      ],
    },
    fontWeight: {
      regular: "var(--weight-ui-regular)",
      medium: "var(--weight-ui-medium)",
      heavy: "var(--weight-ui-heavy)",
    },
    borderRadius: {
      zero: "var(--radius-zero)",
      xs: "var(--radius-xs)",
      s: "var(--radius-s)",
      m: "var(--radius-m)",
      l: "var(--radius-l)",
      xl: "var(--radius-xl)",
      full: "var(--radius-full)",
    },
    boxShadow: {
      none: "var(--shadow-none)",
      s: "var(--shadow-s)",
      m: "var(--shadow-m)",
      l: "var(--shadow-l)",
    },
    extend: {
      spacing: {
        zero: "var(--space-zero)",
        xxs: "var(--space-xxs)",
        xs: "var(--space-xs)",
        s: "var(--space-s)",
        m: "var(--space-m)",
        l: "var(--space-l)",
        xl: "var(--space-xl)",
        xxl: "var(--space-xxl)",
      },
      transitionDuration: {
        DEFAULT: "var(--motion-duration)",
        large: "var(--motion-large-duration)",
      },
      transitionTimingFunction: {
        DEFAULT: "var(--motion-easing)",
        large: "var(--motion-large-easing)",
      },
      translate: {
        press: "var(--motion-press-distance)",
      },
    },
  },
  plugins: [],
};

export default config;
