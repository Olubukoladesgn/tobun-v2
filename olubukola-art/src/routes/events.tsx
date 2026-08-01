import { Outlet, createFileRoute } from "@tanstack/react-router";

// Layout route for the whole /events branch. Previously this file rendered
// the full events listing directly, which meant there was no <Outlet/> for
// the /events/$slug child route to render into — navigating there updated
// the URL but the listing page just stayed on screen. The actual listing UI
// now lives in events.index.tsx (mirrors the blog.tsx/blog.index.tsx split).
export const Route = createFileRoute("/events")({
  component: EventsLayout,
});

function EventsLayout() {
  return <Outlet />;
}
