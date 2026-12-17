/**
 * The site's content as it was before Sanity, in the same shape Sanity uses.
 *
 * - Shown whenever Sanity is not configured, empty or unreachable, so the
 *   site never renders blank.
 * - Copied into Sanity by `sanity/scripts/import-content.ts` (images in
 *   /public are uploaded along the way).
 *
 * Keep this file free of path aliases (`@/…`): the import script loads it.
 */
import { k, pt } from './pt'
import type {
  ArtistryPage,
  CaseHeadingBlock,
  CaseImageBlock,
  Certificate,
  CertificatesPage,
  HomePage,
  ImageSize,
  Img,
  Project,
  SiteContent,
  SiteSettings,
  Testimonial,
  WorkPage,
} from './types'

/* ---------- small builders ---------- */

const img = (
  url: string,
  alt: string,
  width?: number,
  height?: number
): Img => ({
  url,
  alt,
  width,
  height,
})

const heading = (title: string, accent: string): CaseHeadingBlock => ({
  _type: 'caseHeading',
  _key: k('h'),
  title,
  accent,
})

const image = (
  pic: Img,
  size: ImageSize,
  opts: { align?: 'left' | 'center'; rounded?: boolean } = {}
): CaseImageBlock => ({
  _type: 'caseImage',
  _key: k('i'),
  image: pic,
  size,
  ...opts,
})

const steps = (list: Array<[string, string]>) =>
  list.map(([title, description]) => ({ _key: k('st'), title, description }))

/* ---------- site settings ---------- */

export const siteSettings: SiteSettings = {
  siteTitle: 'Olubukola Tobun Portfolio',
  seoDescription:
    'Olubukola Tobun: certified UI/UX designer, visual artist and creative entrepreneur in Abuja, Nigeria.',
  navTitle: 'Welcome to- Tobun Olubukola portfolio',
  contactEmail: 'Tobunolubukola@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/olubukola-tobun-27747a318',
  footerText:
    'Tobun olubukola portfolio © 2026 Design User Driven Optimization. All Rights Reserved.',
  cta: {
    badge: 'Available for freelance project',
    title: 'Let’s build something great *together*',
    body: 'Do you have an idea, project, exhibition idea in mind? or you feel stuck? I’d love to hear. Reach out and receive a rough proposal for your team within 72 hours. No commitment needed- let’s talk first',
    note: 'Location is never a problem for us, any state, any country, anytime',
    primaryLabel: 'Start a project',
    secondaryLabel: 'LinkedIn',
  },
}

/* ---------- home ---------- */

