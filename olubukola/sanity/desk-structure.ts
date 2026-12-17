import { CaseIcon, CheckmarkCircleIcon, CommentIcon } from '@sanity/icons'
import type { StructureResolver } from 'sanity/structure'

const singleton = (
  S: Parameters<StructureResolver>[0],
  id: string,
  title: string
) =>
  S.listItem()
    .title(title)
    .id(id)
    .child(S.document().schemaType(id).documentId(id).title(title))

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'homePage', 'Home page'),
      singleton(S, 'workPage', 'Work page'),
      singleton(S, 'certificatesPage', 'Certificates page'),
      singleton(S, 'artistryPage', 'Artistry page'),
      S.divider(),
      S.listItem()
        .title('Case studies')
        .icon(CaseIcon)
        .child(
          S.documentTypeList('project')
            .title('Case studies')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
      S.listItem()
        .title('Testimonials')
        .icon(CommentIcon)
        .child(
          S.documentTypeList('testimonial')
            .title('Testimonials')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
      S.listItem()
        .title('Certificates')
        .icon(CheckmarkCircleIcon)
        .child(
          S.documentTypeList('certificate')
            .title('Certificates')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
      S.divider(),
      singleton(S, 'siteSettings', 'Site settings'),
    ])
