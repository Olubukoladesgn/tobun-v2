/**
 * Copies the website's current content and images into Sanity.
 *
 *   npm run import-content            # only creates documents that don't exist yet
 *   npm run import-content:replace    # overwrites existing ones (careful: loses edits)
 *
 * Runs with your own Sanity login (`npx sanity login` first), no API token needed.
 */
import { createReadStream } from 'node:fs'
import { access } from 'node:fs/promises'
import path from 'node:path'
import { getCliClient } from 'sanity/cli'
import { fallbackContent } from '../../src/content/fallback'
import { toSanityDocuments } from './to-sanity'

const client = getCliClient({ apiVersion: '2025-02-19' })
const replace = process.argv.includes('--replace')
const publicDir = path.resolve(process.cwd(), '../public')

const uploaded = new Map<string, Promise<string>>()

function upload(publicPath: string): Promise<string> {
  const cached = uploaded.get(publicPath)
  if (cached) return cached
  const file = path.join(publicDir, publicPath)
  const job = access(file)
    .then(() =>
      client.assets.upload('image', createReadStream(file), {
        filename: path.basename(file),
      })
    )
    .then((asset) => {
      console.log(`  ↑ ${publicPath}`)
      return asset._id
    })
  uploaded.set(publicPath, job)
  return job
}

async function main() {
  console.log(
    `Project ${client.config().projectId}, dataset ${client.config().dataset}`
  )
  console.log('Uploading images…')
  const docs = await toSanityDocuments(fallbackContent, upload)

  const tx = client.transaction()
  for (const doc of docs) {
    if (replace) tx.createOrReplace(doc)
    else tx.createIfNotExists(doc)
  }
  await tx.commit()

  console.log(
    `\nDone: ${docs.length} documents ${replace ? 'written (replaced)' : 'created where missing'}, ${uploaded.size} images.`
  )
  if (!replace) {
    console.log(
      'Existing documents were left untouched. Use import-content:replace to overwrite them.'
    )
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