export const homePage: HomePage = {
  hero: {
    location: 'Abuja, Nigeria.',
    title: 'Allow me to handle all your *design* problems',
    intro:
      'I’m Olubukola. A certified UI/UX Designer, Visual Artist and Creative Entrepreneur. I bring ideas to life through thoughtful digital experiences, distinctive visual identities and art-led creative work. Explore my magic abilities.',
    primaryLabel: 'Explore my work',
    secondaryLabel: 'Get to know me',
    status: 'Open to collaborations and creative opportunities',
    portrait: img(
      '/images/home/hero-portrait.png',
      'Olubukola Tobun',
      503,
      524
    ),
    captionLeft: 'Artistry meets strategy',
    captionRight: 'PORTFOLIO',
    researchCard: {
      label: 'User Research Finding',
      title: 'Drop-off reduced by',
      value: '38%',
      note: 'after checkout redesign',
    },
    ratingCard: {
      label: 'Satisfaction',
      rating: 4.3,
      note: 'Average client rating',
    },
  },
  skills: [
    'Information Architecture',
    'User Research',
    'Prototyping',
    'UI Design',
    'UX Research',
    'Design System',
    'Usability Testing',
    'Graphics',
    'Empathy',
  ],
  works: {
    eyebrow: 'A selection of my current practice',
    title: 'Selected *Works*',
    intro:
      'Each Project below defines my progress, from research to final hand-off',
  },
  practice: {
    heading: {
      eyebrow: 'How we work',
      title: 'Creative Practice & *expertise*',
      intro:
        'My disciplines is connected by curiosity, thoughtful problem-solving and a commitment to meaningful outcomes',
    },
    items: [
      {
        _key: k('p'),
        label: 'DIGITAL SERVICE',
        title: 'UI/UX Designs',
        description:
          'Research- informed user experiences, interface design, prototyping and digital product thinking.',
      },
      {
        _key: k('p'),
        label: 'BRANDING',
        title: 'Branding Direction',
        description:
          'Visual identity of a brand, creative communication and design thinking that help ideas and brands find their voice',
      },
      {
        _key: k('p'),
        label: 'ART EXPRESSION',
        title: 'Visual Expression',
        description:
          'Fine art, bead art and digital art exploring ideas through materials, form and visual story telling',
      },
    ],
  },
  about: {
    heading: {
      eyebrow: 'A little about me',
      title: 'Curious by nature\n*Creative by practice*',
      intro:
        'Design knowledge should be accessible. I enjoy using my social platforms to share ideas, practical lessons and learning opportunities with a growing creative community',
    },
    card: {
      image: img(
        '/images/home/sharing-what-i-know.png',
        'Olubukola sharing design lessons',
        651,
        304
      ),
      label: 'LEARN ,CONNECT & GROW',
      title: 'Sharing what I Know',
      body: 'Follow my work, creative process, new projects, artwork and learning resources on my social platform',
      links: [
        {
          _key: k('l'),
          label: 'Visit my TIKTOK',
          url: 'https://www.tiktok.com/@olubukola.design',
        },
        {
          _key: k('l'),
          label: 'Visit my DRIBBBLE',
          url: 'https://dribbble.com/Olubukola_design',
        },
      ],
    },
    paragraphs: [
      'I’m a multidisciplinary creative working across UI/UX design, branding, visual art and creative entrepreneurship. I enjoy exploring how ideas can become clear, useful and memorable experiences through digital interface, brand identity or an artwork',
      'My approach combines curiosity, attention to detail and a belief that good design should connect with people while serving a clear purpose',
      'Aside work, I enjoy reading, swimming and cooking.',
    ],
    buttonLabel: 'Get in touch',
  },
  flows: {
    eyebrow: 'Work stages',
    title: 'Flows',
    steps: steps([
      [
        'Conversation with client',
        'I start with having a great conversation with my client, or read & analyze the project assigned. Next is User interviews, surveys, competitor analysis and heuristic reviews to understand real problems before designing anything.',
      ],
      [
        'Define & Synthesise',
        'I understand and analyze my user personas, move forward to the ideal job to be done, and journey map to turn raw insights into a clear problem statement.',
      ],
      [
        'Design & Prototype',
        'Low fidelity sketches to draft my ideas and present, later to wireframes, next high-fidelity',
      ],
      [
        'Ready to build & deliver',
        'Have a great conversation with my client, to approve, and design is ready to be enjoyed.',
      ],
    ]),
  },
  testimonialsHeading: {
    eyebrow: 'What people are saying',
    title: 'Trusted by *Teams & Clients*',
    intro: 'I work to satisfy each of my client, regardless of their request.',
  },
}

/* ---------- work, certificates, artistry pages ---------- */

export const workPage: WorkPage = {
  title: 'Ready to create something Unique?',
  intro:
    'Explore my area of expertise, in UI/UX, Website, Mobile App, Revamp, Branding, or Art creativity. I am also happy to help',
  primaryLabel: 'Work with me',
  secondaryLabel: 'Get to know me',
}

export const certificatesPage: CertificatesPage = {
  title: 'Welcome To Certificates',
  intro:
    'Every certificate I earn represents more than a qualification. It represents new knowledge, fresh perspectives and skills that continuously shape how I think, approach challenges and create meaningful design solutions. I believe great designers never stop learning. Every new concept I explore strengthens my ability to understand problems, make informed design decisions and create better experiences.',
  badge: img(
    '/images/certificates/talented-designer.png',
    'Badge: A talented Designer, Tobun Olubukola Rasheedat',
    313,
    204
  ),
}

