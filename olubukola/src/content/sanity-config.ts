/**
 * Sanity project the site reads from. These values are public (the dataset
 * is public and read-only), so they live in code. Keep in sync with
 * sanity/env.ts.
 *
 * Until `projectId` is set, the site shows the built-in content in
 * fallback.ts and makes no requests to Sanity.
 */
export const SANITY = {
  // From sanity.io/manage. Set VITE_SANITY_PROJECT_ID in Vercel, or paste it here.
  projectId:
    (import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined) ?? '',
  dataset:
    (import.meta.env.VITE_SANITY_DATASET as string | undefined) ?? 'production',
  apiVersion: '2025-02-19',
} as const

export const sanityEnabled = /^[a-z0-9]+$/.test(SANITY.projectId)
