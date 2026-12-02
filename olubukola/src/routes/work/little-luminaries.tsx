import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { SiteLayout } from '@/components/site/site-layout'
import {
  Bullets,
  CaseBody,
  CaseFooterNav,
  CaseHeading,
  CaseHero,
  Prose,
  ThankYou,
} from '@/components/site/case-study'
import { Reveal } from '@/components/motion/reveal'
import { ROUTES } from '@/config/routes'

export const Route = createFileRoute('/work/little-luminaries')({
  component: LittleLuminariesPage,
})

const IMG = '/images/little-luminaries'

function Shot({
  src,
  alt,
  width,
  height,
  maxWidth,
  className = '',
}: {
  src: string
  alt: string
  width: number
  height: number
  /** Width in the 1920px design */
  maxWidth: number
  className?: string
}) {
  return (
    <Reveal>
      <img
        src={`${IMG}/${src}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        style={{ maxWidth }}
        className={`h-auto w-full ${className}`}
      />
    </Reveal>
  )
}

/** Board image on the left, short explanation on the right */
function BoardWithNote({
  board,
  children,
}: {
  board: ReactNode
  children: ReactNode
}) {
  return (
    <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
      {board}
      <Prose className="max-w-[560px]">{children}</Prose>
    </div>
  )
}

const META = [
  'Project: Website Design',
  'Industry: Education',
  'Role: UI/UX Designer',
  'Scope: UX Planning, Information Architecture, Wireframing, UI Design, Design System and Prototyping',
  'Tool: Figma, Pinterest,',
]

const APPROACHES = [
  'Establish a clear and intuitive website structure.',
  'Organize information around parent needs.',
  'Present educational offerings in an engaging format.',
  "Communicate the institution's identity and values.",
  'Establish visual consistency across multiple pages.',
  'Create clear pathways for enquiries and engagement.',
  'Build a reusable design foundation.',
]

const AUDIENCES = [
  'Prospective parents: Families researching the institution and evaluating its suitability.',
  'Childcare-seeking families: Parents looking for information about care arrangements, activities and available services.',
  'Existing parents: Families who need access to information, communication and updates.',
  'School administrators and educators: The people responsible for presenting the institution and communicating with families',
  'The experience needed to accommodate different information needs without making the website difficult to navigate.',
]

function LittleLuminariesPage() {
  return (
    <SiteLayout>
      <CaseHero
        title="Little Luminaries"
        tagline="A refined digital shopping experience."
        tags={['Digital Experience', 'Website', 'Education']}
      />
      <div className="bg-white text-black">
        <div className="mx-auto w-full max-w-[1264px] px-5 sm:px-8">
          <Shot
            src="banner.jpg"
            alt="Laughing child with paint on her face. Little Luminaries is Nurturing Bright Futures to Adventures."
            width={533}
            height={184}
            maxWidth={560}
            className="-mt-px block"
          />
        </div>
      </div>
      <CaseBody>
        <img
          src={`${IMG}/logo.png`}
          alt="Little Luminaries logo"
          width={108}
          height={60}
          className="h-12 w-auto md:h-16"
        />

        <CaseHeading title="Project" accent="Overview" className="mt-10" />
        <Prose className="mt-6">
          <p className="font-semibold">LITTLE LUMINARIES</p>
          <p>
            Designing a Welcoming and Intuitive Digital Experience for a School
            and Childcare Centre
          </p>
          {META.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>
            Little Luminaries is a school and childcare centre. The project
            involved designing a comprehensive digital experience that would
            communicate the institution&apos;s identity, present its educational
            offering and provide an accessible platform for prospective and
            existing families.
          </p>
          <p>
            My objective was to create more than an attractive website. I wanted
            to establish a structured, engaging and intuitive experience that
            could help parents understand the institution, explore its offering
            and take meaningful next steps.
            <br />
            The project covered the design process from initial wireframes
            through high-fidelity interfaces, reusable components and
            interactive prototyping. Choosing a school or childcare center is an
            important decision for parents. Families need to understand the
            institution, its learning environment, educational approach and
            available services before deciding whether it is the right fit.
          </p>
          <p>
            The design challenge was to translate the institution&apos;s
            information and identity into a cohesive digital experience that
            communicates trust, simplifies information discovery and encourages
            parent engagement.
          </p>
          <p>
            I approached this as an opportunity to connect the
            institution&apos;s communication needs with the information and
            decision-making needs of families.
          </p>
        </Prose>

        <CaseHeading
          title="Research &"
          accent="design problem"
          className="mt-20"
        />
        <p className="mt-5 text-base font-semibold md:text-lg">
          PROBLEM STATEMENT REVIEW
        </p>
        <Shot
          src="personas.jpg"
          alt="Problem statements. User 1: Sharon Gabriel is a busy executive who needs daycare services to drop her 4 months baby because she has to resume work soon. User 2: Mike Adams is an accountant who needs a daycare for his 2 years old toddler because he's busy and needs few moments."
          width={1064}
          height={320}
          maxWidth={1120}
          className="mt-6"
        />

        <Prose className="mt-12">
          <p className="font-semibold">The Design Problem</p>
          <div>
            <p>
              How might we create a website that makes it easier for parents to
              understand, explore and engage with Little Luminaries while giving
              the institution a consistent and professional digital presence.
              This what my main problem, trusting a school with their children.
              My design approaches were:
            </p>
            <div className="mt-3">
              <Bullets items={APPROACHES} />
            </div>
          </div>
          <p className="mt-6 font-semibold">Who are my users</p>
          <p>
            Understanding my user was a major factor for me, as an overthinker,
            researching my user audience was my prospective to my design
            thinking.
          </p>
          <p>
            I approached the experience with four key audience groups in mind:
          </p>
          <Bullets items={AUDIENCES} />
        </Prose>

        <BoardWithNote
          board={
            <Shot
              src="ia.jpg"
              alt="Little Luminaries website main navigation: Home, About Us, Programmes, Our Team, Learning & Activities, Admissions, News & Resources, Contact"
              width={675}
              height={312}
              maxWidth={710}
            />
          }
        >
          <p>Information Architecture</p>
          <p>
            I approached the website as a connected ecosystem rather than a
            collection of independent pages.
          </p>
          <p>
            The proposed structure organized the experience around the
            institution&apos;s introduction, educational offering, people,
            activities, admissions and communication channels.
            <br />
            This provided a foundation for organizing content and helping
            different visitors find relevant information
          </p>
        </BoardWithNote>

        <CaseHeading title="Low-" accent="fidelity" className="mt-20" />
        <BoardWithNote
          board={
            <Shot
              src="lowfi.jpg"
              alt="Low-fidelity wireframes of the Little Luminaries pages"
              width={672}
              height={796}
              maxWidth={710}
            />
          }
        >
          <p>Wireframing and Structural Design</p>
          <p>
            I began with low-fidelity designs to establish page structure,
            content hierarchy, layout relationships and the placement of key
            elements.
          </p>
          <p>
            This allowed me to work through the organisation of the experience
            before committing to the final visual direction.
          </p>
        </BoardWithNote>

        <CaseHeading title="High-" accent="fidelity" className="mt-20" />
        <Shot
          src="hifi.jpg"
          alt="High-fidelity wireframes of the Little Luminaries pages"
          width={672}
          height={736}
          maxWidth={710}
          className="mt-8"
        />

        <CaseHeading title="Final-" accent="design" className="mt-20" />
        <Shot
          src="final.jpg"
          alt="Final Little Luminaries page designs"
          width={681}
          height={752}
          maxWidth={720}
          className="mt-8"
        />

        <CaseHeading title="Components" accent="fidelity" className="mt-20" />
        <Shot
          src="components.jpg"
          alt="Little Luminaries component library: photography, colour swatches, avatars, cards and testimonials"
          width={360}
          height={532}
          maxWidth={380}
          className="mt-8"
        />

        <h2 className="mt-20 text-display font-medium text-accent italic">
          Prototyping
        </h2>
        <Shot
          src="proto.jpg"
          alt="Prototype flows connecting the Little Luminaries pages in Figma"
          width={320}
          height={288}
          maxWidth={340}
          className="mt-8"
        />

        <ThankYou />
        <CaseFooterNav
          prev={{ label: 'Numi', to: ROUTES.NUMI }}
          next={{ label: 'Artistry', to: ROUTES.ARTISTRY }}
        />
      </CaseBody>
    </SiteLayout>
  )
}
