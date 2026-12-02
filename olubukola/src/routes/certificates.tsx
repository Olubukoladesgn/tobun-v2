import { createFileRoute } from '@tanstack/react-router'
import { HeroGlow, SiteLayout } from '@/components/site/site-layout'
import { Container } from '@/components/site/primitives'
import { CERTIFICATES } from '@/config/certificates'
import { Reveal, enterDelay, stagger } from '@/components/motion/reveal'

export const Route = createFileRoute('/certificates')({
  component: CertificatesPage,
})

function CertificatesPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-ink">
        <HeroGlow />
        <Container className="relative flex flex-col items-center pt-20 text-center md:pt-28">
          <h1
            style={enterDelay(0)}
            className="enter-rise text-display-xl font-medium"
          >
            Welcome To Certificates
          </h1>
          <p
            style={enterDelay(120)}
            className="enter-rise mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg"
          >
            Every certificate I earn represents more than a qualification. It
            represents new knowledge, fresh perspectives and skills that
            continuously shape how I think, approach challenges and create
            meaningful design solutions. I believe great designers never stop
            learning. Every new concept I explore strengthens my ability to
            understand problems, make informed design decisions and create
            better experiences.
          </p>
          <img
            src="/images/certificates/talented-designer.png"
            alt="Badge: A talented Designer, Tobun Olubukola Rasheedat"
            width={313}
            height={204}
            style={enterDelay(260)}
            className="enter-zoom mt-10 w-[200px] md:w-[240px]"
          />
        </Container>
      </section>

      <section className="bg-ink pt-14 pb-10 md:pt-16">
        <Container>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert, i) => (
              <Reveal
                as="li"
                key={cert.image}
                delay={stagger(i % 3, 110)}
                className="group flex flex-col"
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  width={516}
                  height={352}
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
