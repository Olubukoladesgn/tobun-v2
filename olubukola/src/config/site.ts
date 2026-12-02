/**
 * Content for the dark portfolio redesign (Figma: "Tobun-Olubukola").
 * Keep copy here so pages stay presentational.
 */
import { ROUTES } from './routes'
import type { FileRouteTypes } from '@/routeTree.gen'

export const CONTACT = {
  EMAIL: 'Tobunolubukola@gmail.com',
  MAILTO: 'mailto:Tobunolubukola@gmail.com',
  LINKEDIN: 'https://www.linkedin.com/in/olubukola-tobun-27747a318',
  TIKTOK: 'https://www.tiktok.com/@olubukola.design',
  DRIBBBLE: 'https://dribbble.com/Olubukola_design',
} as const

export const NAV_LINKS = [
  { label: 'About', to: ROUTES.HOME, hash: 'about' },
  { label: 'Work', to: ROUTES.WORK },
  { label: 'Socials', to: ROUTES.HOME, hash: 'socials' },
  { label: 'Certificates', to: ROUTES.CERTIFICATES },
] as const

export const SKILL_TICKER = [
  'Information Architecture',
  'User Research',
  'Prototyping',
  'UI Design',
  'UX Research',
  'Design System',
  'Usability Testing',
  'Graphics',
  'Empathy',
] as const

export interface SelectedWork {
  category: string
  title: string
  description: string
  image: string
  /** Background of the framed image area, sampled from the design */
  frameColor: string
  to: FileRouteTypes['to']
}

export const SELECTED_WORKS: Array<SelectedWork> = [
  {
    category: 'UI/UX - PRODUCT DESIGN',
    title: 'Digital Experiences',
    description:
      'Designing a seamless digital shopping experience that brings modest fashion, elegance and convenience together',
    image: '/images/home/work-latheevah.png',
    frameColor: '#675d59',
    to: ROUTES.LATHEEVAH,
  },
  {
    category: 'BRANDING- VISUAL IDENTITY',
    title: 'Building Meaningful Brands',
    description:
      'Crafting a distinctive food brand through thoughtful identity design, vibrant visuals and cohesive packaging experiences',
    image: '/images/home/work-numi.png',
    frameColor: '#fcf7e3',
    to: ROUTES.NUMI,
  },
  {
    category: 'UI/UX - PRODUCT DESIGN',
    title: 'Digital Experiences',
    description:
      'Creating a welcoming digital experience that connects parents with quality early childhood education and care',
    image: '/images/home/work-little-luminaries.png',
    frameColor: '#c2c1f5',
    to: ROUTES.LITTLE_LUMINARIES_CASE,
  },
  {
    category: 'DIGITAL ART- CREATIVE DIRECTION',
    title: 'Visual Storytelling',
    description:
      'Exploring identity, culture and human expression through imaginative compositions, color and visual narratives',
    image: '/images/home/work-artistry.png',
    frameColor: '#f85907',
    to: ROUTES.ARTISTRY,
  },
]

export const PRACTICES = [
  {
    label: 'DIGITAL SERVICE',
    title: 'UI/UX Designs',
    description:
      'Research- informed user experiences, interface design, prototyping and digital product thinking.',
  },
  {
    label: 'BRANDING',
    title: 'Branding Direction',
    description:
      'Visual identity of a brand, creative communication and design thinking that help ideas and brands find their voice',
  },
  {
    label: 'ART EXPRESSION',
    title: 'Visual Expression',
    description:
      'Fine art, bead art and digital art exploring ideas through materials, form and visual story telling',
  },
] as const

export const FLOWS = [
  {
    title: 'Conversation with client',
    description:
      'I start with having a great conversation with my client, or read & analyze the project assigned. Next is User interviews, surveys, competitor analysis and heuristic reviews to understand real problems before designing anything.',
  },
  {
    title: 'Define & Synthesise',
    description:
      'I understand and analyze my user personas, move forward to the ideal job to be done, and journey map to turn raw insights into a clear problem statement.',
  },
  {
    title: 'Design & Prototype',
    description:
      'Low fidelity sketches to draft my ideas and present, later to wireframes, next high-fidelity',
  },
  {
    title: 'Ready to build & deliver',
    description:
      'Have a great conversation with my client, to approve, and design is ready to be enjoyed.',
  },
] as const

export type TestimonialSource = 'gmail' | 'linkedin' | 'instagram'

export interface Testimonial {
  quote: string
  name: string
  role: string
  location: string
  source: TestimonialSource
  /** Link for the source badge; the badge renders without a link when unset */
  href?: string
}

export const TESTIMONIALS: Array<Testimonial> = [
  {
    quote:
      'Tobun completely transformed our website user experience. She took time to really understand our users before designing anything, and the results were immediately visible in our numbers.”',
    name: 'Latheefat.M',
    role: 'CEO. Founder of Latheevah, AI Data Analyst',
    location: 'Fashion startup- United Kindom',
    source: 'gmail',
    href: 'mailto:hello@latheevah.com',
  },
  {
    quote:
      'Working with Olubukola was seamless. Her Figma files were so clean and well organized that, as an engineers myself, I implemented everything without a single question. ”Rare quality” I admire her detailed process.',
    name: 'Charles.E',
    role: 'Software Developer-NASD OTC Security Exchange',
    location: 'Lagos, Nigeria',
    source: 'linkedin',
  },
  {
    quote:
      'She doesn’t just make things beautiful, she makes things work. I love her user research findings alone changed the entire direction of our product.An absolute asset to any team.',
    name: 'Mariam.T',
    role: 'CEO. Founder of Heart&Parcel',
    location: 'NNPC GIFT VENDOR -Abuja, Nigeria',
    source: 'instagram',
  },
]
