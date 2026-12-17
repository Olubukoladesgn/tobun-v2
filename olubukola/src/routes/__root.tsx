import {
  DefaultGlobalNotFound,
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
// import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
// import { TanStackDevtools } from '@tanstack/react-devtools'
import { MantineProvider } from '@mantine/core'
import { NuqsAdapter } from 'nuqs/adapters/tanstack-router'

// import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'
import { Analytics } from '@vercel/analytics/react'
import appCss from '../styles.css?url'
import type { QueryClient } from '@tanstack/react-query'
import { ScrollToTop } from '@/components/scroll-to-top'
import { settingsQueryOptions } from '@/content/api'

import '@mantine/core/styles.css'
import '@mantine/carousel/styles.css'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  // Site settings (nav, CTA, footer, SEO) are needed on every page
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(settingsQueryOptions),
  head: ({ loaderData }) => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: loaderData?.siteTitle ?? 'Olubukola Tobun Portfolio',
      },
      ...(loaderData?.seoDescription
        ? [{ name: 'description', content: loaderData.seoDescription }]
        : []),
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  notFoundComponent: DefaultGlobalNotFound,
  component: RootComponent,
  shellComponent: RootDocument,
})

function RootComponent() {
  // Scroll position on navigation is handled by the router
  // (scrollRestoration + defaultHashScrollIntoView in router.tsx)
  return (
    <>
      <NuqsAdapter>
        <Outlet />
        <ScrollToTop />
      </NuqsAdapter>
    </>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <MantineProvider>{children}</MantineProvider>
        {/* <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        /> */}
        <Analytics />
        <Scripts />
      </body>
    </html>
  )
}
