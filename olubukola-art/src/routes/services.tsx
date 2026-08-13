import { createFileRoute } from "@tanstack/react-router";
import {
  Box,
  Container,
  Image,
  Stack,
  Text,
  VisuallyHidden,
} from "@mantine/core";
import { useState } from "react";

import { SectionTitle } from "@/components/section-title";
import { ServiceCard } from "@/components/service-card";
import { MAX_WIDTH } from "@/utils/constants";
import { BookingServiceModal } from "@/components/modals/booking-service";
import { MakeEnquiryModal } from "@/components/modals/make-enquiry";
import { useServices, usePageHero } from "@/builders";
import type { AllServicesQueryResult } from "@/builders/sanity.types";

export const Route = createFileRoute("/services")({
  ssr: true,
  component: ServicesPage,
});

function ServicesPage() {
  const [bookingOpened, setBookingOpened] = useState(false);
  const [enquiryOpened, setEnquiryOpened] = useState(false);
  const [selected, setSelected] = useState<AllServicesQueryResult[0] | null>(
    null,
  );

  const { data, isPlaceholderData } = useServices();
  const services = data ?? [];
  // Hero image now comes from Sanity (Page Hero → "Services").
  const { imageUrl: heroImageUrl, alt: heroAlt } = usePageHero("services");

  return (
    <Stack gap={0} flex={1}>
      <Image
        // src="/svgs/blog-hero.svg"
        // Original public-folder image — kept as a fallback for when no
        // hero image has been uploaded in Sanity yet.
        // src="/images/latest-services.jpeg"
        src={heroImageUrl || "/images/latest-services.jpeg"}
        alt={heroAlt || "Services Hero"}
        loading="eager"
      />

      <Container size="full" py={{ base: 30, md: 60 }} w="100%" maw={MAX_WIDTH}>
        <VisuallyHidden>
          <Text component="h1">Our Services</Text>
        </VisuallyHidden>

        <SectionTitle subtitle="WHY WE EXIST" title="Our Services" />

        {services.length === 0 && !isPlaceholderData ? (
          <Text c="dimmed" ta="center" py={60}>
            No services listed yet — check back soon.
          </Text>
        ) : (
          <Box
            mt={30}
            className="w-full gap-3 grid"
            style={{
              gridTemplateColumns:
                "repeat(auto-fill,minmax(min(300px,100%),1fr))",
              gridAutoRows: "1fr",
            }}
          >
            {services.map((service, idx) => (
              <Box
                key={service._id}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 80, 480)}
                hidden={service.image.url === null}
              >
                <ServiceCard
                  {...service}
                  skeleton={isPlaceholderData}
                  onBookService={(svc: AllServicesQueryResult[0]) => {
                    setSelected(svc);
                    setBookingOpened(true);
                  }}
                  onMakeEnquiry={(svc: AllServicesQueryResult[0]) => {
                    setSelected(svc);
                    setEnquiryOpened(true);
                  }}
                />
              </Box>
            ))}
          </Box>
        )}
      </Container>

      <BookingServiceModal
        opened={bookingOpened}
        onClose={() => setBookingOpened(false)}
        services={services}
        defaultInterest={selected?.title}
      />

      <MakeEnquiryModal
        opened={enquiryOpened}
        onClose={() => setEnquiryOpened(false)}
        service={selected}
        defaultEventType={selected?.title}
      />
    </Stack>
  );
}
