import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { SiteLayout } from '@/components/site/site-layout'
import { CaseBody, CaseFooterNav, CaseHero } from '@/components/site/case-study'
import { SmartImage } from '@/components/content/rich'
import { Reveal, enterDelay, stagger } from '@/components/motion/reveal'
import { artistryQueryOptions, settingsQueryOptions } from '@/content/api'
import { neighbours } from '@/content/nav'

export const Route = createFileRoute('/artistry')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(artistryQueryOptions),
  component: ArtistryPage,
})

function ArtistryPage() {
  const {
    data: { artistryPage: page, projects },
  } = useSuspenseQuery(artistryQueryOptions)
  const { data: settings } = useSuspenseQuery(settingsQueryOptions)
  const { prev, next } = neighbours(projects, '/artistry')

  return (
    <SiteLayout>
      <CaseHero title={page.title} tagline={page.tagline} tags={page.tags} />
      <CaseBody>
        <div className="-mt-12 flex flex-col-reverse gap-8 md:-mt-16 lg:flex-row lg:items-start lg:justify-between">
          <div
            style={enterDelay(200)}
            className="enter-rise max-w-3xl pt-0 text-base leading-relaxed md:text-lg lg:pt-12"
          >
            <p className="font-semibold">{page.introTitle}</p>
            {page.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <SmartImage
            img={page.sideImage}
            sizes="320px"
            style={enterDelay(300)}
            className="enter-zoom h-auto w-full max-w-[320px] self-end lg:self-start"
          />
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {page.artworks.map((art, i) => (
            <Reveal
              as="li"
              key={`${art.url}-${i}`}
              variant="scale"
              delay={stagger(i % 2, 140)}
            >
              <SmartImage
                img={art}
                sizes="(min-width: 768px) 600px, 90vw"
                loading="lazy"
                className="h-auto w-full rounded-xl"
              />
            </Reveal>
          ))}
        </ul>

        <Reveal variant="scale">
          <SmartImage
            img={page.collage}
            sizes="(min-width: 1264px) 1200px, 100vw"
            loading="lazy"
            className="mt-16 h-auto w-full rounded-2xl md:mt-24"
          />
        </Reveal>

        <div className="mt-8 flex flex-col gap-2 text-lg font-semibold md:text-xl">
          <p>{page.closingTitle}</p>
          {page.linkUrl && (
            <p>
              <a
                href={page.linkUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {page.linkLabel}
              </a>{' '}
              {page.linkSuffix}
            </p>
          )}
        </div>
        <CaseFooterNav prev={prev} next={next} navTitle={settings.navTitle} />
      </CaseBody>
    </SiteLayout>
  )
}
