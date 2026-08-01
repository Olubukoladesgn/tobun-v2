import { Badge, Box, Card, Group, Stack, Text, Title } from "@mantine/core";
import { IconCalendarEvent, IconMapPin } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import type { EventCardProps } from "@/types";

export interface EventCardComponentProps {
  event: EventCardProps;
}

export function EventCard({ event }: EventCardComponentProps) {
  const dateLabel = event.eventDate
    ? new Date(event.eventDate).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Date to be announced";

  const isPast = event.eventDate
    ? new Date(event.eventDate) < new Date()
    : false;

  // Mantine's polymorphic `component` typing can't narrow correctly across
  // this ternary (the `to`/`params` pair is only valid together with
  // `component={Link}`), so the combined prop bag needs a type escape hatch
  // here — it's still fully typed at the call site below via Card's props.
  const cardProps = event.slug
    ? ({
        component: Link,
        to: "/events/$slug",
        params: { slug: event.slug },
        style: { cursor: "pointer" },
      } as const as Record<string, unknown>)
    : {};

  return (
    <Card withBorder shadow="none" padding="lg" radius="sm" {...cardProps}>
      <Card.Section inheritPadding pt="lg">
        {/* Taller than a typical thumbnail on purpose — these are event
            flyers, so the whole poster (including any text near the edges)
            needs to stay legible rather than being cropped to fit a short,
            wide box. Blurred backdrop + object-contain (same technique as
            the gallery cards) keeps the card a fixed size while still
            showing the full flyer regardless of its native aspect ratio. */}
        <Box
          style={{
            height: 460,
            backgroundColor: "#f0f0f0",
            position: "relative",
            overflow: "hidden",
            borderRadius: "var(--mantine-radius-sm)",
          }}
        >
          <img
            aria-hidden
            alt=""
            src={event.image}
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60"
            style={{ filter: "blur(30px)", WebkitFilter: "blur(30px)" }}
            loading="lazy"
          />
          <img
            src={event.image}
            alt={event.title}
            className="relative h-full w-full object-contain"
            loading="lazy"
          />

          <Group gap={6} style={{ position: "absolute", top: 10, left: 10 }}>
            <Badge
              color={event.isPaid ? "red.7" : "green.7"}
              variant="filled"
              radius="sm"
            >
              {event.isPaid ? "Paid" : "Free"}
            </Badge>
            {isPast && (
              <Badge color="gray.7" variant="filled" radius="sm">
                Past
              </Badge>
            )}
          </Group>
        </Box>
      </Card.Section>

      {/* Cards were coming out different heights because the title could
          wrap to 1-3 lines depending on its length, and the excerpt block
          was skipped entirely for events with no excerpt filled in — so two
          cards side by side could differ by several lines of text even
          though the image above them was always the same size. Clamping the
          title/excerpt to a fixed number of lines (and always rendering the
          excerpt's space, blank or not) keeps every card the same overall
          height regardless of how much text a given event has. */}
      <Stack gap={6} mt="md" h="100%" justify="space-between">
        <Stack gap={6}>
          <Title
            order={4}
            className="font-playfair"
            fz={22}
            fw={600}
            lineClamp={2}
            mih={58}
          >
            {event.title}
          </Title>

          <Text fz={14} c="gray.6" lineClamp={2} mih={40}>
            {event.excerpt || " "}
          </Text>
        </Stack>

        <Stack gap={4}>
          <Group gap={6} wrap="nowrap">
            <IconCalendarEvent size={16} color="var(--mantine-color-red-6)" />
            <Text fz={13} c="red.6">
              {dateLabel}
            </Text>
          </Group>
          <Group gap={6} wrap="nowrap">
            <IconMapPin size={16} color="var(--mantine-color-gray-6)" />
            <Text fz={13} c="gray.6" lineClamp={1}>
              {event.location || "Location TBA"}
            </Text>
          </Group>
        </Stack>
      </Stack>
    </Card>
  );
}

// Loading placeholder for the events grid — deliberately made of plain
// shimmering blocks rather than the real EventCard fed fake data. Reusing
// EventCard with sample content meant, however briefly, showing a client
// made-up event title/flyer/date as if it were real. This has zero real
// data in it, so there's nothing to mistake for an actual event.
export function EventCardSkeleton() {
  return (
    <Card withBorder shadow="none" padding="lg" radius="sm">
      <Card.Section inheritPadding pt="lg">
        <Box
          className="skeleton"
          style={{
            height: 460,
            borderRadius: "var(--mantine-radius-sm)",
          }}
        />
      </Card.Section>

      <Stack gap={6} mt="md" h="100%" justify="space-between">
        <Stack gap={6}>
          <Box className="skeleton" style={{ height: 58, borderRadius: 4 }} />
          <Box className="skeleton" style={{ height: 40, borderRadius: 4 }} />
        </Stack>

        <Stack gap={8}>
          <Box
            className="skeleton"
            style={{ height: 16, width: "70%", borderRadius: 4 }}
          />
          <Box
            className="skeleton"
            style={{ height: 16, width: "50%", borderRadius: 4 }}
          />
        </Stack>
      </Stack>
    </Card>
  );
}
