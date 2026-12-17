import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { SANITY_DATASET, SANITY_PROJECT_ID } from './env'
import { SINGLETONS, schemaTypes } from './schemas'
import { deskStructure } from './desk-structure'

const isSingleton = (type: string) =>
  (SINGLETONS as ReadonlyArray<string>).includes(type)

export default defineConfig({
  name: 'default',
  title: 'Olubukola Portfolio',

  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,

  plugins: [structureTool({ structure: deskStructure }), visionTool()],

  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "+" menu
    templates: (templates) =>
      templates.filter(({ schemaType }) => !isSingleton(schemaType)),
  },

  document: {
    // Singletons can be edited and published, but not duplicated or deleted
    actions: (actions, { schemaType }) =>
      isSingleton(schemaType)
        ? actions.filter(
            ({ action }) =>
              action === 'publish' ||
              action === 'discardChanges' ||
              action === 'restore'
          )
        : actions,
  },
})