const ART = '/images/artistry'
export const artistryPage: ArtistryPage = {
  title: 'Creative',
  tagline: 'A refined art shopping experience.',
  tags: [
    'Artistic Direction',
    'Creative Thinking',
    'Visual & Digital story-telling',
  ],
  introTitle: 'Art is my language. Creativity is my expression.',
  intro: [
    'My artistic practice explores the intersection of fine art, bead art, digital creativity and visual storytelling. Through experimentation with materials, colours, textures and ideas, I create visual expressions that communicate identity, emotion and perspective.',
    'Every piece is an opportunity to explore something new, challenge creative boundaries and transform imagination into meaningful visual experiences.',
  ],
  sideImage: img(
    `${ART}/artist-hand.jpg`,
    'A hand covered in blue paint holding a small blue canvas',
    461,
    333
  ),
  artworks: [
    img(
      `${ART}/key-portrait.jpg`,
      'Painting of a woman with green curly hair holding a key, on an orange background',
      788,
      698
    ),
    img(
      `${ART}/bead-art.jpg`,
      'Close-up of bead art in yellow, blue, red and white',
      788,
      698
    ),
    img(
      `${ART}/red-hair.jpg`,
      'Painting of a figure whose hair is made of red and orange brush strokes',
      788,
      698
    ),
    img(
      `${ART}/flower-face.jpg`,
      'Painting of a woman with flowers over her eyes on a green background',
      788,
      698
    ),
  ],
  collage: img(
    `${ART}/collage.jpg`,
    'Collage: CapitalOne and UBA ATM card designs, a digital illustration of figures beneath a tree, and Olubukola painting in her studio',
    1601,
    1126
  ),
  closingTitle: 'Thank you',
  linkLabel: 'www.art.olubukola.com',
  linkUrl: 'https://www.art.olubukola.com',
  linkSuffix: 'for more art series',
}

/* ---------- case studies ---------- */

