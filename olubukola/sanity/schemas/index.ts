import {
  artistryPage,
  certificatesPage,
  homePage,
  siteSettings,
  workPage,
} from './pages'
import {
  caseHeading,
  caseImage,
  certificate,
  dataTable,
  imageText,
  processSteps,
  project,
  testimonial,
  thankYou,
} from './collections'
import { linkItem, sectionHeading, step } from './shared'

/** One document of each of these exists, with a fixed id equal to its type */
export const SINGLETONS = [
  'siteSettings',
  'homePage',
  'workPage',
  'certificatesPage',
  'artistryPage',
] as const

export const schemaTypes = [
  // pages (singletons)
  siteSettings,
  homePage,
  workPage,
  certificatesPage,
  artistryPage,
  // collections
  project,
  testimonial,
  certificate,
  // building blocks
  sectionHeading,
  linkItem,
  step,
  caseHeading,
  caseImage,
  processSteps,
  imageText,
  dataTable,
  thankYou,
]
