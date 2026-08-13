import { createFileRoute } from "@tanstack/react-router";
import {
  Box,
  Container,
  Image,
  SimpleGrid,
  Stack,
  Tabs,
  Text,
  VisuallyHidden,
} from "@mantine/core";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { SectionTabs } from "@/components/shared/section-tabs";
import { BlogPostCard } from "@/components/blog/post-card";
import { MAX_WIDTH } from "@/utils/constants";
import {
  usePostsInfinite,
  usePostsByRangeInfinite,
} from "@/builders/blog/hooks";
import { usePageHero } from "@/builders/site/hooks";
import { optimizeImageUrl } from "@/utils/sanity";
import type { AllPostsQueryResult } from "@/builders/sanity.types";
import type { BlogPostProps } from "@/types";

const POSTS_PER_PAGE = 9;
// Individual year tabs go back this far...
const EARLIEST_YEAR = 2023;
// ...and everything older, down to this year, is grouped into one catch-all tab.
const OLDEST_ARCHIVE_YEAR = 2010;
const OLDER_TAB_VALUE = "older";

const transformPostApi = (post: AllPostsQueryResult[0]): BlogPostProps => ({
  id: post._id,
  slug: post.slug,
  title: post.title,
  authorName: post.author?.name ?? undefined,
  authorImage:
    optimizeImageUrl(post.author?.image?.url, { width: 150 }) ?? undefined,
  excerpt: post.excerpt || "",
  image:
    optimizeImageUrl(post.main_image?.url, { width: 700 }) ??
    `https://picsum.photos/549/622?random=${post._id}`,
  date: post.publishedAt,
  readTime: post.readingTime,
});

export const Route = createFileRoute("/blog/")({
  ssr: true,
  component: BlogIndex,
});

function BlogIndex() {
  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const list: number[] = [];
    for (let y = currentYear; y >= EARLIEST_YEAR; y--) list.push(y);
    return list;
  }, []);
  // Hero image now comes from Sanity (Page Hero → "Blog").
  const { imageUrl: heroImageUrl, alt: heroAlt } = usePageHero("blog");

  const tabs = useMemo(
    () => [
      { value: "all", label: "All" },
      ...years.map((y) => ({ value: String(y), label: String(y) })),
      {
        value: OLDER_TAB_VALUE,
        label: `${EARLIEST_YEAR - 1}-${OLDEST_ARCHIVE_YEAR}`,
      },
    ],
    [years],
  );

  const [activeTab, setActiveTab] = useState("all");
  const isAllTab = activeTab === "all";
  const isOlderTab = activeTab === OLDER_TAB_VALUE;

  // Resolve the active tab to a [startYear, endYearExclusive) range: a
  // single year for year tabs, or the full historical span for "older".
  const [rangeStart, rangeEnd] = isOlderTab
    ? [OLDEST_ARCHIVE_YEAR, EARLIEST_YEAR]
    : !isAllTab
      ? [Number(activeTab), Number(activeTab) + 1]
      : [NaN, NaN];

  // Both hooks are always called (rules of hooks); whichever tab is inactive
  // is simply disabled internally, so only one ever actually fetches.
  const allInfinite = usePostsInfinite(POSTS_PER_PAGE);
  const rangeInfinite = usePostsByRangeInfinite(
    rangeStart,
    rangeEnd,
    POSTS_PER_PAGE,
  );
  const infiniteQuery = isAllTab ? allInfinite : rangeInfinite;

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    infiniteQuery;

  const posts = useMemo(
    () => data?.pages.flatMap((page) => page.data.map(transformPostApi)) ?? [],
    [data],
  );

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  const emptyMessage = isAllTab
    ? "No posts yet — check back soon."
    : isOlderTab
      ? `No posts published in ${EARLIEST_YEAR - 1}-${OLDEST_ARCHIVE_YEAR} yet.`
      : `No posts published in ${activeTab} yet.`;

  return (
    <Stack gap={0} flex={1}>
      {/* This graphic has the title/subtitle/copy baked directly into it
          (now as a vector trace, same 2560x1106 design as the original
          jpeg), unlike the plain decorative SVGs used on the other pages —
          so it's bounded to the same aspect ratio the old plain SVG hero
          used (~3.69:1) instead of its native, much taller ratio, which is
          what was pushing it out too long and making the seam under the
          Nav feel off. Cropping from the top keeps the baked-in text/pill
          fully visible. */}
      {/* <Box style={{ aspectRatio: "1920 / 520", overflow: "hidden" }}> */}
      <Image
        // src="/images/new-blog-header.jpeg"
        // Original public-folder image — kept as a fallback for when no
        // hero image has been uploaded in Sanity yet.
        // src="/images/latest-blog.jpeg"
        src={heroImageUrl || "/images/latest-blog.jpeg"}
        alt={
          heroAlt ||
          "Blog and Event — stay updated with recent creative projects, studio notes, exhibition dates, and upcoming live events."
        }
        loading="eager"
        h="100%"
        w="100%"
        fit="cover"
        style={{ objectPosition: "top" }}
      />
      {/* </Box> */}
      <Container size="full" py={{ base: 30, md: 60 }} w="100%" maw={MAX_WIDTH}>
        <VisuallyHidden>
          <Text component="h1">All Blog Posts</Text>
        </VisuallyHidden>

        <SectionTabs
          value={activeTab}
          onChange={(value) => setActiveTab(value || "all")}
          defaultValue="all"
          tabs={tabs}
          mih={400}
        >
          <Tabs.Panel value={activeTab} pt="xl" className="w-full">
            {posts.length === 0 && !isLoading ? (
              <Text c="dimmed" ta="center" py={60}>
                {emptyMessage}
              </Text>
            ) : (
              <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg">
                {posts.map((post, idx) => (
                  <Box
                    key={post.id}
                    data-aos="fade-up"
                    data-aos-delay={Math.min(idx * 70, 420)}
                  >
                    <BlogPostCard post={post} skeleton={isLoading} />
                  </Box>
                ))}
              </SimpleGrid>
            )}

            {hasNextPage && (
              <Box className="flex justify-center py-8" ref={loadMoreRef}>
                <Box className="text-center">
                  {isFetchingNextPage ? (
                    <Box className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto" />
                  ) : (
                    <p className="text-gray-500">Loading more...</p>
                  )}
                </Box>
              </Box>
            )}
          </Tabs.Panel>
        </SectionTabs>
      </Container>
    </Stack>
  );
}
