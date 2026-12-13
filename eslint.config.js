import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['build/', '.react-router/', '.yarn/']),
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite({
        allowExportNames: [
          'meta', 'links', 'headers', 'handle',
          'loader', 'clientLoader', 'action', 'clientAction',
          'middleware', 'clientMiddleware', 'shouldRevalidate',
        ],
      }),
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
