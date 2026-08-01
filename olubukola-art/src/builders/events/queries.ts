import { defineQuery } from "groq";

// Single flexible query used for the /events page. `$yearStart`/`$yearEnd`
// narrow to a year range when set (or pass null for the "All" tab), and
// `$temporal` narrows to "upcoming" (event_date >= now), "past"
// (event_date < now), or "all" (no temporal filter) — the two controls are
// independent and combine, mirroring how the blog page's year tabs work but
// with an extra upcoming/past axis layered on top.
export const eventsFilteredPaginatedQuery = defineQuery(`*[
  _type == "event"
  && ($yearStart == null || event_date >= $yearStart)
  && ($yearEnd == null || event_date < $yearEnd)
  && (
    $temporal == "all"
    || ($temporal == "upcoming" && event_date >= $now)
    || ($temporal == "past" && event_date < $now)
  )
] | order(event_date desc) [$offset...$offset + $limit] {
  _id,
  _type,
  "title": coalesce(title, ""),
  // The slug field isn't required in Sanity, so events created without one
  // would otherwise get "" here — which made their cards unclickable (no
  // usable /events/$slug URL). Falling back to _id guarantees every event
  // always resolves to a working detail page link.
  "slug": coalesce(slug.current, _id),
  "excerpt": coalesce(excerpt, ""),
  event_date,
  _createdAt,
  "publishedAt": coalesce(published_at, _createdAt),
  "location": coalesce(location, ""),
  "isPaid": coalesce(is_paid, false),
  image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

// Homepage "Events" section: next 3 upcoming events, soonest first.
export const recentUpcomingEventsQuery = defineQuery(`*[
  _type == "event" && event_date >= $now
] | order(event_date asc) [0...$limit] {
  _id,
  _type,
  "title": coalesce(title, ""),
  // The slug field isn't required in Sanity, so events created without one
  // would otherwise get "" here — which made their cards unclickable (no
  // usable /events/$slug URL). Falling back to _id guarantees every event
  // always resolves to a working detail page link.
  "slug": coalesce(slug.current, _id),
  "excerpt": coalesce(excerpt, ""),
  event_date,
  _createdAt,
  "publishedAt": coalesce(published_at, _createdAt),
  "location": coalesce(location, ""),
  "isPaid": coalesce(is_paid, false),
  image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

export const eventBySlugQuery = defineQuery(`*[
  _type == "event" && (slug.current == $slug || _id == $slug)
][0] {
  _id,
  _type,
  "title": coalesce(title, ""),
  // The slug field isn't required in Sanity, so events created without one
  // would otherwise get "" here — which made their cards unclickable (no
  // usable /events/$slug URL). Falling back to _id guarantees every event
  // always resolves to a working detail page link.
  "slug": coalesce(slug.current, _id),
  "excerpt": coalesce(excerpt, ""),
  event_date,
  _createdAt,
  "publishedAt": coalesce(published_at, _createdAt),
  "location": coalesce(location, ""),
  "isPaid": coalesce(is_paid, false),
  image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);
