import { createFileRoute } from '@tanstack/react-router'
import { SiteLayout } from '@/components/site/site-layout'
import { Container } from '@/components/site/primitives'
import {
  Bullets,
  CaseFooterNav,
  CaseHeading,
  CaseHero,
  ThankYou,
} from '@/components/site/case-study'
import { Reveal } from '@/components/motion/reveal'
import { ROUTES } from '@/config/routes'

export const Route = createFileRoute('/work/numi')({
  component: NumiPage,
})

const IMG = '/images/numi'

function Figure({
  src,
  alt,
  width,
  height,
  className = '',
}: {
  src: string
  alt: string
  width: number
  height: number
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
        className={`h-auto w-full ${className}`}
      />
    </Reveal>
  )
}

function NumiPage() {
  return (
    <SiteLayout>
      <CaseHero
        title="Numi"
        tagline="A refined digital shopping experience."
        tags={['Design', 'Branding', 'Food']}
      />
      <div className="bg-white text-black">
        <Container className="pt-10 md:pt-14">
          <Figure
            src="banner.jpg"
            alt="Numi logo in red and white, above the Numi product line: food package, bottled water, yoghurts and fresh drinks. Caption: Everything about Numi was intentional."
            width={1123}
            height={1116}
            className="block rounded-2xl"
          />
        </Container>

        <div className="mx-auto grid grid-cols-1 mt-14 max-w-[1264px] gap-10 px-5 sm:px-8 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-14">
          <Figure
            src="burger.jpg"
            alt="Numi burger box, burgers and bottled water on a red Numi background"
            width={497}
            height={705}
          />
          <div className="lg:pt-2">
            <CaseHeading title="Brand Identity &" accent="Packaging" />
            <div className="mt-6 flex max-w-2xl flex-col gap-4 text-base leading-relaxed md:text-lg">
              <p>
                Numi is the food.
                <br />
                Numi is the everything taste that matter.
              </p>
              <p>
                <strong className="text-2xl font-semibold">Numi</strong> is a
                food brand named after the stomach in Yoruba “INUMI” and the “I”
                was taken away to represent oneself leaving Numi. I built the
                whole identity around hunger, love and strength. It has a deeper
                meaning, deeper story behind the brand, but it was after a meal
                saved a soul
              </p>
              <p>
                Numi gies with everyday craving, that’s why every taste of it
                matters. One of the key of our existence is through eating, more
                reason we are alive. Each color, concept has it’s own meaning,
                let us explore together, that’s why you are here.
              </p>
            </div>

            <CaseHeading
              title="Design Duties &"
              accent="Process"
              className="mt-14"
            />
            <div className="mt-4 text-base md:text-lg">
              <p className="font-semibold">CREATED</p>
              <div className="mt-3">
                <Bullets
                  items={[
                    'Logo and identity',
                    'All mockups',
                    '100 flyers for social media',
                    'Website mockup( Approved currently)',
                    'Dashboard ( Approved currently)',
                    'Mobile App (On review)',
                  ]}
                  loose
                />
              </div>
            </div>
          </div>
        </div>

        <Container className="pb-10">
          <CaseHeading title="Project" accent="Overview" className="mt-6" />
          <div className="mt-6 flex flex-col gap-6 text-base leading-relaxed md:text-lg">
            <dl className="grid grid-cols-[auto_1fr] gap-x-2">
              {[
                ['Brand:', 'NUMI'],
                ['Tagline:', 'Every Taste Matters'],
                ['Location:', 'Abuja, Nigeria'],
                ['Industry:', 'Food & Beverage'],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-semibold">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="font-semibold">Products and services:</p>
              <ul>
                {[
                  'Parfaits and yoghurt.',
                  'Different varieties of rice and rice dishes.',
                  'Shawarma.',
                  'Burgers.',
                  'Fresh drinks and other refreshments.',
                  'Other food offerings.',
                ].map((p) => (
                  <li key={p}>- {p}</li>
                ))}
              </ul>
            </div>
          </div>

          <CaseHeading title="Color" accent="Palettes" className="mt-20" />
          <Figure
            src="palette.jpg"
            alt="Numi colour palette: maroon #902724, off-white #F5F5F5, green #285D40, cream #FFF5E3 and dark brown #321819"
            width={935}
            height={703}
            className="mt-10"
          />

          <CaseHeading title="Typography" accent="system" className="mt-20" />
          <Figure
            src="typography.jpg"
            alt="Numi typography system with headings, buttons, tags and fields"
            width={656}
            height={295}
            className="mt-8 max-w-[840px]"
          />

          <CaseHeading
            title="Packaging &"
            accent="merchandise"
            className="mt-20"
          />
        </Container>

        <Container>
          <Figure
            src="packaging.jpg"
            alt="Numi packaging and merchandise: food boxes, coffee cups, milkshakes, yoghurt cups and Greek yoghurt tubs"
            width={1123}
            height={1122}
            className="block rounded-2xl"
          />
        </Container>

        <Container className="pb-12">
          <CaseHeading
            title="Social Media"
            accent="identity"
            className="mt-16"
          />
          <div className="mt-8 flex justify-center">
            <Figure
              src="social.jpg"
              alt="Numi social media flyer: Pick your phone and order now, Parfait now available, ₦5,500"
              width={432}
              height={610}
              className="max-w-[440px]"
            />
          </div>

          <CaseHeading
            title="Website"
            accent="low-fidelity proposal"
            className="mt-20"
          />
          <Figure
            src="website.jpg"
            alt="Numi website low-fidelity proposal: style guide, product listing and homepage wireframes"
            width={932}
            height={665}
            className="mt-8"
          />

          <CaseHeading
            title="Mobile app"
            accent="low-fidelity proposal"
            className="mt-20"
          />
          <Figure
            src="mobile.jpg"
            alt="Numi mobile app low-fidelity proposal: home, product and basket screens"
            width={414}
            height={261}
            className="mt-8 max-w-[540px]"
          />

          <ThankYou>
            <p className="font-semibold">
              This is all we could offer due to NDA policy. Kindly reach out to
              company directly in you need any further information
            </p>
            <p className="font-semibold">
              Email:{' '}
              <a
                href="mailto:Contactusnumi@gmail.com"
                className="hover:underline"
              >
                Contactusnumi@gmail.com
              </a>
            </p>
          </ThankYou>
          <CaseFooterNav
            prev={{ label: 'Latheevah', to: ROUTES.LATHEEVAH }}
            next={{
              label: 'Little Luminaries',
              to: ROUTES.LITTLE_LUMINARIES_CASE,
            }}
          />
        </Container>
      </div>
    </SiteLayout>
  )
}
