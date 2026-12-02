import { tanstackConfig } from '@tanstack/eslint-config'

export default [
  ...tanstackConfig,
  {
    ignores: [
      'eslint.config.js',
      'src/routeTree.gen.ts',
      '.output/**',
      '.tanstack/**',
    ],
  },
]
