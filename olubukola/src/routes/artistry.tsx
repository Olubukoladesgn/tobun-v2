import { createFileRoute } from '@tanstack/react-router'
import { SiteLayout } from '@/components/site/site-layout'
import { CaseBody, CaseFooterNav, CaseHero } from '@/components/site/case-study'
import { Reveal, enterDelay, stagger } from '@/components/motion/reveal'
import { ROUTES } from '@/config/routes'

export const Route = createFileRoute('/artistry')({
  component: ArtistryPage,
})

const IMG = '/images/artistry'

const ARTWORKS = [
  {
    src: 'key-portrait.jpg',
    alt: 'Painting of a woman with green curly hair holding a key, on an orange background',
  },
  {
    src: 'bead-art.jpg',
    alt: 'Close-up of bead art in yellow, blue, red and white',
  },
  {
    src: 'red-hair.jpg',
    alt: 'Painting of a figure whose hair is made of red and orange brush strokes',
  },
  {
    src: 'flower-face.jpg',
    alt: 'Painting of a woman with flowers over her eyes on a green background',
  },
]

function ArtistryPage() {
  return (
    <SiteLayout>
      <CaseHero
        title="Creative"
        tagline="A refined art shopping experience."
        tags={[
          'Artistic Direction',
          'Creative Thinking',
          'Visual & Digital story-telling',
        ]}
      />
      <CaseBody>
        <div className="-mt-12 flex flex-col-reverse gap-8 md:-mt-16 lg:flex-row lg:items-start lg:justify-between">
          <div
            style={enterDelay(200)}
            className="enter-rise max-w-3xl pt-0 text-base leading-relaxed md:text-lg lg:pt-12"
          >
            <p className="font-semibold">
              Art is my language. Creativity is my expression.
            </p>
            <p>
              My artistic practice explores the intersection of fine art, bead
              art, digital creativity and visual storytelling. Through
              experimentation with materials, colours, textures and ideas, I
              create visual expressions that communicate identity, emotion and
              perspective.
            </p>
            <p>
              Every piece is an opportunity to explore something new, challenge
              creative boundaries and transform imagination into meaningful
              visual experiences.
            </p>
          </div>
          <img
            src={`${IMG}/artist-hand.jpg`}
            alt="A hand covered in blue paint holding a small blue canvas"
            width={461}
            height={333}
            style={enterDelay(300)}
            className="enter-zoom w-full max-w-[320px] self-end lg:self-start"
          />
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ARTWORKS.map((art, i) => (
            <Reveal
              as="li"
              key={art.src}
              variant="scale"
              delay={stagger(i % 2, 140)}
            >
              <img
                src={`${IMG}/${art.src}`}
                alt={art.alt}
                width={788}
                height={698}
                loading="lazy"
                className="h-auto w-full rounded-xl"
              />
            </Reveal>
          ))}
        </ul>

        <Reveal variant="scale">
          <img
            src={`${IMG}/collage.jpg`}
            alt="Collage: CapitalOne and UBA ATM card designs, a digital illustration of figures beneath a tree, and Olubukola painting in her studio"
            width={1601}
            height={1126}
            loading="lazy"
            className="mt-16 h-auto w-full rounded-2xl md:mt-24"
          />
        </Reveal>

        <div className="mt-8 flex flex-col gap-2 text-lg font-semibold md:text-xl">
          <p>Thank you</p>
          <p>
            <a
              href="https://www.art.olubukola.com"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              www.art.olubukola.com
            </a>{' '}
            for more art series
          </p>
        </div>
        <CaseFooterNav
          prev={{
            label: 'Little Luminaries',
            to: ROUTES.LITTLE_LUMINARIES_CASE,
          }}
        />
      </CaseBody>
    </SiteLayout>
  )
}
