import {
  ActionIcon,
  Box,
  Card,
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

export interface GalleryCardProps {
  gallery: ArtworkCardProps;
  index: number;
  skeleton: boolean;
  /** Wraps the image in a PhotoSwipe lightbox link when provided. */
  photoSwipeSrc?: string | null;
  /** Current liked state; omit (along with onToggleLike) to hide the heart button. */
  liked?: boolean;
  onToggleLike?: () => void;
}

export const GalleryCard = ({
  gallery,
  index,
  skeleton,
  photoSwipeSrc,
  liked,
  onToggleLike,
}: GalleryCardProps) => (
  <Card
    shadow="none"
    padding="lg"
    radius="sm"
    withBorder
    data-aos="fade-up"
    data-aos-delay={Math.min(index * 70, 420)}
  >
    <Card.Section inheritPadding pt="lg">
      <Box
        style={{
          height: 400,
          backgroundColor: "#f0f0f0",
          position: "relative",
          overflow: "hidden",
          borderRadius: "var(--mantine-radius-sm)",
        }}
      >
        {gallery.image ? (
          <ImageFrame photoSwipeSrc={photoSwipeSrc}>
            {/* Blurred, scaled-up copy fills the box behind the real image so
                a portrait/landscape piece that doesn't match the card's
                aspect ratio never has to be cropped (fit="cover") or leave
                bare gray letterboxing (fit="contain" alone) — same pattern
                used for the blog post hero image. */}
            <img
              aria-hidden
              alt=""
              src={gallery.image}
              className={clsx(
                "absolute inset-0 h-full w-full scale-110 object-cover opacity-60",
                { skeleton },
              )}
              style={{ filter: "blur(30px)", WebkitFilter: "blur(30px)" }}
              loading="lazy"
            />
            <img
              src={gallery.image}
              alt={gallery.title}
              className={clsx("relative h-full w-full object-contain", {
                skeleton,
              })}
              loading="lazy"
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
        {onToggleLike && (
          <LikeButton liked={Boolean(liked)} onToggle={onToggleLike} />
        )}
      </Box>
    </Card.Section>

    <Stack gap="xs" mt="md">
      <Title
        order={4}
        className={clsx("font-playfair", { skeleton })}
        fz={24}
        fw={600}
      >
        {gallery.title}
      </Title>
      <Text fz={15} c="gray.6" className={clsx({ skeleton })}>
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
}: GalleryCardProps) => (
  <Card
    shadow="none"
    padding="lg"
    radius="sm"
    withBorder
    data-aos="fade-up"
    data-aos-delay={Math.min(index * 70, 420)}
  >
    <Card.Section inheritPadding py="lg" h={450}>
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
            <img
              aria-hidden
              alt=""
              src={gallery.image}
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60"
              style={{ filter: "blur(30px)", WebkitFilter: "blur(30px)" }}
              loading="lazy"
            />
            <img
              src={gallery.image}
              alt={gallery.title}
              className="relative h-full w-full object-contain"
              loading="lazy"
            />
          </ImageFrame>
        ) : (
          <NoImagePlaceholder />
        )}
        {onToggleLike && (
          <LikeButton liked={Boolean(liked)} onToggle={onToggleLike} />
        )}
      </Box>
    </Card.Section>
  </Card>
);