const LAT = '/images/latheevah'
const latheevah: Project = {
  name: 'Latheevah',
  slug: 'latheevah',
  order: 1,
  tagline: 'A refined digital shopping experience.',
  tags: ['Elegance', 'E-commerce', 'Fashion'],
  card: {
    category: 'UI/UX - PRODUCT DESIGN',
    title: 'Digital Experiences',
    description:
      'Designing a seamless digital shopping experience that brings modest fashion, elegance and convenience together',
    image: img(
      '/images/home/work-latheevah.png',
      'Digital Experiences preview',
      551,
      215
    ),
    frameColor: '#675d59',
  },
  body: [
    image(img(`${LAT}/logo.png`, 'Latheevah logo', 134, 36), 'logo'),
    heading('Project & design', 'system'),
    ...pt(`
**PROJECT OVERVIEW**

Designing a Refined E-commerce Experience for a Modest Fashion Brand

Project: E-commerce Website Design

Role: UI/UX Designer

Industry: Fashion & Retail

Platform: Web / Responsive E-commerce

Tools: Figma

Collaboration: Web Developer “Abdulrasheed Madamidola”

Website: [https://latheevah.com/](https://latheevah.com/)
`),
    heading('Project', 'Overview'),
    ...pt(`
Latheevah is a modest fashion brand, based in the united kingdom built around the philosophy that modesty and personal style should complement each other. With a collection spanning clothing, hijabs, accessories and tailoring services, the brand needed a digital experience that could communicate its identity while supporting a seamless online shopping journey.
`),
    heading('Challenges &', 'Design Objective'),
    ...pt(`
The Challenge - The central design challenge was to create an online shopping experience that balanced three important elements:

- brand expression,
- product discoverability
- usability.

My objective was to create a digital experience that made these interactions intuitive while maintaining the premium character of the brand. Fashion in e-commerce requires more than attractive product photography. Customers need to understand the brand, navigate collections, evaluate products and move confidently towards purchasing.

**The Design Objective-** To develop an intuitive and visually consistent e-commerce experience that:

- Communicates Latheevah's brand identity.
- Makes product categories easy to discover.
- Simplifies navigation and product exploration.
- Supports customer confidence throughout shopping.
- Integrates editorial storytelling and additional services.
- Creates a consistent experience across desktop and mobile.
`),
    heading('Approach &', 'Design solution'),
    {
      _type: 'processSteps',
      _key: k('ps'),
      steps: steps([
        [
          'Discovery and Planning',
          "I explored the brand's identity, product offering, positioning and intended customer experience to establish the foundation for the design.",
        ],
        [
          'Information Architecture',
          'I structured the website around key customer activities, creating clear pathways for shopping, brand exploration, editorial content and customer support.',
        ],
        [
          'Wireframing',
          'I planned the content hierarchy, page layouts and navigation structures to establish a functional foundation before visual execution.',
        ],
        [
          'Visual Interface Design',
          "I translated the brand's personality into a refined interface, paying attention to typography, colour, imagery, spacing and consistency.",
        ],
        [
          'User Experience & Interaction',
          'I considered how customers would interact with product collections, product details, shopping actions and other website features.',
        ],
        [
          'Developer Collaboration',
          'I worked with a developer to communicate the design direction, explain the intended functionality and support the translation of the interface into a working website.',
        ],
      ]),
    },
    ...pt(`
**Key Design Decisions**

- Organized product categories to support easier discovery.
- Established a clear visual hierarchy across website sections.
- Used editorial presentation to strengthen brand storytelling.
- Created consistent product presentation patterns.
- Integrated the brand's editorial and tailoring experiences.
- Considered responsive behavior across different screen sizes.
- Prioritized clear navigation and shopping actions.

**The Outcome**

The project resulted in a designed e-commerce experience that brings together Latheevah's brand identity, product collections, editorial content and customer services.

The website provides a digital platform for customers to discover the brand, explore its collections and engage with its wider offering. Beyond the visual interface, the project strengthened my approach to connecting user experience decisions with brand positioning and business objectives.

**What I Learned**

This project reinforced my understanding that effective digital design requires a balance between aesthetics, functionality and business thinking. The website was fully designed based on client wishes, ensuring each decisions are satisfactory to both user and business.

I approached the project not simply as a website design exercise, but as an opportunity to translate a brand's identity into a structured customer experience.

My contribution: UI/UX design, information architecture, wireframing, visual interface design and developer collaboration.
`),
    heading('Approach &', 'Theories'),
    image(
      img(
        `${LAT}/mockup.jpg`,
        'Latheevah homepage shown on a desktop monitor',
        802,
        403
      ),
      'large',
      { rounded: true }
    ),
    ...pt('### Typography'),
    image(
      img(
        `${LAT}/typography.png`,
        'Typography: display, heading and body samples with a type scale from 56–64px display down to 12–14px caption',
        894,
        378
      ),
      'large'
    ),
    ...pt('### UI- Hover button'),
    image(
      img(
        `${LAT}/buttons.png`,
        'Primary button “Shop Collection”, secondary button “Discover Our Story” and hover state “Shop”',
        1288,
        239
      ),
      'xl'
    ),
    {
      _type: 'imageText',
      _key: k('it'),
      imageSide: 'left',
      image: img(
        `${LAT}/sketch.jpg`,
        'Hand-written planning notes beside a laptop',
        378,
        503
      ),
      content: pt(`
I began by understanding Latheevah's brand identity, product offering, target audience and commercial objectives. Then, I identified key shopping tasks and potential friction points around product discovery, navigation, product evaluation and purchase confidence.

My next step was that I structured the website around its major experiences: shopping, brand storytelling, editorial content, customer support and tailoring services.

I planned page layouts, content hierarchy, navigation patterns, product placement and calls to action before introducing the visual design. It then translated the brand's identity into a refined digital interface using typography, imagery, colour, layout and reusable interface patterns.
`),
    },
    {
      _type: 'dataTable',
      _key: k('t'),
      headers: ['UX challenge', 'Design response'],
      rows: [
        [
          'Product discovery',
          'Organised shopping categories and product collections',
        ],
        [
          'Shopping navigation',
          'Clear navigation and structured product journeys',
        ],
        [
          'Purchase confidence',
          'Product information, pricing and shopping support',
        ],
        [
          'Brand differentiation',
          "Editorial visual language reflecting the brand's identity",
        ],
        [
          'Customer engagement',
          'Fashion guides, storytelling and newsletter experiences',
        ],
        [
          'Multiple service offerings',
          'Clear distinction between shopping and alteration services',
        ],
        [
          'Conversion opportunities',
          'Prominent shopping calls to action and product discovery sections',
        ],
      ].map((cells) => ({ _key: k('r'), cells })),
    },
    {
      _type: 'thankYou',
      _key: k('ty'),
      content: pt(
        'This is all we could offer due to NDA policy. Kindly reach out to company directly in you need any further information.'
      ),
    },
  ],
}

