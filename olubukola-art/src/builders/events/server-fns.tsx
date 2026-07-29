import { createServerFn } from "@tanstack/react-start";
import { eventApi, type Temporal } from "./api";

export const getEventsFilteredPaginated = createServerFn({ method: "GET" })
  .inputValidator(
    (params: {
      yearStart?: string | null;
      yearEnd?: string | null;
      temporal?: Temporal;
      limit?: number;
      offset?: number;
    }) => ({
      yearStart: params.yearStart ?? null,
      yearEnd: params.yearEnd ?? null,
      temporal: params.temporal ?? "all",
      limit: params.limit || 9,
      offset: params.offset || 0,
    }),
  )
  .handler(async ({ data }) => {
    return await eventApi.getEventsFilteredPaginated(data);
  });

export const getRecentUpcomingEvents = createServerFn({ method: "GET" })
  .inputValidator((limit?: number) => limit || 3)
  .handler(async ({ data: limit }) => {
    return await eventApi.getRecentUpcomingEvents(limit);
  });

export const getEventBySlug = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    return await eventApi.getEventBySlug(slug);
  });
