import { createFileRoute } from "@tanstack/react-router";
import {
  Box,
  Container,
  Image,
  SimpleGrid,
  Stack,
  Tabs,
  Text,
} from "@mantine/core";
import { SectionTabs } from "@/components/shared/section-tabs";
import { MAX_WIDTH } from "@/utils/constants";
import { SectionTitle } from "@/components/section-title";
import {
  useGalleries,
  useCategoriesWithCount,
  useGalleriesInfinite,
  useGalleriesByAlbumInfinite,
  usePageHero,
} from "@/builders";
import type {
  AllGalleriesQueryResult,
  AlbumsWithCountQueryResult,
} from "@/builders/sanity.types";
import type { ArtworkCardProps } from "@/types";
import { useState, useEffect, useCallback, useRef } from "react";

import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";
import { optimizeImageUrl } from "@/utils/sanity";
import { useLikedArtworks } from "@/utils/use-liked-artworks";
import {
  GalleryCard,
  SimpleGalleryCard,
  hasCompleteInfo,
} from "@/components/gallery-card";

// Grid thumbnails render at up to 520px wide (see maw={520} below) — request
// a resized image instead of shipping the full-resolution original. The
// lightbox gets a larger variant since it's shown full-screen, one at a time.
const GRID_THUMB_WIDTH = 700;
const LIGHTBOX_WIDTH = 1600;

const transformGalleryApi = (
  gallery: AllGalleriesQueryResult[0],
): ArtworkCardProps => {
  return {
    id: gallery._id,
    title: gallery.title,
    description: gallery.excerpt || "",
    artist: "Olubukola's Art",
    image: optimizeImageUrl(gallery.main_image?.url, {
      width: GRID_THUMB_WIDTH,
    }),
    fullImage: optimizeImageUrl(gallery.main_image?.url, {
      width: LIGHTBOX_WIDTH,
    }),
    size: {
      height: gallery.size?.height ?? 0,
      width: gallery.size?.width ?? 0,
    },
    date: gallery.created_at
      ? new Date(gallery.created_at).toLocaleDateString()
      : "",
    price: {
      currency: gallery.price?.currency ?? "NGN",
      amount: gallery.price?.amount ?? 0,
    },
    availability: gallery.availability,
  };
};

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  ssr: true,
});

function GalleryPage() {
  const { data: galleries, isPlaceholderData: isGalleriesPlaceholder } =
    useGalleries();
  const { data: albums, isPlaceholderData: isAlbumsPlaceholder } =
    useCategoriesWithCount();
  // Hero image now comes from Sanity (Page Hero → "Gallery").
  const { imageUrl: heroImageUrl, alt: heroAlt } = usePageHero("gallery");
  const [activeTab, setActiveTab] = useState("all");
  const { isLiked, toggleLike } = useLikedArtworks();

  const ITEMS_PER_PAGE = 12;
  const isAllTab = activeTab === "all";

  const isPlaceholderData = isGalleriesPlaceholder || isAlbumsPlaceholder;

  const selectedAlbum = albums?.find(
    (album: AlbumsWithCountQueryResult[0]) => album.slug === activeTab,
  );

  // Use appropriate infinite query based on active tab
  const infiniteQuery = isAllTab
    ? useGalleriesInfinite(ITEMS_PER_PAGE)
    : useGalleriesByAlbumInfinite(selectedAlbum?._id || "", ITEMS_PER_PAGE);

  const {
    data: infiniteData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = infiniteQuery;

  // Flatten the infinite query data and transform to ArtworkCardProps
  const allArtworks =
    infiniteData?.pages.flatMap((page) => page.data.map(transformGalleryApi)) ||
    [];

  // Initialize PhotoSwipe lightbox
  useEffect(() => {
    const lightboxInstance = new PhotoSwipeLightbox({
      gallery: "#gallery-grid",
      children: "a[data-pswp-src]",
      pswpModule: () => import("photoswipe"),
    });

    lightboxInstance.init();

    return () => {
      lightboxInstance.destroy();
    };
  }, []);

  // Load more function for infinite scroll
  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Show every album defined in Sanity as a tab, even ones with no artwork
  // tagged yet — that way a newly-created album is visible right away
  // instead of silently disappearing until something is added to it.
  const tabs = [
    { value: "all", label: "All" },
    ...(albums?.map((album) => ({
      value: album.slug,
      label: album.title,
    })) || []),
  ];

  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Intersection observer for infinite scroll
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

  return (
    <Stack gap={0} flex={1}>
      <Image
        // src="/images/gallery-hero.webp"
        // Original public-folder image — kept as a fallback for when no
        // hero image has been uploaded in Sanity yet.
        // src="/images/latest-gallery.jpeg"
        src={heroImageUrl || "/images/latest-gallery.jpeg"}
        alt={heroAlt || "Gallery Hero"}
        loading="eager"
      />
      <Container
        size="full"
        py={{ base: 30, md: 60 }}
        w={"100%"}
        maw={MAX_WIDTH}
        hidden={!isPlaceholderData && !galleries?.length}
      >
        <Stack gap={0} mb={20}>
          <SectionTitle
            subtitle="OUR CREATIVE MEMORY"
            title="Welcome To Our Gallery"
            skeleton={isPlaceholderData}
          />
        </Stack>

        <SectionTabs
          value={activeTab}
          onChange={(value) => setActiveTab(value || "all")}
          defaultValue="all"
          tabs={tabs}
          skeleton={isPlaceholderData}
          mih={400}
        >
          <Tabs.Panel value={activeTab} pt="xl" className="w-full">
            {allArtworks.length === 0 && !isPlaceholderData ? (
              <Text c="dimmed" ta="center" py={60}>
                {isAllTab
                  ? "No artwork yet — check back soon."
                  : "No artwork in this category yet."}
              </Text>
            ) : (
              <SimpleGrid
                id="gallery-grid"
                cols={{ base: 1, sm: 2, lg: 3 }}
                spacing="lg"
              >
                {allArtworks.map((artwork, idx) =>
                  hasCompleteInfo(artwork) ? (
                    <GalleryCard
                      key={artwork.id}
                      gallery={artwork}
                      index={idx}
                      skeleton={isPlaceholderData}
                      photoSwipeSrc={artwork.fullImage || artwork.image}
                      liked={isLiked(artwork.id)}
                      onToggleLike={() => toggleLike(artwork.id)}
                      imageFit="contain"
                    />
                  ) : (
                    <SimpleGalleryCard
                      key={artwork.id}
                      gallery={artwork}
                      index={idx}
                      skeleton={isPlaceholderData}
                      photoSwipeSrc={artwork.fullImage || artwork.image}
                      liked={isLiked(artwork.id)}
                      onToggleLike={() => toggleLike(artwork.id)}
                      imageFit="contain"
                    />
                  ),
                )}
              </SimpleGrid>
            )}

            {/* Infinite scroll trigger */}
            {hasNextPage && (
              <Box ref={loadMoreRef} className="flex justify-center py-8">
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
