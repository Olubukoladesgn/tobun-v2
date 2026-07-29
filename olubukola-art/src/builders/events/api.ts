import { sanityClient } from "../client";
import {
  eventsFilteredPaginatedQuery,
  recentUpcomingEventsQuery,
  eventBySlugQuery,
} from "./queries";

// `sanity.types.ts` is a checked-in generated file (from `sanity typegen
// generate`) that can't be regenerated in this environment, so these new
// queries aren't reflected in it yet. Typed by hand here instead — matches
// the shape projected in queries.ts.
export interface EventQueryResult {
  _id: string;
  _type: "event";
  title: string;
  slug: string;
  excerpt: string;
  event_date: string | null;
  _createdAt: string;
  publishedAt: string;
  location: string;
  isPaid: boolean;
  image: { url: string | null; alt: string } | null;
}

export type Temporal = "all" | "upcoming" | "past";

export const eventApi = {
  async getEventsFilteredPaginated(params: {
    yearStart?: string | null;
    yearEnd?: string | null;
    temporal?: Temporal;
    limit?: number;
    offset?: number;
  }): Promise<EventQueryResult[]> {
    try {
      const {
        yearStart = null,
        yearEnd = null,
        temporal = "all",
        limit = 9,
        offset = 0,
      } = params;

      const events = await sanityClient.fetch(eventsFilteredPaginatedQuery, {
        yearStart,
        yearEnd,
        temporal,
        now: new Date().toISOString(),
        limit,
        offset,
      });
      return events as EventQueryResult[];
    } catch (error) {
      console.error("Error fetching events:", error);
      throw new Error("Failed to fetch events");
    }
  },

  async getRecentUpcomingEvents(limit: number = 3): Promise<EventQueryResult[]> {
    try {
      const events = await sanityClient.fetch(recentUpcomingEventsQuery, {
        now: new Date().toISOString(),
        limit,
      });
      return events as EventQueryResult[];
    } catch (error) {
      console.error("Error fetching upcoming events:", error);
      throw new Error("Failed to fetch upcoming events");
    }
  },

  async getEventBySlug(slug: string): Promise<EventQueryResult | null> {
    try {
      const event = await sanityClient.fetch(eventBySlugQuery, { slug });
      return event as EventQueryResult | null;
    } catch (error) {
      console.error("Error fetching event by slug:", error);
      throw new Error("Failed to fetch event");
    }
  },
};
