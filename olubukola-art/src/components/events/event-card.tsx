import {
  Badge,
  Box,
  Card,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconCalendarEvent, IconMapPin } from "@tabler/icons-react";
import clsx from "clsx";
import type { EventCardProps } from "@/types";

export interface EventCardComponentProps {
  event: EventCardProps;
  skeleton?: boolean;
}

export function EventCard({ event, skeleton }: EventCardComponentProps) {
  const dateLabel = event.eventDate
    ? new Date(event.eventDate).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Date to be announced";

  const isPast = event.eventDate ? new Date(event.eventDate) < new Date() : false;

  return (
    <Card withBorder shadow="none" padding="lg" radius="sm">
      <Card.Section inheritPadding pt="lg">
        <Box
          className={clsx({ skeleton })}
          style={{ height: 250, backgroundColor: "#f0f0f0", position: "relative" }}
        >
          <Image
            src={event.image}
            h={250}
            w="100%"
            maw={520}
            mx="auto"
            alt={event.title}
            fit="cover"
            radius="sm"
            loading="lazy"
          />

          <Group gap={6} style={{ position: "absolute", top: 10, left: 10 }}>
            <Badge color={event.isPaid ? "red.7" : "green.7"} variant="filled" radius="sm">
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

      <Stack gap={6} mt="md" h="100%">
        <Title
          order={4}
          className={clsx("font-playfair", { skeleton })}
          fz={22}
          fw={600}
        >
          {event.title}
        </Title>

        {event.excerpt && (
          <Text fz={14} c="gray.6" lineClamp={2} className={clsx({ skeleton })}>
            {event.excerpt}
          </Text>
        )}

        <Stack gap={4} mt="xs" className={clsx({ skeleton })}>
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
