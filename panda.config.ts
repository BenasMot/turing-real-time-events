import { defineConfig } from "@pandacss/dev";

/**
 * Panda CSS config
 *
 * Goal: move styling towards a small internal component library (Box/Text/Button/etc)
 * with tokenized, consistent defaults. Tokens below mirror the values currently
 * defined in `src/app/globals.css` so we can migrate incrementally.
 */
export default defineConfig({
  // Where Panda should look for style usage (styled/jsx/css/cva/recipes)
  include: ["./src/**/*.{js,jsx,ts,tsx}", "./.storybook/**/*.{js,jsx,ts,tsx}"],
  exclude: ["./node_modules", "./.next", "./dist"],

  // Where generated artifacts should go
  outdir: "src/ui/styled-system",

  // Emit a single CSS file we can import once (e.g. in `src/app/layout.tsx`)
  preflight: true,

  // Common defaults
  jsxFramework: "react",
  strictTokens: false, // allow raw values during migration; we can tighten later

  theme: {
    extend: {
      /**
       * Tokens: keep these aligned with `src/app/globals.css` (current design tokens).
       * Naming is "semantic-first" where it helps, with a small set of raw palette values.
       */
      tokens: {
        colors: {
          // Raw palette (mirrors --color-*)
          black: {
            12: { value: "#202128" },
            15: { value: "#292a32" },
            18: { value: "#2e3038" },
            22: { value: "#373842" },
            26: { value: "#41424b" },
          },
          grey: {
            50: { value: "#7a7c85" },
            92: { value: "#e0e0e1" },
          },
          purple: {
            DEFAULT: { value: "#673aff" },
            light: { value: "#808cf4" },
          },
          red: {
            DEFAULT: { value: "#ca4365" },
          },
          yellow: {
            DEFAULT: { value: "#d79053" },
            2: { value: "#b08b69" },
          },

          // Semantic aliases (mirrors --app-* and --text-*)
          appBg: { value: "#202128" }, // --app-bg
          surface: { value: "#292a32" }, // --app-surface
          surface2: { value: "#2e3038" }, // --app-surface-2
          surface3: { value: "#373842" }, // --app-surface-3
          surface4: { value: "#41424b" }, // --app-surface-4

          textPrimary: { value: "#e0e0e1" }, // --text-primary
          textSecondary: { value: "#7a7c85" }, // --text-secondary

          borderSubtle: { value: "rgba(255, 255, 255, 0.06)" }, // --border-subtle
          divider: { value: "rgba(255, 255, 255, 0.08)" }, // --divider
        },

        radii: {
          // Keep small radii in tokens; you can still pass raw values (strictTokens=false)
          sm: { value: "8px" },
          md: { value: "12px" },
          lg: { value: "16px" },
          // Useful for pills/labels
          full: { value: "9999px" },
        },

        spacing: {
          1: { value: "4px" },
          2: { value: "8px" },
          3: { value: "12px" },
          4: { value: "16px" },
          5: { value: "20px" },
          6: { value: "24px" },
          7: { value: "32px" },
          8: { value: "40px" },
          9: { value: "48px" },
        },

        shadows: {
          elevated: { value: "0 18px 60px rgba(0, 0, 0, 0.45)" },
        },

        fontSizes: {
          // Align with existing usage in CSS modules (13/14/16)
          sm: { value: "13px" },
          md: { value: "14px" },
          lg: { value: "16px" },
        },

        lineHeights: {
          sm: { value: "16px" },
          md: { value: "21px" },
          lg: { value: "24px" },
        },
      },

      semanticTokens: {
        colors: {
          bg: { value: "{colors.appBg}" },
          fg: { value: "{colors.textPrimary}" },

          cardBg: { value: "{colors.surface3}" },
          cardFg: { value: "{colors.textPrimary}" },

          accent: { value: "{colors.purple}" },
          focusRing: { value: "{colors.purple.light}" },

          danger: { value: "{colors.red}" },
          warning: { value: "{colors.yellow}" },
        },
        // NOTE: avoid a self-referential shadow mapping (token -> semantic token with same path).
        // Use `shadows.elevated` directly in recipes/components.
      },
    },
  },
});
