import { Badge, Box, Button, Group, Text } from "@mantine/core";
import {
  IconBrandFacebook,
  IconBrandWhatsapp,
  IconBrandX,
  IconCalendarEvent,
  IconMapPin,
} from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";

import { BreadCrumbs } from "@/components/shared/bread-crumbs";
import { PAGES } from "@/utils/enums";

export interface EventDetailData {
  title: string;
  image: string;
  excerpt?: string;
  eventDate: string | null;
  location: string;
  isPaid: boolean;
}

interface EventDetailProps {
  data: EventDetailData;
  shareUrl: string;
}

export function EventDetail({ data, shareUrl }: EventDetailProps) {
  const { title, image, excerpt, eventDate, location, isPaid } = data;

  const dateLabel = eventDate
    ? new Date(eventDate).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Date to be announced";

  const isPast = eventDate ? new Date(eventDate) < new Date() : false;

  const shareText = [
    `*${title}*`,
    excerpt?.trim(),
    "",
    `${dateLabel} — ${location || "Location TBA"}`,
    "",
    `See the flyer: ${shareUrl}`,
    "",
    `_Olubukola Art_`,
  ]
    .filter(Boolean)
    .join("\n");

  const encodedShareText = encodeURIComponent(shareText);
  const encodedShareUrl = encodeURIComponent(shareUrl);

  return (
    <section>
      {/* The flyer image is the whole point of this page — a client posts
          it as a poster, so it needs to be shown at full size and in full,
          never cropped. Blurred backdrop fills the rest of the hero band so
          portrait flyers (the common case) don't look awkward on wide
          screens, same technique as the blog post hero and the event/gallery
          cards. */}
      <div className="relative flex max-h-[80vh] justify-center overflow-hidden bg-[slategray]">
        <img
          aria-hidden
          alt=""
          src={image}
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50"
          style={{ filter: "blur(45px)", WebkitFilter: "blur(45px)" }}
          loading="eager"
        />
        <img
          alt={title}
          src={image}
          className="relative mx-auto max-h-[80vh] w-auto max-w-full object-contain"
          loading="eager"
        />
      </div>

      <article className="mx-auto w-full max-w-screen-md px-4 pb-10 pt-6 lg:px-0">
        <BreadCrumbs
          trail={[
            { title: "Home", to: PAGES.HOME },
            { title: "Events", to: PAGES.EVENTS },
            { title },
          ]}
        />

        <Group gap={8} mt={16}>
          <Badge color={isPaid ? "red.7" : "green.7"} variant="filled" radius="sm">
            {isPaid ? "Paid" : "Free"}
          </Badge>
          {isPast && (
            <Badge color="gray.7" variant="filled" radius="sm">
              Past event
            </Badge>
          )}
        </Group>

        <h1 className={clsx("mt-3 pb-2 text-3xl font-playfair font-semibold sm:text-4xl")}>
          {title}
        </h1>

        <Box className="mt-2 flex flex-col gap-2 border-b border-gray-2 pb-4">
          <Group gap={6} wrap="nowrap">
            <IconCalendarEvent size={18} color="var(--mantine-color-red-6)" />
            <Text fz={15} c="red.6">
              {dateLabel}
            </Text>
          </Group>
          <Group gap={6} wrap="nowrap">
            <IconMapPin size={18} color="var(--mantine-color-gray-6)" />
            <Text fz={15} c="gray.6">
              {location || "Location TBA"}
            </Text>
          </Group>
        </Box>

        {excerpt && (
          <Text fz={16} c="gray.7" mt={16} className="whitespace-pre-line">
            {excerpt}
          </Text>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={image}
            target="_blank"
            rel="noreferrer noopener"
            className="text-sm font-medium underline text-gray-700 hover:text-black"
          >
            View full-size flyer
          </a>

          <p className="ml-auto flex items-center gap-3 text-lg font-medium text-red-5">
            Share:
            <a
              href={`whatsapp://send?text=${encodedShareText}`}
              data-action="share/whatsapp/share"
              target="_blank"
              rel="noreferrer noopener"
            >
              <IconBrandWhatsapp size={24} color="#25D366" />
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedShareUrl}&quote=${encodedShareText}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              <IconBrandFacebook size={24} color="#316FF6" />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodedShareText}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              <IconBrandX size={24} />
            </a>
          </p>
        </div>
      </article>

      <div className="flex justify-center">
        <Button
          className="mx-auto mb-8 mt-3 w-fit"
          size="md"
          color="dark"
          radius="sm"
          component={Link}
          to={PAGES.EVENTS}
        >
          View all events
        </Button>
      </div>
    </section>
  );
}
