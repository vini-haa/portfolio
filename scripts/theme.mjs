import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const themes = {
  A: 'a-clean-slate.json',
  B: 'b-warm-light.json',
  C: 'c-soft-indigo.json',
  dark: null, // restore original
};

const arg = process.argv[2]?.toUpperCase();

if (!arg || !themes.hasOwnProperty(arg)) {
  console.log('Usage: node scripts/theme.mjs [A|B|C|dark]');
  console.log('  A    — Clean Slate (minimalista, azul)');
  console.log('  B    — Warm Light (acolhedor, esmeralda)');
  console.log('  C    — Soft Indigo (profissional, indigo)');
  console.log('  dark — Restaura o tema escuro original');
  process.exit(1);
}

// Original dark theme values
const darkTheme = {
  css: {
    '--bg-primary': '#0c0c0e',
    '--bg-secondary': '#141416',
    '--bg-tertiary': '#1a1a1c',
    '--accent': '#2dd4bf',
    '--accent-glow': 'rgba(45, 212, 191, 0.15)',
    '--text-primary': '#e8e8ed',
    '--text-secondary': '#6b7280',
    '--text-muted': '#3f3f46',
    '--border': '#1f1f23',
    '--border-hover': 'rgba(45, 212, 191, 0.3)',
  },
  tailwind: {
    'bg-primary': '#0c0c0e',
    'bg-secondary': '#141416',
    'bg-tertiary': '#1a1a1c',
    'accent': '#2dd4bf',
    'accent-glow': 'rgba(45, 212, 191, 0.15)',
    'text-primary': '#e8e8ed',
    'text-secondary': '#6b7280',
    'text-muted': '#3f3f46',
    'border': '#1f1f23',
    'border-hover': 'rgba(45, 212, 191, 0.3)',
  },
  fontDisplay: 'var(--font-geist-mono)',
  htmlClass: 'dark',
};

let theme;
if (arg === 'DARK') {
  theme = darkTheme;
  console.log('Restoring dark theme...');
} else {
  const file = resolve(root, 'themes', themes[arg]);
  theme = JSON.parse(readFileSync(file, 'utf-8'));
  console.log(`Applying theme: ${theme.name} — ${theme.description}`);
}

// 1. Update globals.css
const cssVars = Object.entries(theme.css || theme.tailwind)
  .map(([k, v]) => `    ${k}: ${v};`)
  .join('\n');

const globalsCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
${cssVars}
  }

  * {
    border-color: var(--border);
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    font-family: var(--font-geist-sans), sans-serif;
  }

  ::selection {
    background-color: var(--accent-glow);
    color: var(--accent);
  }

  /* Scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: var(--bg-primary);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--border);
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--text-muted);
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
`;

writeFileSync(resolve(root, 'app/globals.css'), globalsCss);
console.log('  ✓ app/globals.css updated');

// 2. Update tailwind.config.ts
const tw = theme.tailwind || theme.css;
const fontDisplay = theme.fontDisplay || 'var(--font-geist-sans)';

const tailwindConfig = `import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "${tw['bg-primary']}",
          secondary: "${tw['bg-secondary']}",
          tertiary: "${tw['bg-tertiary']}",
        },
        accent: {
          DEFAULT: "${tw['accent']}",
          glow: "${tw['accent-glow']}",
        },
        text: {
          primary: "${tw['text-primary']}",
          secondary: "${tw['text-secondary']}",
          muted: "${tw['text-muted']}",
        },
        border: {
          DEFAULT: "${tw['border']}",
          hover: "${tw['border-hover']}",
        },
      },
      fontFamily: {
        display: ["${fontDisplay}", "sans-serif"],
        body: ["var(--font-geist-sans)", "sans-serif"],
        code: ["'Fira Code'", "monospace"],
      },
      animation: {
        pulse: "pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
`;

writeFileSync(resolve(root, 'tailwind.config.ts'), tailwindConfig);
console.log('  ✓ tailwind.config.ts updated');

// 3. Update layout.tsx — swap html className
const layoutPath = resolve(root, 'app/[locale]/layout.tsx');
let layout = readFileSync(layoutPath, 'utf-8');

const htmlClass = theme.htmlClass ?? '';
layout = layout.replace(
  /className="[^"]*">\s*\n\s*<head>/,
  `className="${htmlClass}">\n      <head>`
);

writeFileSync(layoutPath, layout);
console.log('  ✓ app/[locale]/layout.tsx updated');

console.log('\nDone! Restart npm run dev to see the changes.');
