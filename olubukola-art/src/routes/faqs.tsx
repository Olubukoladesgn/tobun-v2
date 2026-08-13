import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  Container,
  Image,
  Stack,
  Text,
  VisuallyHidden,
} from "@mantine/core";
import clsx from "clsx";

import { SectionTitle } from "@/components/section-title";
import { MAX_WIDTH } from "@/utils/constants";
import { useFaqs, usePageHero } from "@/builders";
import type { AllFaqsQueryResult } from "@/builders/sanity.types";
import type { FAQItemProps } from "@/types";

const transformFaqApi = (faq: AllFaqsQueryResult[0]): FAQItemProps => ({
  question: faq.question,
  answer: Array.isArray(faq.answer)
    ? faq.answer
        .filter(
          (block) =>
            block._type === "block" && "children" in block && block.children,
        )
        .map(
          (block) =>
            (block as any).children
              ?.map((child: any) => child.text || "")
              .join("") || "",
        )
        .join("\n")
    : "",
});

export const Route = createFileRoute("/faqs")({
  ssr: true,
  component: FaqsPage,
});

function FaqsPage() {
  const { data: faqs, isPlaceholderData } = useFaqs();
  const transformedFaqs: FAQItemProps[] = faqs?.map(transformFaqApi) || [];
  // Hero image now comes from Sanity (Page Hero → "FAQs").
  const { imageUrl: heroImageUrl, alt: heroAlt } = usePageHero("faqs");

  return (
    <Stack gap={0} flex={1}>
      <Image
        // src="/svgs/blog-hero.svg"
        // Original public-folder image — kept as a fallback for when no
        // hero image has been uploaded in Sanity yet.
        // src="/images/latest-faq.jpeg"
        src={heroImageUrl || "/images/latest-faq.jpeg"}
        alt={heroAlt || "FAQ Hero"}
        loading="eager"
      />

      <Container size="full" py={{ base: 30, md: 60 }} w="100%" maw={MAX_WIDTH}>
        <VisuallyHidden>
          <Text component="h1">Frequently Asked Questions</Text>
        </VisuallyHidden>

        <SectionTitle
          subtitle="OUR MOST FAQS"
          title="Frequently Asked Questions"
        />

        {transformedFaqs.length === 0 && !isPlaceholderData ? (
          <Text c="dimmed" ta="center" py={60}>
            No FAQs yet — check back soon.
          </Text>
        ) : (
          <Accordion mt={50} variant="separated" radius="sm">
            {transformedFaqs.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`faq-${index}`}
                className={clsx({ skeleton: isPlaceholderData })}
              >
                <Accordion.Control>
                  <Text className="font-playfair" fz={20} fw={600}>
                    {faq.question}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Text fz={15} c="gray.7">
                    {faq.answer}
                  </Text>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        )}
      </Container>
    </Stack>
  );
}
