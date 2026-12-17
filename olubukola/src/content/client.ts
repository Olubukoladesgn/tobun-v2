import { SANITY } from './sanity-config'
import type { Img } from './types'

/**
 * Minimal Sanity reader: GROQ over HTTPS against the public CDN.
 * No SDK needed: https://www.sanity.io/docs/http-query
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(
    `https://${SANITY.projectId}.apicdn.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}`
  )
  url.searchParams.set('query', query)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(`$${key}`, JSON.stringify(value))
  }

  const res = await fetch(url, { headers: { Accept: 'application/json' } })
  if (!res.ok) {
    throw new Error(`Sanity query failed: ${res.status} ${await res.text()}`)
  }
  const body = (await res.json()) as { result: T }
  return body.result
}

const isSanityAsset = (url: string) => url.startsWith('https://cdn.sanity.io/')

/**
 * URL for an image at a given width. Sanity images are resized and
 * converted to WebP/AVIF on the fly; local fallback images are used as-is.
 */
export function imageUrl(img: Img, width?: number) {
  if (!width || !isSanityAsset(img.url)) return img.url
  return `${img.url}?w=${width}&fit=max&auto=format&q=80`
}

/** srcSet for responsive Sanity images (undefined for local images) */
export function imageSrcSet(img: Img, widths = [480, 800, 1200, 1600, 2400]) {
  if (!isSanityAsset(img.url)) return undefined
  const max = img.width ?? Infinity
  const list = widths.filter((w) => w <= max * 1.5)
  return (list.length ? list : [widths[0]])
    .map((w) => `${imageUrl(img, w)} ${w}w`)
    .join(', ')
}
