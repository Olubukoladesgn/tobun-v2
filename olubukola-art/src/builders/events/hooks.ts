import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import {
  getEventsFilteredPaginated,
  getRecentUpcomingEvents,
  getEventBySlug,
} from "./server-fns";
import type { EventQueryResult, Temporal } from "./api";

interface InfiniteEventsResponse {
  data: EventQueryResult[];
  hasMore: boolean;
  nextOffset: number;
}

// Infinite-scroll pagination for the /events page. `yearStart`/`yearEnd`
// (ISO strings) narrow to a year range — pass null/null for the "All" tab.
// `temporal` layers the upcoming/past filter on top, independent of the
// year tab, matching the blog's usePostsByRangeInfinite pattern.
//
// Deliberately no `placeholderData` here (unlike the non-infinite hooks
// below) — the blog's infinite hooks don't use it either, and adding it
// here previously meant `isLoading` flipped to false immediately (since
// placeholder data counts as "data"), so the skeleton state never showed.
// The /events page shows a plain "no events" empty state once loading has
// finished and there's genuinely nothing in Sanity — no sample/dummy data.
export const useEventsInfinite = (
  yearStart: string | null,
  yearEnd: string | null,
  temporal: Temporal = "all",
  limit: number = 9,
) => {
  return useInfiniteQuery({
    queryKey: ["events", "infinite", yearStart, yearEnd, temporal],
    queryFn: async ({ pageParam }: { pageParam: number }) => {
      const data = await getEventsFilteredPaginated({
        data: { yearStart, yearEnd, temporal, limit, offset: pageParam },
      });
      return {
        data,
        hasMore: data.length === limit,
        nextOffset: pageParam + limit,
      } as InfiniteEventsResponse;
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage: InfiniteEventsResponse) =>
      lastPage.hasMore ? lastPage.nextOffset : undefined,
  });
};

// No placeholderData here either, for the same reason as the infinite query
// above — the homepage "Upcoming Events" section renders its own skeleton
// cards while `isLoading` is true, instead of briefly showing a client's
// visitors a fake made-up event.
export const useRecentUpcomingEvents = (limit: number = 3) => {
  return useQuery({
    queryKey: ["events", "upcoming", "recent", limit],
    queryFn: () => getRecentUpcomingEvents({ data: limit }),
  });
};

export const useEvent = (slug: string) => {
  return useQuery({
    queryKey: ["event", slug],
    queryFn: () => getEventBySlug({ data: slug }),
    enabled: !!slug,
  });
};
