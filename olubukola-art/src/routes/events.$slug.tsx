import { createFileRoute } from "@tanstack/react-router";
import { Center, Loader, Text } from "@mantine/core";

import { EventDetail } from "@/components/events/event-detail";
import { useEvent } from "@/builders/events/hooks";
import { getEventBySlug } from "@/builders/events/server-fns";
import { seo } from "@/utils/seo";
import { optimizeImageUrl } from "@/utils/sanity";

export const Route = createFileRoute("/events/$slug")({
  ssr: true,
  loader: async ({ params }) => {
    return await getEventBySlug({ data: params.slug });
  },
  head: ({ loaderData, params }) => {
    const event = loaderData as any;
    const title = event?.title
      ? `${event.title} | Olubukola Art`
      : "Event | Olubukola Art";
    const description = event?.excerpt || undefined;
    const image =
      optimizeImageUrl(event?.image?.url, { width: 1200 }) || undefined;

    return {
      meta: [
        ...seo({ title, description, image }),
        { name: "og:url", content: `/events/${params.slug}` },
        { name: "og:type", content: "article" },
      ],
    };
  },
  component: EventDetailRoute,
});

function EventDetailRoute() {
  const { slug } = Route.useParams();
  const { data, isLoading } = useEvent(slug);

  if (isLoading) {
    return (
      <Center py={80}>
        <Loader />
      </Center>
    );
  }

  if (!data) {
    return (
      <Center py={80}>
        <Text c="dimmed">Event not found.</Text>
      </Center>
    );
  }

  const shareUrl =
    typeof window === "undefined" ? `/events/${slug}` : window.location.href;

  return (
    <EventDetail
      shareUrl={shareUrl}
      data={{
        title: data.title,
        image:
          optimizeImageUrl(data.image?.url, { width: 1600 }) ??
          `https://picsum.photos/900/1200?random=${data._id}`,
        excerpt: data.excerpt || "",
        eventDate: data.event_date,
        location: data.location,
        isPaid: data.isPaid,
      }}
    />
  );
}
