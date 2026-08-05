import {
  ActionIcon,
  Badge,
  Box,
  Card,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconHeart, IconHeartFilled, IconPhotoOff } from "@tabler/icons-react";
import clsx from "clsx";
import type { ReactNode } from "react";
import { formatDimensions, formatPrice } from "@/utils/formatters";
import type { ArtworkCardProps } from "@/types";

export const isAvailable = (gallery: ArtworkCardProps) =>
  gallery.availability === "available";

// "sold" pieces still get the full info card (with a "Sold" badge over the
// image) since a client may want to show what a piece went for — only
// "not_for_sale" pieces drop the bottom container entirely. On top of that,
// a piece with no description or no price entered in Sanity yet has nothing
// worth showing in that container even if it's technically available/sold,
// so it falls back to the image-only card too rather than showing a mostly
// empty info block.
export const hasCompleteInfo = (gallery: ArtworkCardProps) =>
  gallery.availability !== "not_for_sale" &&
  Boolean(gallery.description?.trim()) &&
  gallery.price.amount > 0;

// Keeps GalleryCard's own info block a consistent height regardless of how
// much the title/description wrap, so full cards line up with each other.
// Image-only cards (SimpleGalleryCard) intentionally don't try to match
// this — no info means no box, full stop, rather than reserving blank space.
const INFO_BLOCK_MIH = 220;

// Some gallery documents in Sanity don't have a main_image uploaded yet,
// so `gallery.image` comes through as undefined. Rendering <Image src={undefined}>
// silently shows nothing but the box's own background color — an "empty
// white container" with no indication anything's wrong. Show an explicit
// placeholder instead so it reads as "no image yet" rather than a bug.
const NoImagePlaceholder = () => (
  <Box
    className="flex flex-col items-center justify-center gap-2"
    style={{
      height: "100%",
      width: "100%",
      color: "var(--mantine-color-gray-5)",
    }}
  >
    <IconPhotoOff size={32} stroke={1.5} />
    <Text fz={12} c="gray.5">
      No image yet
    </Text>
  </Box>
);

interface LikeButtonProps {
  liked: boolean;
  onToggle: () => void;
}

const LikeButton = ({ liked, onToggle }: LikeButtonProps) => (
  <ActionIcon
    variant="transparent"
    color={liked ? "red" : "white"}
    radius="xl"
    size="lg"
    style={{ position: "absolute", top: 10, right: 10 }}
    aria-label={liked ? "Unlike artwork" : "Like artwork"}
    onClick={(e) => {
      e.preventDefault();
      onToggle();
    }}
  >
    {liked ? <IconHeartFilled size={18} /> : <IconHeart size={18} />}
  </ActionIcon>
);

interface ImageFrameProps {
  photoSwipeSrc?: string | null;
  children: ReactNode;
}

// Wraps the card image in a PhotoSwipe-compatible <a> when a lightbox
// source is provided (used on the dedicated /gallery page); otherwise
// renders the image plain (used in the homepage teaser section).
const ImageFrame = ({ photoSwipeSrc, children }: ImageFrameProps) =>
  photoSwipeSrc ? (
    <a
      href={photoSwipeSrc}
      data-pswp-src={photoSwipeSrc}
      data-pswp-width="600"
      data-pswp-height="800"
      target="_blank"
      rel="noopener"
      style={{ cursor: "zoom-in", display: "block", height: "100%" }}
    >
      {children}
    </a>
  ) : (
    <>{children}</>
  );

export type GalleryImageFit = "cover" | "contain";

interface GalleryImageProps {
  src: string;
  alt: string;
  skeleton?: boolean;
  imageFit: GalleryImageFit;
}

// "cover" (homepage teaser, 4-up): plain cropped fill, simplest look at
// smaller sizes. "contain" (the dedicated /gallery page, 3-up): a blurred,
// scaled-up copy fills the box behind the real image so a piece whose
// aspect ratio doesn't match the card is never cropped, at the cost of
// needing a bit more visual complexity per card — the client wants that
// tradeoff on the full gallery page but not on the homepage teaser.
const GalleryImage = ({ src, alt, skeleton, imageFit }: GalleryImageProps) =>
  imageFit === "contain" ? (
    <>
      <img
        aria-hidden
        alt=""
        src={src}
        className={clsx(
          "absolute inset-0 h-full w-full scale-110 object-cover opacity-60",
          { skeleton },
        )}
        style={{ filter: "blur(30px)", WebkitFilter: "blur(30px)" }}
        loading="lazy"
      />
      <img
        src={src}
        alt={alt}
        className={clsx("relative h-full w-full object-contain", {
          skeleton,
        })}
        loading="lazy"
      />
    </>
  ) : (
    <Image
      src={src}
      h="100%"
      w="100%"
      maw={520}
      mx="auto"
      alt={alt}
      fit="cover"
      radius="sm"
      loading="lazy"
      className={clsx({ skeleton })}
    />
  );

