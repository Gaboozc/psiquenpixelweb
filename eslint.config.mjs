import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';

// Lógica pura del rediseño: presupuesto de calidad del SPEC (complejidad ≤ 6,
// funciones < 20 líneas, sin console).
const PURE_LOGIC = [
  'src/lib/sagaOrder.js',
  'src/lib/readingFormat.js',
  'src/lib/blogFilters.js',
  'src/lib/newsletterForm.js',
  'src/lib/articleFallback.js',
  'src/lib/siteNav.js',
  'src/lib/heroMedia.js',
  'src/lib/articles.js',
];

// Deuda previa fuera del alcance del rediseño (admin, carrito y XP): reglas
// nuevas del React Compiler que ese código ya incumplía en main. Ver TECH_DEBT.md.
const LEGACY_FILES = [
  'src/components/admin/SagasManager.js',
  'src/components/admin/ContentEditor.js',
  'src/components/ui/XpButton.js',
  'src/context/CartContext.js',
];

const config = [
  ...nextVitals,
  prettier,
  { ignores: ['.next/**', 'node_modules/**', 'public/**', 'next-env.d.ts'] },
  {
    files: LEGACY_FILES,
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/static-components': 'off',
      '@next/next/no-img-element': 'off',
    },
  },
  {
    files: PURE_LOGIC,
    rules: {
      complexity: ['error', 6],
      'max-lines-per-function': ['error', { max: 20, skipBlankLines: true, skipComments: true }],
      'max-params': ['error', 3],
      'no-console': ['error', { allow: ['error'] }],
    },
  },
];

export default config;
