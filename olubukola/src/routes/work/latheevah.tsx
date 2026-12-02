import { createFileRoute } from '@tanstack/react-router'
import { SiteLayout } from '@/components/site/site-layout'
import {
  Bullets,
  CaseBody,
  CaseFooterNav,
  CaseHeading,
  CaseHero,
  ProcessCards,
  Prose,
  ThankYou,
} from '@/components/site/case-study'
import { Reveal } from '@/components/motion/reveal'
import { ROUTES } from '@/config/routes'

export const Route = createFileRoute('/work/latheevah')({
  component: LatheevahPage,
})

const IMG = '/images/latheevah'

const META = [
  'Project: E-commerce Website Design',
  'Role: UI/UX Designer',
  'Industry: Fashion & Retail',
  'Platform: Web / Responsive E-commerce',
  'Tools: Figma',
  'Collaboration: Web Developer “Abdulrasheed Madamidola”',
]

const OBJECTIVES = [
  "Communicates Latheevah's brand identity.",
  'Makes product categories easy to discover.',
  'Simplifies navigation and product exploration.',
  'Supports customer confidence throughout shopping.',
  'Integrates editorial storytelling and additional services.',
  'Creates a consistent experience across desktop and mobile.',
]

const STEPS = [
  {
    title: 'Discovery and Planning',
    description:
      "I explored the brand's identity, product offering, positioning and intended customer experience to establish the foundation for the design.",
  },
  {
    title: 'Information Architecture',
    description:
      'I structured the website around key customer activities, creating clear pathways for shopping, brand exploration, editorial content and customer support.',
  },
  {
    title: 'Wireframing',
    description:
      'I planned the content hierarchy, page layouts and navigation structures to establish a functional foundation before visual execution.',
  },
  {
    title: 'Visual Interface Design',
    description:
      "I translated the brand's personality into a refined interface, paying attention to typography, colour, imagery, spacing and consistency.",
  },
  {
    title: 'User Experience & Interaction',
    description:
      'I considered how customers would interact with product collections, product details, shopping actions and other website features.',
  },
  {
    title: 'Developer Collaboration',
    description:
      'I worked with a developer to communicate the design direction, explain the intended functionality and support the translation of the interface into a working website.',
  },
]

const DECISIONS = [
  'Organized product categories to support easier discovery.',
  'Established a clear visual hierarchy across website sections.',
  'Used editorial presentation to strengthen brand storytelling.',
  'Created consistent product presentation patterns.',
  "Integrated the brand's editorial and tailoring experiences.",
  'Considered responsive behavior across different screen sizes.',
  'Prioritized clear navigation and shopping actions.',
]

const UX_TABLE = [
  [
    'Product discovery',
    'Organised shopping categories and product collections',
  ],
  ['Shopping navigation', 'Clear navigation and structured product journeys'],
  ['Purchase confidence', 'Product information, pricing and shopping support'],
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
]