export interface GalleryCardProps {
  gallery: ArtworkCardProps;
  index: number;
  skeleton: boolean;
  /** Wraps the image in a PhotoSwipe lightbox link when provided. */
  photoSwipeSrc?: string | null;
  /** Current liked state; omit (along with onToggleLike) to hide the heart button. */
  liked?: boolean;
  onToggleLike?: () => void;
  /** "cover" (default, homepage) or "contain" with a blurred backdrop (the /gallery page). */
  imageFit?: GalleryImageFit;
}

export const GalleryCard = ({
  gallery,
  index,
  skeleton,
  photoSwipeSrc,
  liked,
  onToggleLike,
  imageFit = "cover",
}: GalleryCardProps) => (
  <Card
    shadow="none"
    padding="lg"
    radius="sm"
    withBorder
    data-aos="fade-up"
    data-aos-delay={Math.min(index * 70, 420)}
    // Opts out of the grid row's default stretch-to-tallest-sibling behavior
    // so every card sits at its own natural height instead of being pulled
    // taller (or leaving blank space) to match a neighbor.
    style={{ alignSelf: "start" }}
  >
    <Card.Section inheritPadding pt="lg" style={{ height: 400 }}>
      <Box
        style={{
          height: "100%",
          backgroundColor: "#f0f0f0",
          position: "relative",
          overflow: "hidden",
          borderRadius: "var(--mantine-radius-sm)",
        }}
      >
        {gallery.image ? (
          <ImageFrame photoSwipeSrc={photoSwipeSrc}>
            <GalleryImage
              src={gallery.image}
              alt={gallery.title}
              skeleton={skeleton}
              imageFit={imageFit}
            />
          </ImageFrame>
        ) : (
          <NoImagePlaceholder />
        )}
        <Text
          className={clsx("font-playball", { skeleton })}
          fz={18}
          c="rgba(255, 255, 255, 0.67)"
          style={{
            position: "absolute",
            bottom: 10,
            left: 10,
            letterSpacing: "1.20px",
          }}
        >
          {gallery.artist}
        </Text>
        {gallery.availability === "sold" && (
          <Group style={{ position: "absolute", top: 10, left: 10 }}>
            <Badge color="gray.7" variant="filled" radius="sm">
              Sold
            </Badge>
          </Group>
        )}
        {onToggleLike && (
          <LikeButton liked={Boolean(liked)} onToggle={onToggleLike} />
        )}
      </Box>
    </Card.Section>

    <Stack gap="xs" mt="md" mih={INFO_BLOCK_MIH}>
      <Title
        order={4}
        className={clsx("font-playfair", { skeleton })}
        fz={24}
        fw={600}
        lineClamp={2}
        mih={64}
      >
        {gallery.title}
      </Title>
      <Text fz={15} c="gray.6" lineClamp={2} mih={44} className={clsx({ skeleton })}>
        {gallery.description}
      </Text>
      <Text fz={14} c="gray.7" className={clsx({ skeleton })}>
        Size: {formatDimensions(gallery.size.height, gallery.size.width)}
      </Text>
      <Text fz={14} c="gray.7" className={clsx({ skeleton })}>
        Date: {gallery.date}
      </Text>
      <Text fz={16} c="red.7" fw={700} className={clsx({ skeleton })}>
        Prize: {formatPrice(gallery.price.currency, gallery.price.amount)}
      </Text>
    </Stack>
  </Card>
);

export const SimpleGalleryCard = ({
  gallery,
  index,
  skeleton,
  photoSwipeSrc,
  liked,
  onToggleLike,
  imageFit = "cover",
}: GalleryCardProps) => (
  <Card
    shadow="none"
    padding="lg"
    radius="sm"
    withBorder
    data-aos="fade-up"
    data-aos-delay={Math.min(index * 70, 420)}
    // Same alignSelf opt-out as GalleryCard — keeps image-only cards at a
    // fixed height instead of stretching to match a taller sibling in the
    // row (which was making the /gallery page cards look too long).
    style={{ alignSelf: "start" }}
  >
    <Card.Section inheritPadding py="lg" style={{ height: 450 }}>
      <Box
        style={{
          height: "100%",
          backgroundColor: "#f0f0f0",
          position: "relative",
          overflow: "hidden",
          borderRadius: "var(--mantine-radius-sm)",
        }}
        className={clsx({ skeleton })}
      >
        {gallery.image ? (
          <ImageFrame photoSwipeSrc={photoSwipeSrc}>
            <GalleryImage
              src={gallery.image}
              alt={gallery.title}
              imageFit={imageFit}
            />
          </ImageFrame>
        ) : (
          <NoImagePlaceholder />
        )}
        {gallery.availability === "sold" && (
          <Group style={{ position: "absolute", top: 10, left: 10 }}>
            <Badge color="gray.7" variant="filled" radius="sm">
              Sold
            </Badge>
          </Group>
        )}
        {onToggleLike && (
          <LikeButton liked={Boolean(liked)} onToggle={onToggleLike} />
        )}
      </Box>
    </Card.Section>
  </Card>
);
