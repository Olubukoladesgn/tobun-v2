import { tanstackConfig } from '@tanstack/eslint-config'

export default [
  ...tanstackConfig,
  {
    ignores: [
      'eslint.config.js',
      'sanity/**',
      'src/routeTree.gen.ts',
      '.output/**',
      '.tanstack/**',
    ],
  },
]
