import { faker } from "@faker-js/faker";
import type { EventQueryResult } from "./api";

const eventTitles = [
  "Holiday Fun Package",
  "Summer Art Workshop",
  "Spring Exhibition Opening",
  "Winter Creative Session",
  "Autumn Art Festival",
  "Children's Art Day",
  "Corporate Team Building",
  "Private Art Class",
];

export const generateEvents = (count: number = 6): EventQueryResult[] => {
  return Array.from({ length: count }, (_, i) => {
    const eventDate = faker.date.soon({ days: 90 });
    return {
      _id: `event-${i + 1}`,
      _type: "event" as const,
      title: eventTitles[i % eventTitles.length] || faker.lorem.words({ min: 2, max: 4 }),
      slug: faker.helpers.slugify(
        eventTitles[i % eventTitles.length] || faker.lorem.words({ min: 2, max: 4 }),
      ),
      excerpt: faker.lorem.sentence(),
      event_date: eventDate.toISOString(),
      _createdAt: eventDate.toISOString(),
      publishedAt: eventDate.toISOString(),
      location: faker.helpers.arrayElement([
        "The Grand Hall, Lagos",
        "Online via Zoom",
        "Olubukola Art Studio, Abuja",
      ]),
      isPaid: faker.datatype.boolean(0.4),
      image: {
        url: `https://picsum.photos/700/500?random=event-${i + 1}`,
        alt: eventTitles[i % eventTitles.length] || "Event flyer",
      },
    };
  });
};

export const events = generateEvents(6);

export const upcomingEvents = [...events]
  .filter((event) => new Date(event.event_date!) >= new Date())
  .sort(
    (a, b) => new Date(a.event_date!).getTime() - new Date(b.event_date!).getTime(),
  )
  .slice(0, 3);
