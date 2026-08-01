import { Box, Button, Container, SimpleGrid, Stack, Text } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { SectionTitle } from "@/components/section-title";
import { MAX_WIDTH } from "@/utils/constants";
import { PAGES } from "@/utils/enums";
import { EventCard, EventCardSkeleton } from "@/components/events/event-card";
import { useRecentUpcomingEvents } from "@/builders/events/hooks";
import type { EventQueryResult } from "@/builders/events/api";
import type { EventCardProps } from "@/types";
import { optimizeImageUrl } from "@/utils/sanity";

const UPCOMING_EVENTS_COUNT = 3;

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

export function EventsSection() {
  const { data: events = [], isLoading } =
    useRecentUpcomingEvents(UPCOMING_EVENTS_COUNT);

  const cards = events.map(transformEventApi);

  return (
    <Container size="full" maw={MAX_WIDTH} py={100}>
      <Box className="flex justify-between items-center">
        <SectionTitle
          subtitle="MARK YOUR CALENDAR"
          title="Upcoming Events"
          id={PAGES.EVENTS}
        />
        <Button component={Link} to={PAGES.EVENTS} size="md" color="dark" radius="sm">
          View All Events
        </Button>
      </Box>

      <Stack mt={30} gap={40} align="center">
        {isLoading ? (
          <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg" w="100%">
            {Array.from({ length: UPCOMING_EVENTS_COUNT }).map((_, i) => (
              <EventCardSkeleton key={i} />
            ))}
          </SimpleGrid>
        ) : cards.length === 0 ? (
          <Text c="dimmed" ta="center" py={40}>
            No upcoming events right now — check back soon.
          </Text>
        ) : (
          <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg" w="100%">
            {cards.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </SimpleGrid>
        )}
      </Stack>
    </Container>
  );
}
