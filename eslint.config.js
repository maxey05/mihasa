import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['dist', 'coverage', 'playwright-report', 'test-results', 'docs'],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['error', { allowConstantExport: true }],
      'no-console': 'error',
    },
  },
  {
    files: ['src/components/ui/**'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  {
    files: ['src/lib/log.ts'],
    rules: {
      'no-console': 'off',
    },
  },
  {
    files: ['src/domain/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react', message: 'src/domain must stay pure TypeScript.' },
            { name: 'react-dom', message: 'src/domain must stay pure TypeScript.' },
            { name: '@supabase/supabase-js', message: 'src/domain must not use supabase-js.' },
          ],
          patterns: [
            { regex: '^react(/|-dom/)', message: 'src/domain must stay pure TypeScript.' },
            { regex: '^@supabase/', message: 'src/domain must not use supabase-js.' },
            {
              regex: '^@/features(/|$)',
              message: 'src/domain must not import from features.',
            },
          ],
        },
      ],
    },
  },
)
