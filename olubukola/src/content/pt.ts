/**
 * Tiny converter from simple text to Portable Text (Sanity's rich text),
 * so fallback content stays readable:
 *
 *   pt(`First paragraph with **bold** and a [link](https://example.com).
 *
 *   - bullet one
 *   - bullet two
 *
 *   ### Small heading`)
 *
 * Blank lines separate blocks; a single newline is a line break.
 * Keep this file free of path aliases: the Studio import script uses it too.
 */
import type { PTBlock, PTLinkDef, PTSpan } from './types'

let seq = 0
/** Unique, deterministic key for array items */
export const k = (prefix = 'k') => `${prefix}${(seq++).toString(36)}`

function parseInline(text: string, blockKey: string) {
  const children: Array<PTSpan> = []
  const markDefs: Array<PTLinkDef> = []
  const token = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  let n = 0
  const push = (t: string, marks: Array<string> = []) => {
    if (t)
      children.push({
        _type: 'span',
        _key: `${blockKey}s${n++}`,
        text: t,
        marks,
      })
  }
  for (const match of text.matchAll(token)) {
    push(text.slice(last, match.index))
    const m = match[0]
    if (m.startsWith('**')) {
      push(m.slice(2, -2), ['strong'])
    } else {
      const [, label, href] = /\[([^\]]+)\]\(([^)]+)\)/.exec(m) ?? []
      const linkKey = `${blockKey}l${markDefs.length}`
      markDefs.push({ _type: 'link', _key: linkKey, href })
      push(label, [linkKey])
    }
    last = match.index + m.length
  }
  push(text.slice(last))
  if (children.length === 0) push(' ')
  return { children, markDefs }
}

function block(
  text: string,
  extra: Partial<Pick<PTBlock, 'style' | 'listItem' | 'level'>> = {}
): PTBlock {
  const _key = k('b')
  const { children, markDefs } = parseInline(text, _key)
  return { _type: 'block', _key, style: 'normal', markDefs, children, ...extra }
}

export function pt(source: string): Array<PTBlock> {
  const blocks: Array<PTBlock> = []
  const paragraphs = source
    .trim()
    .split(/\n\s*\n/)
    .map((p) =>
      p
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
    )

  for (const lines of paragraphs) {
    if (lines.every((l) => l.startsWith('- '))) {
      for (const l of lines) {
        blocks.push(block(l.slice(2), { listItem: 'bullet', level: 1 }))
      }
    } else if (lines.length === 1 && lines[0].startsWith('### ')) {
      blocks.push(block(lines[0].slice(4), { style: 'h3' }))
    } else {
      blocks.push(block(lines.join('\n')))
    }
  }
  return blocks
}
