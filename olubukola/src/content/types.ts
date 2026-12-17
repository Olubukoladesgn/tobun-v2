/**
 * The shape of all editable content.
 *
 * Sanity documents use exactly these field names, so:
 *  - GROQ queries (queries.ts) project Sanity data into these types,
 *  - fallback.ts is written in these types,
 *  - the Studio import script copies fallback.ts into Sanity as-is
 *    (only images and slugs are converted).
 *
 * Text fields marked "accent" support *asterisks* around the words to
 * highlight in purple italics, and a line break for a new line.
 */

export interface Img {
  url: string
  alt: string
  width?: number
  height?: number
}

/* ---------- Rich text (Portable Text) ---------- */

export interface PTSpan {
  _type: 'span'
  _key: string
  text: string
  marks?: Array<string>
}

export interface PTLinkDef {
  _type: 'link'
  _key: string
  href: string
}

export interface PTBlock {
  _type: 'block'
  _key: string
  style?: 'normal' | 'h3' | 'h4'
  listItem?: 'bullet' | 'number'
  level?: number
  children: Array<PTSpan>
  markDefs?: Array<PTLinkDef>
}

/* ---------- Shared pieces ---------- */

export interface SectionHeading {
  eyebrow: string
  /** accent */
  title: string
  intro?: string
}

export interface LinkItem {
  _key?: string
  label: string
  url: string
}

export interface Step {
  _key?: string
  title: string
  description: string
}

/* ---------- Singletons ---------- */

export interface SiteSettings {
  siteTitle: string
  seoDescription: string
  navTitle: string
  contactEmail: string
  linkedinUrl: string
  footerText: string
  cta: {
    badge: string
    /** accent */
    title: string
    body: string
    note: string
    primaryLabel: string
    secondaryLabel: string
  }
}

export interface HomePage {
  hero: {
    location: string
    /** accent */
    title: string
    intro: string
    primaryLabel: string
    secondaryLabel: string
    status: string
    portrait: Img
    captionLeft: string
    captionRight: string
    researchCard: { label: string; title: string; value: string; note: string }
    ratingCard: { label: string; rating: number; note: string }
  }
  skills: Array<string>
  works: SectionHeading
  practice: {
    heading: SectionHeading
    items: Array<{
      _key?: string
      label: string
      title: string
      description: string
    }>
  }
  about: {
    heading: SectionHeading
    card: {
      image: Img
      label: string
      title: string
      body: string
      links: Array<LinkItem>
    }
    paragraphs: Array<string>
    buttonLabel: string
  }
  flows: { eyebrow: string; title: string; steps: Array<Step> }
  testimonialsHeading: SectionHeading
}

export interface WorkPage {
  title: string
  intro: string
  primaryLabel: string
  secondaryLabel: string
}

export interface CertificatesPage {
  title: string
  intro: string
  badge: Img
}

export interface ArtistryPage {
  title: string
  tagline: string
  tags: Array<string>
  introTitle: string
  intro: Array<string>
  sideImage: Img
  artworks: Array<Img>
  collage: Img
  closingTitle: string
  linkLabel: string
  linkUrl: string
  linkSuffix: string
}

/* ---------- Collections ---------- */

export type TestimonialSource = 'gmail' | 'linkedin' | 'instagram' | 'other'

export interface Testimonial {
  quote: string
  name: string
  role: string
  location: string
  source: TestimonialSource
  /** Link for the source badge; the badge renders without a link when unset */
  href?: string
}

export interface Certificate {
  title: string
  image: Img
  description: string
  /** "Verify Here" link; hidden until set */
  verifyUrl?: string
}

/** Pages a project card may point to instead of its own case study */
export type ProjectLinkTo = '/artistry'

export interface ProjectCard {
  category: string
  title: string
  description: string
  image: Img
  /** Background behind the card image, e.g. #675d59 */
  frameColor: string
}

/* Case-study page building blocks */

export interface CaseHeadingBlock {
  _type: 'caseHeading'
  _key: string
  title: string
  accent: string
}

export type ImageSize = 'logo' | 'small' | 'medium' | 'large' | 'xl' | 'full'

export interface CaseImageBlock {
  _type: 'caseImage'
  _key: string
  /** Empty until an image is uploaded in the Studio */
  image: Img | null
  size: ImageSize
  align?: 'left' | 'center'
  rounded?: boolean
  caption?: string
}

export interface ProcessStepsBlock {
  _type: 'processSteps'
  _key: string
  steps: Array<Step>
}

export interface ImageTextBlock {
  _type: 'imageText'
  _key: string
  image: Img | null
  imageSide: 'left' | 'right'
  /** Text column: rich text and headings */
  content: Array<PTBlock | CaseHeadingBlock>
}

export interface DataTableBlock {
  _type: 'dataTable'
  _key: string
  headers: Array<string>
  rows: Array<{ _key?: string; cells: Array<string> }>
}

export interface ThankYouBlock {
  _type: 'thankYou'
  _key: string
  content?: Array<PTBlock>
}

export type BodyItem =
  | PTBlock
  | CaseHeadingBlock
  | CaseImageBlock
  | ProcessStepsBlock
  | ImageTextBlock
  | DataTableBlock
  | ThankYouBlock

export interface Project {
  /** Short name used in Previous / Next links, e.g. "Numi" */
  name: string
  slug: string
  order: number
  /** Send the card somewhere else instead of /work/<slug> */
  linkTo?: ProjectLinkTo
  tagline: string
  tags: Array<string>
  card: ProjectCard
  body: Array<BodyItem>
}

/** A project with its resolved link, for cards and Previous / Next */
export interface ProjectSummary {
  name: string
  slug: string
  href: string
  card: ProjectCard
}

export interface SiteContent {
  siteSettings: SiteSettings
  homePage: HomePage
  workPage: WorkPage
  certificatesPage: CertificatesPage
  artistryPage: ArtistryPage
  projects: Array<Project>
  testimonials: Array<Testimonial>
  certificates: Array<Certificate>
}
