import {
  Button,
  Card,
  Container,
  SimpleGrid,
  Stack,
  Tabs,
} from "@mantine/core";
import { SectionTitle } from "@/components/section-title";
import { SectionTabs } from "@/components/shared/section-tabs";
import { MAX_WIDTH } from "@/utils/constants";
import { PAGES } from "@/utils/enums";
import { useEffect, useState } from "react";
import { useAlbums, useFeaturedGalleries } from "@/builders/gallery/hooks";
import { BookingServiceModal } from "../modals/booking-service";
import { MakeEnquiryModal } from "../modals/make-enquiry";
import { FeaturedGalleriesQueryResult } from "@/builders/sanity.types";
import {
  GalleryCard,
  SimpleGalleryCard,
  isAvailable,
  hasCompleteInfo,
} from "@/components/gallery-card";

import type { ArtworkCardProps } from "@/types";
import clsx from "clsx";
import { optimizeImageUrl } from "@/utils/sanity";

// Cards render at up to 520px wide (see maw={520} below) — request a
// resized image instead of shipping the full-resolution original.
const CARD_IMAGE_WIDTH = 700;

const transformGalleryApi = (
  gallery: FeaturedGalleriesQueryResult[0],
): ArtworkCardProps => {
  return {
    id: gallery._id,
    title: gallery.title,
    description: gallery.excerpt || "",
    artist: "Olubukola's Art",
    image: optimizeImageUrl(gallery.main_image?.url, {
      width: CARD_IMAGE_WIDTH,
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

export function GallerySection() {
  const [enquiryOpened, setEnquiryOpened] = useState(false);
  const [bookingOpened, setBookingOpened] = useState(false);
  const [activeTab, setActiveTab] = useState("digital-artwork");
  const [title, setTitle] = useState("Gallery");

  const { data: galleries, isPlaceholderData } = useFeaturedGalleries();
  const { data: albums } = useAlbums();

  const featuredAlbums = albums?.filter(
    (album) =>
      album.featured &&
      galleries?.some((gallery) => gallery.album?.slug === album.slug),
  );

  const tabs = featuredAlbums?.map((album) => ({
    value: album.slug,
    label: album.title,
  })) || [{ value: "all", label: "All" }];

  const getFilteredGalleries = (albumSlug: string): ArtworkCardProps[] => {
    if (!featuredAlbums || !galleries) return [];

    const selectedAlbum = featuredAlbums.find(
      (album) => album.slug === albumSlug,
    );

    if (!selectedAlbum) return [];

    return galleries
      ?.filter((gallery) => gallery.album?.slug === selectedAlbum?.slug)
      .map(transformGalleryApi);
  };

  useEffect(() => {
    const defaultTab =
      tabs.length > 0
        ? tabs.find((tab) => tab.value === activeTab)?.value || tabs[0].value
        : activeTab;

    setActiveTab(defaultTab);

    if (activeTab === "digital-artwork") {
      setTitle("Gallery");
    } else {
      const selectedAlbum = featuredAlbums?.find(
        (album) => album.slug === activeTab,
      );
      setTitle(selectedAlbum?.title ?? "Gallery");
    }
  }, [tabs, activeTab, featuredAlbums]);

  return (
    <Container
      size="full"
      maw={MAX_WIDTH}
      pt={{
        base: 30,
        md: 100,
      }}
      pb={{
        base: 30,
      }}
    >
      <SectionTitle
        subtitle="CURATED SELECTIONS"
        title={`Our ${title}`}
        id={PAGES.GALLERY}
      />

      <SectionTabs
        value={activeTab}
        onChange={(value) => setActiveTab(value || "all")}
        mt={50}
        tabs={tabs}
        mih={400}
        skeleton={isPlaceholderData}
      >
        <Tabs.Panel value={activeTab} pt="xl">
          <SimpleGrid
            cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
            spacing={{
              base: 10,
              md: 15,
            }}
          >
            {getFilteredGalleries(activeTab).map((gallery, idx) =>
              hasCompleteInfo(gallery) ? (
                <GalleryCard
                  key={gallery.id}
                  gallery={gallery}
                  index={idx}
                  skeleton={isPlaceholderData}
                />
              ) : (
                <SimpleGalleryCard
                  key={gallery.id}
                  gallery={gallery}
                  index={idx}
                  skeleton={isPlaceholderData}
                />
              ),
            )}

            {/* Fills the 8th slot when lg=4 and artworks=7 - only show if there are galleries with descriptions */}
            {getFilteredGalleries(activeTab).some(isAvailable) && (
              <ActionCard
                onEnquiryClick={() => setEnquiryOpened(true)}
                onBookingClick={() => setBookingOpened(true)}
                skeleton={isPlaceholderData}
              />
            )}
          </SimpleGrid>
        </Tabs.Panel>
      </SectionTabs>

      <MakeEnquiryModal
        opened={enquiryOpened}
        onClose={() => setEnquiryOpened(false)}
        service={null}
      />

      <BookingServiceModal
        opened={bookingOpened}
        onClose={() => setBookingOpened(false)}
        services={getFilteredGalleries(activeTab)}
        modalType="gallery"
      />
    </Container>
  );
}

interface ActionCardProps {
  onEnquiryClick: () => void;
  onBookingClick: () => void;
  skeleton: boolean;
}

const ActionCard = ({
  onEnquiryClick,
  onBookingClick,
  skeleton,
}: ActionCardProps) => (
  <Card
    shadow="none"
    padding="lg"
    radius="sm"
    className="h-full"
    data-aos="fade-up"
    data-aos-delay={420}
  >
    <Stack className="h-full" gap="sm" justify="center">
      <Button
        fullWidth
        size="md"
        color="dark"
        radius="sm"
        h={48}
        onClick={onEnquiryClick}
        className={clsx({ skeleton })}
      >
        Make Enquiry
      </Button>
      <Button
        fullWidth
        size="md"
        variant="outline"
        color="gray"
        radius="sm"
        h={48}
        styles={{
          root: { color: "var(--mantine-color-dark-9)" },
        }}
        onClick={onBookingClick}
        className={clsx({ skeleton })}
      >
        Buy Art piece
      </Button>
    </Stack>
  </Card>
);
