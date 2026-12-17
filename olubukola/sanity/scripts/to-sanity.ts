/**
 * Turns the website's built-in content (src/content/fallback.ts) into Sanity
 * documents. Field names already match the schema, so the only changes are:
 *   - images  { url, alt }  →  { _type: 'image', asset: { _ref }, alt }
 *   - slugs   'numi'        →  { _type: 'slug', current: 'numi' }
 *   - every object in an array gets a _key
 *
 * Pure function (uploads are passed in) so it can be tested without Sanity.
 */
import type { SiteContent } from '../../src/content/types'

export interface SanityDoc {
  _id: string
  _type: string
  [key: string]: unknown
}

/** Uploads a file from /public (e.g. "/images/numi/banner.jpg") and returns the asset id */
export type Uploader = (publicPath: string) => Promise<string>

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

const isLocalImage = (v: Record<string, unknown>) =>
  typeof v.url === 'string' && v.url.startsWith('/images/') && 'alt' in v

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export async function toSanityDocuments(
  content: SiteContent,
  upload: Uploader
): Promise<Array<SanityDoc>> {
  let keySeq = 0

  async function convert(value: unknown): Promise<unknown> {
    if (Array.isArray(value)) {
      const items = await Promise.all(value.map(convert))
      return items.map((item) =>
        isObject(item) && !('_key' in item)
          ? { _key: `imp${(keySeq++).toString(36)}`, ...item }
          : item
      )
    }
    if (!isObject(value)) return value
    if (isLocalImage(value)) {
      return {
        _type: 'image',
        asset: { _type: 'reference', _ref: await upload(value.url as string) },
        alt: value.alt,
      }
    }
    const out: Record<string, unknown> = {}
    for (const [key, v] of Object.entries(value)) {
      if (v === undefined) continue
      out[key] = await convert(v)
    }
    return out
  }

  const doc = async (
    _id: string,
    _type: string,
    data: object
  ): Promise<SanityDoc> => ({
    _id,
    _type,
    ...((await convert(data)) as Record<string, unknown>),
  })

  const docs: Array<SanityDoc> = [
    await doc('siteSettings', 'siteSettings', content.siteSettings),
    await doc('homePage', 'homePage', content.homePage),
    await doc('workPage', 'workPage', content.workPage),
    await doc('certificatesPage', 'certificatesPage', content.certificatesPage),
    await doc('artistryPage', 'artistryPage', content.artistryPage),
  ]

  for (const p of content.projects) {
    docs.push({
      ...(await doc(`project-${p.slug}`, 'project', p)),
      slug: { _type: 'slug', current: p.slug },
    })
  }
  for (const [i, t] of content.testimonials.entries()) {
    docs.push(
      await doc(`testimonial-${i + 1}`, 'testimonial', { ...t, order: i + 1 })
    )
  }
  for (const [i, c] of content.certificates.entries()) {
    docs.push(
      await doc(`certificate-${slugify(c.title)}`, 'certificate', {
        ...c,
        order: i + 1,
      })
    )
  }
  return docs
}