const NUMI = '/images/numi'
const numi: Project = {
  name: 'Numi',
  slug: 'numi',
  order: 2,
  tagline: 'A refined digital shopping experience.',
  tags: ['Design', 'Branding', 'Food'],
  card: {
    category: 'BRANDING- VISUAL IDENTITY',
    title: 'Building Meaningful Brands',
    description:
      'Crafting a distinctive food brand through thoughtful identity design, vibrant visuals and cohesive packaging experiences',
    image: img(
      '/images/home/work-numi.png',
      'Building Meaningful Brands preview',
      551,
      215
    ),
    frameColor: '#fcf7e3',
  },
  body: [
    image(
      img(
        `${NUMI}/banner.jpg`,
        'Numi logo in red and white, above the Numi product line: food package, bottled water, yoghurts and fresh drinks. Caption: Everything about Numi was intentional.',
        1123,
        1116
      ),
      'full',
      { rounded: true }
    ),
    {
      _type: 'imageText',
      _key: k('it'),
      imageSide: 'left',
      image: img(
        `${NUMI}/burger.jpg`,
        'Numi burger box, burgers and bottled water on a red Numi background',
        497,
        705
      ),
      content: [
        heading('Brand Identity &', 'Packaging'),
        ...pt(`
Numi is the food.
Numi is the everything taste that matter.

**Numi** is a food brand named after the stomach in Yoruba “INUMI” and the “I” was taken away to represent oneself leaving Numi. I built the whole identity around hunger, love and strength. It has a deeper meaning, deeper story behind the brand, but it was after a meal saved a soul

Numi gies with everyday craving, that’s why every taste of it matters. One of the key of our existence is through eating, more reason we are alive. Each color, concept has it’s own meaning, let us explore together, that’s why you are here.
`),
        heading('Design Duties &', 'Process'),
        ...pt(`
**CREATED**

- Logo and identity
- All mockups
- 100 flyers for social media
- Website mockup( Approved currently)
- Dashboard ( Approved currently)
- Mobile App (On review)
`),
      ],
    },
    heading('Project', 'Overview'),
    ...pt(`
**Brand:** NUMI
**Tagline:** Every Taste Matters
**Location:** Abuja, Nigeria
**Industry:** Food & Beverage

**Products and services:**

- Parfaits and yoghurt.
- Different varieties of rice and rice dishes.
- Shawarma.
- Burgers.
- Fresh drinks and other refreshments.
- Other food offerings.
`),
    heading('Color', 'Palettes'),
    image(
      img(
        `${NUMI}/palette.jpg`,
        'Numi colour palette: maroon #902724, off-white #F5F5F5, green #285D40, cream #FFF5E3 and dark brown #321819',
        935,
        703
      ),
      'full'
    ),
    heading('Typography', 'system'),
    image(
      img(
        `${NUMI}/typography.jpg`,
        'Numi typography system with headings, buttons, tags and fields',
        656,
        295
      ),
      'large'
    ),
    heading('Packaging &', 'merchandise'),
    image(
      img(
        `${NUMI}/packaging.jpg`,
        'Numi packaging and merchandise: food boxes, coffee cups, milkshakes, yoghurt cups and Greek yoghurt tubs',
        1123,
        1122
      ),
      'full',
      { rounded: true }
    ),
    heading('Social Media', 'identity'),
    image(
      img(
        `${NUMI}/social.jpg`,
        'Numi social media flyer: Pick your phone and order now, Parfait now available, ₦5,500',
        432,
        610
      ),
      'small',
      { align: 'center' }
    ),
    heading('Website', 'low-fidelity proposal'),
    image(
      img(
        `${NUMI}/website.jpg`,
        'Numi website low-fidelity proposal: style guide, product listing and homepage wireframes',
        932,
        665
      ),
      'full'
    ),
    heading('Mobile app', 'low-fidelity proposal'),
    image(
      img(
        `${NUMI}/mobile.jpg`,
        'Numi mobile app low-fidelity proposal: home, product and basket screens',
        414,
        261
      ),
      'medium'
    ),
    {
      _type: 'thankYou',
      _key: k('ty'),
      content: pt(`
**This is all we could offer due to NDA policy. Kindly reach out to company directly in you need any further information**

**Email: [Contactusnumi@gmail.com](mailto:Contactusnumi@gmail.com)**
`),
    },
  ],
}

