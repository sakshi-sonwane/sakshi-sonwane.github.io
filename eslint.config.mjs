import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

// Next 16 dropped `next lint`, and eslint-config-next now ships flat config
// arrays directly, so this is a plain ESLint 9 config.
const config = [
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts', '.agents/**'] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Destructuring is how the polymorphic Button strips its own props before
      // spreading the rest onto the element, so underscore-prefixed leftovers
      // are deliberate.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
];

export default config;
