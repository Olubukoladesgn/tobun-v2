export interface Certificate {
  title: string
  image: string
  description: string
  /** Credential URL for the "Verify Here" link; the link is hidden until set */
  verifyUrl?: string
}

const img = (name: string) => `/images/certificates/${name}.png`

export const CERTIFICATES: Array<Certificate> = [
  {
    title: 'Introduction to Figma',
    image: img('intro-to-figma'),
    description:
      'I built a solid working foundation in Figma by covering interface layout, core design workflows, and collaborative file organization, so I can move smoothly from early concepts to clean, shareable UI screens.',
  },
  {
    title: 'Google UX Design',
    image: img('google-ux-design'),
    description:
      'I pursued this certification to deepen my mastery of human-centered design. By focusing on user psychology and behavioral patterns, I ensure that every interface I build is not only visually polished but solves real-world problems for the end-user.',
  },
  {
    title: 'Microsoft Fundamentals of UI/UX Design',
    image: img('microsoft-ui-ux'),
    description:
      'Strengthened my understanding of core UI/UX principles, user journeys, and interface structure, focusing on how clear information hierarchy and thoughtful interactions improve everyday product usability.',
  },
  {
    title: 'CalArts Fundamentals of Graphic Design',
    image: img('calarts-graphic-design'),
    description:
      'Grounded my visual design work in foundational principles like typography, color theory, composition, and visual hierarchy to craft clean, balanced, and visually engaging interfaces.',
  },
  {
    title: 'UX/UI Designer',
    image: img('ux-ui-designer'),
    description:
      'Validated practical, job-ready competencies across both user experience and user interface design, reinforcing my ability to connect strategic product thinking with cohesive visual execution.',
  },
  {
    title: 'Mobile Design',
    image: img('mobile-design'),
    description:
      'Focused on designing for smaller screens, touch interactions, and mobile-first constraints ensuring layouts stay readable, thumb-friendly, and responsive across mobile experiences.',
  },
  {
    title: 'Wireframing',
    image: img('wireframing'),
    description:
      'I pursued this certification to deepen my mastery of human-centered design. By focusing on user psychology and behavioral patterns, I ensure that every interface I build is not only visually polished but solves real-world problems for the end-user.',
  },
  {
    title: 'UI Components II',
    image: img('ui-components-2'),
    description:
      'Expanded my toolkit for building scalable, consistent UI elements and component states, helping keep interfaces cohesive and easier to maintain as products grow.',
  },
  {
    title: 'Design Accessibility',
    image: img('design-accessibility'),
    description:
      'Deepened my commitment to inclusive design by applying accessibility best practices—such as contrast, legibility, and usable interaction patterns, so digital products work well for a wider range of users.',
  },
]