const LL = '/images/little-luminaries'
const littleLuminaries: Project = {
  name: 'Little Luminaries',
  slug: 'little-luminaries',
  order: 3,
  tagline: 'A refined digital shopping experience.',
  tags: ['Digital Experience', 'Website', 'Education'],
  card: {
    category: 'UI/UX - PRODUCT DESIGN',
    title: 'Digital Experiences',
    description:
      'Creating a welcoming digital experience that connects parents with quality early childhood education and care',
    image: img(
      '/images/home/work-little-luminaries.png',
      'Digital Experiences preview',
      551,
      215
    ),
    frameColor: '#c2c1f5',
  },
  body: [
    image(
      img(
        `${LL}/banner.jpg`,
        'Laughing child with paint on her face. Little Luminaries is Nurturing Bright Futures to Adventures.',
        533,
        184
      ),
      'medium'
    ),
    image(img(`${LL}/logo.png`, 'Little Luminaries logo', 108, 60), 'logo'),
    heading('Project', 'Overview'),
    ...pt(`
**LITTLE LUMINARIES**

Designing a Welcoming and Intuitive Digital Experience for a School and Childcare Centre

Project: Website Design

Industry: Education

Role: UI/UX Designer

Scope: UX Planning, Information Architecture, Wireframing, UI Design, Design System and Prototyping

Tool: Figma, Pinterest,

Little Luminaries is a school and childcare centre. The project involved designing a comprehensive digital experience that would communicate the institution's identity, present its educational offering and provide an accessible platform for prospective and existing families.

My objective was to create more than an attractive website. I wanted to establish a structured, engaging and intuitive experience that could help parents understand the institution, explore its offering and take meaningful next steps.
The project covered the design process from initial wireframes through high-fidelity interfaces, reusable components and interactive prototyping. Choosing a school or childcare center is an important decision for parents. Families need to understand the institution, its learning environment, educational approach and available services before deciding whether it is the right fit.

The design challenge was to translate the institution's information and identity into a cohesive digital experience that communicates trust, simplifies information discovery and encourages parent engagement.

I approached this as an opportunity to connect the institution's communication needs with the information and decision-making needs of families.
`),
    heading('Research &', 'design problem'),
    ...pt('**PROBLEM STATEMENT REVIEW**'),
    image(
      img(
        `${LL}/personas.jpg`,
        "Problem statements. User 1: Sharon Gabriel is a busy executive who needs daycare services to drop her 4 months baby because she has to resume work soon. User 2: Mike Adams is an accountant who needs a daycare for his 2 years old toddler because he's busy and needs few moments.",
        1064,
        320
      ),
      'xl'
    ),
    ...pt(`
**The Design Problem**

How might we create a website that makes it easier for parents to understand, explore and engage with Little Luminaries while giving the institution a consistent and professional digital presence. This what my main problem, trusting a school with their children. My design approaches were:

- Establish a clear and intuitive website structure.
- Organize information around parent needs.
- Present educational offerings in an engaging format.
- Communicate the institution's identity and values.
- Establish visual consistency across multiple pages.
- Create clear pathways for enquiries and engagement.
- Build a reusable design foundation.

**Who are my users**

Understanding my user was a major factor for me, as an overthinker, researching my user audience was my prospective to my design thinking.

I approached the experience with four key audience groups in mind:

- Prospective parents: Families researching the institution and evaluating its suitability.
- Childcare-seeking families: Parents looking for information about care arrangements, activities and available services.
- Existing parents: Families who need access to information, communication and updates.
- School administrators and educators: The people responsible for presenting the institution and communicating with families
- The experience needed to accommodate different information needs without making the website difficult to navigate.
`),
    {
      _type: 'imageText',
      _key: k('it'),
      imageSide: 'left',
      image: img(
        `${LL}/ia.jpg`,
        'Little Luminaries website main navigation: Home, About Us, Programmes, Our Team, Learning & Activities, Admissions, News & Resources, Contact',
        675,
        312
      ),
      content: pt(`
Information Architecture

I approached the website as a connected ecosystem rather than a collection of independent pages.

The proposed structure organized the experience around the institution's introduction, educational offering, people, activities, admissions and communication channels.
This provided a foundation for organizing content and helping different visitors find relevant information
`),
    },
    heading('Low-', 'fidelity'),
    {
      _type: 'imageText',
      _key: k('it'),
      imageSide: 'left',
      image: img(
        `${LL}/lowfi.jpg`,
        'Low-fidelity wireframes of the Little Luminaries pages',
        672,
        796
      ),
      content: pt(`
Wireframing and Structural Design

I began with low-fidelity designs to establish page structure, content hierarchy, layout relationships and the placement of key elements.

This allowed me to work through the organisation of the experience before committing to the final visual direction.
`),
    },
    heading('High-', 'fidelity'),
    image(
      img(
        `${LL}/hifi.jpg`,
        'High-fidelity wireframes of the Little Luminaries pages',
        672,
        736
      ),
      'large'
    ),
    heading('Final-', 'design'),
    image(
      img(`${LL}/final.jpg`, 'Final Little Luminaries page designs', 681, 752),
      'large'
    ),
    heading('Components', 'fidelity'),
    image(
      img(
        `${LL}/components.jpg`,
        'Little Luminaries component library: photography, colour swatches, avatars, cards and testimonials',
        360,
        532
      ),
      'small'
    ),
    heading('', 'Prototyping'),
    image(
      img(
        `${LL}/proto.jpg`,
        'Prototype flows connecting the Little Luminaries pages in Figma',
        320,
        288
      ),
      'small'
    ),
    { _type: 'thankYou', _key: k('ty') },
  ],
}

