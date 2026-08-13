import { createFileRoute } from "@tanstack/react-router";
import {
  Box,
  Container,
  Image,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Tabs,
  Text,
  VisuallyHidden,
} from "@mantine/core";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { SectionTabs } from "@/components/shared/section-tabs";
import { EventCard, EventCardSkeleton } from "@/components/events/event-card";
import { MAX_WIDTH } from "@/utils/constants";
import { useEventsInfinite } from "@/builders/events/hooks";
import { usePageHero } from "@/builders/site/hooks";
import { optimizeImageUrl } from "@/utils/sanity";
import type { EventQueryResult } from "@/builders/events/api";
import type { EventCardProps } from "@/types";

const EVENTS_PER_PAGE = 9;
// Individual year tabs go back this far...
const EARLIEST_YEAR = 2023;
// ...and everything older, down to this year, is grouped into one catch-all tab.
const OLDEST_ARCHIVE_YEAR = 2010;
const OLDER_TAB_VALUE = "older";

type Temporal = "all" | "upcoming" | "past";

const transformEventApi = (event: EventQueryResult): EventCardProps => ({
  id: event._id,
  slug: event.slug,
  title: event.title,
  excerpt: event.excerpt || "",
  image:
    optimizeImageUrl(event.image?.url, { width: 700 }) ??
    `https://picsum.photos/549/622?random=${event._id}`,
  eventDate: event.event_date,
  location: event.location,
  isPaid: event.isPaid,
});

export const Route = createFileRoute("/events/")({
  ssr: true,
  component: EventsIndex,
});

function EventsIndex() {
  const currentYear = new Date().getFullYear();
  // Hero image now comes from Sanity (Page Hero → "Events").
  const { imageUrl: heroImageUrl, alt: heroAlt } = usePageHero("events");

  const [temporal, setTemporal] = useState<Temporal>("upcoming");

  // The year tabs on offer depend on which temporal filter is active:
  // "Upcoming" only makes sense for the current year and later (a past
  // year can't have upcoming events in it), "Past" only makes sense for
  // the current year and earlier, and "All" shows the full span. The
  // current year appears in both Upcoming and Past since a single year can
  // contain events that have already happened and events still to come.
  const years = useMemo(() => {
    const list: number[] = [];
    if (temporal === "upcoming") {
      for (let y = currentYear + 1; y >= currentYear; y--) list.push(y);
    } else if (temporal === "past") {
      for (let y = currentYear; y >= EARLIEST_YEAR; y--) list.push(y);
    } else {
      for (let y = currentYear + 1; y >= EARLIEST_YEAR; y--) list.push(y);
    }
    return list;
  }, [temporal, currentYear]);

  // The "older" catch-all bucket is inherently in the past, so it only
  // makes sense alongside the Past and All filters.
  const showOlderTab = temporal !== "upcoming";

  const tabs = useMemo(
    () => [
      { value: "all", label: "All" },
      ...years.map((y) => ({ value: String(y), label: String(y) })),
      ...(showOlderTab
        ? [
            {
              value: OLDER_TAB_VALUE,
              label: `${EARLIEST_YEAR - 1}-${OLDEST_ARCHIVE_YEAR}`,
            },
          ]
        : []),
    ],
    [years, showOlderTab],
  );

  const [activeTab, setActiveTab] = useState("all");

  // If switching the temporal filter makes the currently selected year tab
  // disappear (e.g. you were looking at 2024 under "Past" then switched to
  // "Upcoming"), fall back to "All" instead of silently querying a range
  // that's no longer shown as selected anywhere.
  useEffect(() => {
    if (!tabs.some((tab) => tab.value === activeTab)) {
      setActiveTab("all");
    }
  }, [tabs, activeTab]);

  const isAllTab = activeTab === "all";
  const isOlderTab = activeTab === OLDER_TAB_VALUE;

  // Resolve the active tab to a [startYear, endYearExclusive) range: a
  // single year for year tabs, or the full historical span for "older",
  // or null/null for "All" (no year restriction — the temporal filter
  // below still applies independently).
  const [rangeStart, rangeEnd]: [string | null, string | null] = isOlderTab
    ? [
        `${OLDEST_ARCHIVE_YEAR}-01-01T00:00:00.000Z`,
        `${EARLIEST_YEAR}-01-01T00:00:00.000Z`,
      ]
    : !isAllTab
      ? [
          `${activeTab}-01-01T00:00:00.000Z`,
          `${Number(activeTab) + 1}-01-01T00:00:00.000Z`,
        ]
      : [null, null];

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useEventsInfinite(rangeStart, rangeEnd, temporal, EVENTS_PER_PAGE);

  const events = useMemo(
    () => data?.pages.flatMap((page) => page.data.map(transformEventApi)) ?? [],
    [data],
  );

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <Stack gap={0} flex={1}>
      {/* <Image src="/svgs/blog-hero.svg" alt="Events Hero" loading="eager" /> */}
      <Image
        // src="/images/new-event-header.jpeg"
        // Original public-folder image — kept as a fallback for when no
        // hero image has been uploaded in Sanity yet.
        // src="/images/latest-event.jpeg"
        src={heroImageUrl || "/images/latest-event.jpeg"}
        alt={heroAlt || "Events Hero"}
        loading="eager"
      />

      <Container size="full" py={{ base: 30, md: 60 }} w="100%" maw={MAX_WIDTH}>
        <VisuallyHidden>
          <Text component="h1">All Events</Text>
        </VisuallyHidden>

        <Box
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          mb={20}
        >
          <SegmentedControl
            value={temporal}
            onChange={(value) => setTemporal(value as Temporal)}
            color="dark"
            data={[
              { label: "Upcoming", value: "upcoming" },
              { label: "All", value: "all" },
              { label: "Past", value: "past" },
            ]}
          />
        </Box>

        <SectionTabs
          value={activeTab}
          onChange={(value) => setActiveTab(value || "all")}
          defaultValue="all"
          tabs={tabs}
          mih={400}
        >
          <Tabs.Panel value={activeTab} pt="xl" className="w-full">
            {isLoading ? (
              <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg">
                {Array.from({ length: EVENTS_PER_PAGE }).map((_, i) => (
                  <EventCardSkeleton key={i} />
                ))}
              </SimpleGrid>
            ) : events.length === 0 ? (
              <Text c="dimmed" ta="center" py={60}>
                No events at the moment — check back soon.
              </Text>
            ) : (
              <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg">
                {events.map((event, idx) => (
                  <Box
                    key={event.id}
                    data-aos="fade-up"
                    data-aos-delay={Math.min(idx * 70, 420)}
                  >
                    <EventCard event={event} />
                  </Box>
                ))}
              </SimpleGrid>
            )}

            {hasNextPage && (
              <Box className="flex justify-center py-8" ref={loadMoreRef}>
                <Box className="text-center">
                  {isFetchingNextPage ? (
                    <Box className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto" />
                  ) : (
                    <p className="text-gray-500">Loading more...</p>
                  )}
                </Box>
              </Box>
            )}
          </Tabs.Panel>
        </SectionTabs>
      </Container>
    </Stack>
  );
}