function LatheevahPage() {
  return (
    <SiteLayout>
      <CaseHero
        title="Latheevah"
        tagline="A refined digital shopping experience."
        tags={['Elegance', 'E-commerce', 'Fashion']}
      />
      <CaseBody>
        <img
          src={`${IMG}/logo.png`}
          alt="Latheevah logo"
          width={134}
          height={36}
          className="h-8 w-auto"
        />

        <CaseHeading
          title="Project & design"
          accent="system"
          className="mt-8"
        />
        <Prose className="mt-8">
          <p className="font-semibold">PROJECT OVERVIEW</p>
          <ul className="flex flex-col gap-4">
            <li>
              Designing a Refined E-commerce Experience for a Modest Fashion
              Brand
            </li>
            {META.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              Website:{' '}
              <a
                href="https://latheevah.com/"
                target="_blank"
                rel="noreferrer"
                className="underline-offset-2 hover:underline"
              >
                https://latheevah.com/
              </a>
            </li>
          </ul>
        </Prose>

        <CaseHeading title="Project" accent="Overview" className="mt-14" />
        <Prose className="mt-4">
          <p>
            Latheevah is a modest fashion brand, based in the united kingdom
            built around the philosophy that modesty and personal style should
            complement each other. With a collection spanning clothing, hijabs,
            accessories and tailoring services, the brand needed a digital
            experience that could communicate its identity while supporting a
            seamless online shopping journey.
          </p>
        </Prose>

        <CaseHeading
          title="Challenges &"
          accent="Design Objective"
          className="mt-14"
        />
        <Prose className="mt-8">
          <div>
            <p>
              The Challenge - The central design challenge was to create an
              online shopping experience that balanced three important elements:
            </p>
            <Bullets
              items={[
                'brand expression,',
                'product discoverability',
                'usability.',
              ]}
            />
          </div>
          <p>
            My objective was to create a digital experience that made these
            interactions intuitive while maintaining the premium character of
            the brand. Fashion in e-commerce requires more than attractive
            product photography. Customers need to understand the brand,
            navigate collections, evaluate products and move confidently towards
            purchasing.
          </p>
          <p>
            <strong className="text-xl font-semibold">
              The Design Objective-
            </strong>{' '}
            To develop an intuitive and visually consistent e-commerce
            experience that:
          </p>
          <Bullets items={OBJECTIVES} loose />
        </Prose>

        <CaseHeading
          title="Approach &"
          accent="Design solution"
          className="mt-16"
        />
        <div className="mt-10">
          <ProcessCards steps={STEPS} />
        </div>

        <Prose className="mt-10">
          <p className="font-semibold">Key Design Decisions</p>
          <Bullets items={DECISIONS} loose />
          <p className="mt-6 font-semibold">The Outcome</p>
          <p>
            The project resulted in a designed e-commerce experience that brings
            together Latheevah&apos;s brand identity, product collections,
            editorial content and customer services.
          </p>
          <p>
            The website provides a digital platform for customers to discover
            the brand, explore its collections and engage with its wider
            offering. Beyond the visual interface, the project strengthened my
            approach to connecting user experience decisions with brand
            positioning and business objectives.
          </p>
          <p className="font-semibold">What I Learned</p>
          <p>
            This project reinforced my understanding that effective digital
            design requires a balance between aesthetics, functionality and
            business thinking. The website was fully designed based on client
            wishes, ensuring each decisions are satisfactory to both user and
            business.
          </p>
          <p>
            I approached the project not simply as a website design exercise,
            but as an opportunity to translate a brand&apos;s identity into a
            structured customer experience.
          </p>
          <p>
            My contribution: UI/UX design, information architecture,
            wireframing, visual interface design and developer collaboration.
          </p>
        </Prose>

        <CaseHeading title="Approach &" accent="Theories" className="mt-20" />
        <Reveal>
          <img
            src={`${IMG}/mockup.jpg`}
            alt="Latheevah homepage shown on a desktop monitor"
            width={802}
            height={403}
            loading="lazy"
            className="mt-8 w-full max-w-[680px] rounded-xl"
          />
        </Reveal>

        <h3 className="mt-10 text-xl font-semibold">Typography</h3>
        <Reveal>
          <img
            src={`${IMG}/typography.png`}
            alt="Typography: display, heading and body samples with a type scale from 56–64px display down to 12–14px caption"
            width={894}
            height={378}
            loading="lazy"
            className="mt-6 w-full max-w-[760px]"
          />
        </Reveal>

        <h3 className="mt-14 text-xl font-semibold">UI- Hover button</h3>
        <Reveal>
          <img
            src={`${IMG}/buttons.png`}
            alt="Primary button “Shop Collection”, secondary button “Discover Our Story” and hover state “Shop”"
            width={1288}
            height={239}
            loading="lazy"
            className="mt-4 w-full max-w-[1080px]"
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-14">
          <Reveal variant="left">
            <img
              src={`${IMG}/sketch.jpg`}
              alt="Hand-written planning notes beside a laptop"
              width={378}
              height={503}
              loading="lazy"
              className="w-full max-w-[340px] rounded-xl"
            />
          </Reveal>
          <Prose className="gap-0 md:pt-14">
            <p>
              I began by understanding Latheevah&apos;s brand identity, product
              offering, target audience and commercial objectives. Then, I
              identified key shopping tasks and potential friction points around
              product discovery, navigation, product evaluation and purchase
              confidence.
            </p>
            <p>
              My next step was that I structured the website around its major
              experiences: shopping, brand storytelling, editorial content,
              customer support and tailoring services.
            </p>
            <p>
              I planned page layouts, content hierarchy, navigation patterns,
              product placement and calls to action before introducing the
              visual design. It then translated the brand&apos;s identity into a
              refined digital interface using typography, imagery, colour,
              layout and reusable interface patterns.
            </p>
          </Prose>
        </div>

        <div className="mt-16 overflow-x-auto">
          <table className="min-w-[560px] text-left">
            <thead>
              <tr className="text-base font-semibold md:text-lg">
                <th className="pr-16 pb-2 font-semibold">UX challenge</th>
                <th className="pb-2 font-semibold">Design response</th>
              </tr>
            </thead>
            <tbody className="text-sm text-[#333] md:text-base">
              {UX_TABLE.map(([challenge, response]) => (
                <tr key={challenge}>
                  <td className="py-2 pr-16">{challenge}</td>
                  <td className="py-2">{response}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ThankYou>
          This is all we could offer due to NDA policy. Kindly reach out to
          company directly in you need any further information.
        </ThankYou>
        <CaseFooterNav next={{ label: 'Numi', to: ROUTES.NUMI }} />
      </CaseBody>
    </SiteLayout>
  )
}