const artistryCard: Project = {
  name: 'Artistry',
  slug: 'artistry',
  order: 4,
  linkTo: '/artistry',
  tagline: '',
  tags: [],
  card: {
    category: 'DIGITAL ART- CREATIVE DIRECTION',
    title: 'Visual Storytelling',
    description:
      'Exploring identity, culture and human expression through imaginative compositions, color and visual narratives',
    image: img(
      '/images/home/work-artistry.png',
      'Visual Storytelling preview',
      551,
      215
    ),
    frameColor: '#f85907',
  },
  body: [],
}

export const projects: Array<Project> = [
  latheevah,
  numi,
  littleLuminaries,
  artistryCard,
]

/* ---------- testimonials & certificates ---------- */

export const testimonials: Array<Testimonial> = [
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

const cert = (
  file: string,
  title: string,
  description: string
): Certificate => ({
  title,
  image: img(
    `/images/certificates/${file}.png`,
    `${title} certificate`,
    516,
    352
  ),
  description,
})

export const certificates: Array<Certificate> = [
  cert(
    'intro-to-figma',
    'Introduction to Figma',
    'I built a solid working foundation in Figma by covering interface layout, core design workflows, and collaborative file organization, so I can move smoothly from early concepts to clean, shareable UI screens.'
  ),
  cert(
    'google-ux-design',
    'Google UX Design',
    'I pursued this certification to deepen my mastery of human-centered design. By focusing on user psychology and behavioral patterns, I ensure that every interface I build is not only visually polished but solves real-world problems for the end-user.'
  ),
  cert(
    'microsoft-ui-ux',
    'Microsoft Fundamentals of UI/UX Design',
    'Strengthened my understanding of core UI/UX principles, user journeys, and interface structure, focusing on how clear information hierarchy and thoughtful interactions improve everyday product usability.'
  ),
  cert(
    'calarts-graphic-design',
    'CalArts Fundamentals of Graphic Design',
    'Grounded my visual design work in foundational principles like typography, color theory, composition, and visual hierarchy to craft clean, balanced, and visually engaging interfaces.'
  ),
  cert(
    'ux-ui-designer',
    'UX/UI Designer',
    'Validated practical, job-ready competencies across both user experience and user interface design, reinforcing my ability to connect strategic product thinking with cohesive visual execution.'
  ),
  cert(
    'mobile-design',
    'Mobile Design',
    'Focused on designing for smaller screens, touch interactions, and mobile-first constraints ensuring layouts stay readable, thumb-friendly, and responsive across mobile experiences.'
  ),
  cert(
    'wireframing',
    'Wireframing',
    'I pursued this certification to deepen my mastery of human-centered design. By focusing on user psychology and behavioral patterns, I ensure that every interface I build is not only visually polished but solves real-world problems for the end-user.'
  ),
  cert(
    'ui-components-2',
    'UI Components II',
    'Expanded my toolkit for building scalable, consistent UI elements and component states, helping keep interfaces cohesive and easier to maintain as products grow.'
  ),
  cert(
    'design-accessibility',
    'Design Accessibility',
    'Deepened my commitment to inclusive design by applying accessibility best practices—such as contrast, legibility, and usable interaction patterns, so digital products work well for a wider range of users.'
  ),
]

export const fallbackContent: SiteContent = {
  siteSettings,
  homePage,
  workPage,
  certificatesPage,
  artistryPage,
  projects,
  testimonials,
  certificates,
}
