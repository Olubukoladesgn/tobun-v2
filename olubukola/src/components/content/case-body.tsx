import { Reveal } from '../motion/reveal'
import { CaseHeading, ProcessCards, Prose, ThankYou } from '../site/case-study'
import { PortableText, SmartImage } from './rich'
import type { ReactNode } from 'react'
import type {
  BodyItem,
  CaseHeadingBlock,
  CaseImageBlock,
  DataTableBlock,
  ImageSize,
  ImageTextBlock,
  PTBlock,
} from '@/content/types'

/** Width of each image size option in the Studio */
const SIZE_CLASS: Record<ImageSize, string> = {
  logo: 'h-9 w-auto md:h-12',
  small: 'w-full max-w-[380px]',
  medium: 'w-full max-w-[560px]',
  large: 'w-full max-w-[760px]',
  xl: 'w-full max-w-[1120px]',
  full: 'w-full',
}

const SIZE_HINT: Record<ImageSize, string> = {
  logo: '200px',
  small: '(min-width: 640px) 380px, 100vw',
  medium: '(min-width: 640px) 560px, 100vw',
  large: '(min-width: 840px) 760px, 100vw',
  xl: '(min-width: 1200px) 1120px, 100vw',
  full: '(min-width: 1264px) 1200px, 100vw',
}

function CaseImage({ block }: { block: CaseImageBlock }) {
  if (!block.image?.url) return null
  const size = block.size in SIZE_CLASS ? block.size : 'full'
  const rounded = block.rounded
    ? size === 'full'
      ? 'rounded-2xl'
      : 'rounded-xl'
    : ''
  const img = (
    <SmartImage
      img={block.image}
      sizes={SIZE_HINT[size]}
      loading="lazy"
      className={`h-auto ${SIZE_CLASS[size]} ${rounded} ${block.align === 'center' ? 'mx-auto' : ''}`}
    />
  )
  if (size === 'logo') return <div className="mt-2">{img}</div>
  return (
    <Reveal className="mt-8">
      <figure>
        {img}
        {block.caption && (
          <figcaption className="mt-3 text-sm text-neutral-500">
            {block.caption}
          </figcaption>
        )}
      </figure>
    </Reveal>
  )
}

function DataTable({ block }: { block: DataTableBlock }) {
  return (
    <div className="mt-14 overflow-x-auto">
      <table className="min-w-[560px] text-left">
        {block.headers.length > 0 && (
          <thead>
            <tr className="text-base font-semibold md:text-lg">
              {block.headers.map((h, i) => (
                <th key={i} className="pr-16 pb-2 font-semibold last:pr-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody className="text-sm text-[#333] md:text-base">
          {block.rows.map((row, ri) => (
            <tr key={row._key ?? ri}>
              {row.cells.map((cell, ci) => (
                <td key={ci} className="py-2 pr-16 last:pr-0">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Rich text plus headings, used by the body and by image+text columns */
function Flow({
  items,
  headingClass,
}: {
  items: Array<PTBlock | CaseHeadingBlock>
  headingClass: string
}) {
  const out: Array<ReactNode> = []
  let run: Array<PTBlock> = []
  const flush = () => {
    if (run.length) {
      out.push(
        <Prose key={run[0]._key} className="mt-6">
          <PortableText blocks={run} />
        </Prose>
      )
      run = []
    }
  }
  for (const item of items) {
    if (item._type === 'block') {
      run.push(item)
    } else {
      flush()
      out.push(
        <CaseHeading
          key={item._key}
          title={item.title}
          accent={item.accent}
          className={headingClass}
        />
      )
    }
  }
  flush()
  return <>{out}</>
}

function ImageText({ block }: { block: ImageTextBlock }) {
  const image = (
    <Reveal variant={block.imageSide === 'right' ? 'right' : 'left'}>
      <SmartImage
        img={block.image}
        sizes="(min-width: 1024px) 560px, 100vw"
        loading="lazy"
        className="h-auto w-full rounded-xl"
      />
    </Reveal>
  )
  const text = (
    <div className="[&>*:first-child]:mt-0">
      <Flow items={block.content} headingClass="mt-12" />
    </div>
  )
  return (
    <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-14">
      {block.imageSide === 'right' ? (
        <>
          {text}
          {image}
        </>
      ) : (
        <>
          {image}
          {text}
        </>
      )}
    </div>
  )
}

/** Renders a case study's body: text, headings, images and other blocks */
export function CaseBodyContent({ items }: { items: Array<BodyItem> }) {
  const out: Array<ReactNode> = []
  let run: Array<PTBlock | CaseHeadingBlock> = []
  const flush = () => {
    if (run.length) {
      out.push(
        <Flow
          key={`flow-${run[0]._key}`}
          items={run}
          headingClass="mt-16 md:mt-20"
        />
      )
      run = []
    }
  }

  for (const item of items) {
    switch (item._type) {
      case 'block':
      case 'caseHeading':
        run.push(item)
        continue
      default:
        flush()
    }
    switch (item._type) {
      case 'caseImage':
        out.push(<CaseImage key={item._key} block={item} />)
        break
      case 'processSteps':
        out.push(
          <div key={item._key} className="mt-10">
            <ProcessCards steps={item.steps} />
          </div>
        )
        break
      case 'imageText':
        out.push(<ImageText key={item._key} block={item} />)
        break
      case 'dataTable':
        out.push(<DataTable key={item._key} block={item} />)
        break
      case 'thankYou':
        out.push(
          <ThankYou key={item._key}>
            {item.content?.length ? (
              <div className="flex flex-col gap-2">
                <PortableText blocks={item.content} />
              </div>
            ) : null}
          </ThankYou>
        )
        break
    }
  }
  flush()

  return <div className="[&>*:first-child]:mt-0">{out}</div>
}
