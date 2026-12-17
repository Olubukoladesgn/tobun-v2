import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { HeroGlow, SiteLayout } from '@/components/site/site-layout'
import { Container } from '@/components/site/primitives'
import { SmartImage } from '@/components/content/rich'
import { Reveal, enterDelay, stagger } from '@/components/motion/reveal'
import { certificatesQueryOptions } from '@/content/api'

export const Route = createFileRoute('/certificates')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(certificatesQueryOptions),
  component: CertificatesPage,
})

function CertificatesPage() {
  const {
    data: { certificatesPage: page, certificates },
  } = useSuspenseQuery(certificatesQueryOptions)

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-ink">
        <HeroGlow />
        <Container className="relative flex flex-col items-center pt-20 text-center md:pt-28">
          <h1
            style={enterDelay(0)}
            className="enter-rise text-display-xl font-medium"
          >
            {page.title}
          </h1>
          <p
            style={enterDelay(120)}
            className="enter-rise mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg"
          >
            {page.intro}
          </p>
          <SmartImage
            img={page.badge}
            sizes="240px"
            style={enterDelay(260)}
            className="enter-zoom mt-10 h-auto w-[200px] md:w-[240px]"
          />
        </Container>
      </section>

      <section className="bg-ink pt-14 pb-10 md:pt-16">
        <Container>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, i) => (
              <Reveal
                as="li"
                key={`${cert.title}-${i}`}
                delay={stagger(i % 3, 110)}
                className="group flex flex-col"
              >
                <SmartImage
                  img={cert.image}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                  loading="lazy"
                  className="aspect-[516/352] w-full rounded-xl bg-[#d9d9d9] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
                  {cert.description}
                </p>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 w-fit text-sm font-medium text-[#76d691] underline underline-offset-2"
                  >
                    Verify Here
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </SiteLayout>
  )
}
