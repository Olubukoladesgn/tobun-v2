import { Fragment } from 'react'
import { Accent } from '../site/primitives'
import type { ImgHTMLAttributes, ReactNode } from 'react'
import type { Img, PTBlock, PTSpan } from '@/content/types'
import { imageSrcSet, imageUrl } from '@/content/client'

/**
 * Renders editor text where *asterisks* mark the purple italic accent
 * and line breaks start a new line:
 *   "Curious by nature\n*Creative by practice*"
 */
export function AccentText({
  text,
  colorOnly = false,
}: {
  text: string
  /** Only recolour the accent (for headings that are already italic) */
  colorOnly?: boolean
}) {
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(/(\*[^*]+\*)/g).map((part, pi) =>
            part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
              colorOnly ? (
                <span key={pi} className="text-accent">
                  {part.slice(1, -1)}
                </span>
              ) : (
                <Accent key={pi}>{part.slice(1, -1)}</Accent>
              )
            ) : (
              part
            )
          )}
        </Fragment>
      ))}
    </>
  )
}

/** <img> that serves resized WebP/AVIF from Sanity, or the local file */
export function SmartImage({
  img,
  sizes = '100vw',
  ...rest
}: { img: Img | null | undefined; sizes?: string } & Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'alt'
>) {
  if (!img?.url) return null
  return (
    <img
      src={imageUrl(img, 1600)}
      srcSet={imageSrcSet(img)}
      sizes={sizes}
      alt={img.alt}
      width={img.width}
      height={img.height}
      {...rest}
    />
  )
}

/* ---------- Portable Text ---------- */

function Span({ span, block }: { span: PTSpan; block: PTBlock }) {
  // Line breaks typed inside a paragraph
  let node: ReactNode = span.text
    .split('\n')
    .map((t, i) => (i === 0 ? t : [<br key={i} />, t]))

  for (const mark of span.marks ?? []) {
    if (mark === 'strong')
      node = <strong className="font-semibold">{node}</strong>
    else if (mark === 'em') node = <em>{node}</em>
    else {
      const def = block.markDefs?.find((d) => d._key === mark)
      if (def?.href) {
        const external = /^https?:/.test(def.href)
        node = (
          <a
            href={def.href}
            className="underline-offset-4 hover:underline"
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            {node}
          </a>
        )
      }
    }
  }
  return <>{node}</>
}

function BlockContent({ block }: { block: PTBlock }) {
  return (
    <>
      {block.children.map((span) => (
        <Span key={span._key} span={span} block={block} />
      ))}
    </>
  )
}

/**
 * Renders Portable Text blocks: paragraphs, h3/h4, bullet and numbered lists,
 * bold, italic and links.
 */
export function PortableText({ blocks }: { blocks: Array<PTBlock> }) {
  const out: Array<ReactNode> = []
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i]
    if (block.listItem) {
      const list: Array<PTBlock> = []
      while (i < blocks.length && blocks[i].listItem === block.listItem) {
        list.push(blocks[i])
        i++
      }
      i--
      const Tag = block.listItem === 'number' ? 'ol' : 'ul'
      out.push(
        <Tag
          key={block._key}
          className={`flex flex-col gap-2 pl-6 marker:text-sm ${Tag === 'ol' ? 'list-decimal' : 'list-disc'}`}
        >
          {list.map((item) => (
            <li key={item._key}>
              <BlockContent block={item} />
            </li>
          ))}
        </Tag>
      )
    } else if (block.style === 'h3' || block.style === 'h4') {
      const Tag = block.style
      out.push(
        <Tag key={block._key} className="text-xl font-semibold">
          <BlockContent block={block} />
        </Tag>
      )
    } else {
      out.push(
        <p key={block._key}>
          <BlockContent block={block} />
        </p>
      )
    }
  }
  return <>{out}</>
}
