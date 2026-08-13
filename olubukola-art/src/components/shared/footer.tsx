import { Container, Group, Stack, Text, Divider } from "@mantine/core";
import {
  IconBrandTiktok,
  IconBrandYoutube,
  IconBrandWhatsapp,
} from "@tabler/icons-react";
import { MAX_WIDTH } from "@/utils/constants";
import { Link } from "@tanstack/react-router";
// SOCIAL_MEDIA is kept only as a fallback below (and for reference) — the
// footer's actual email/phone/WhatsApp/locations/YouTube/TikTok now come
// from Sanity (Site → Contact Info) via useContactInfo(), so they can be
// updated any time without a deploy.
import { PAGES, SOCIAL_MEDIA } from "@/utils/enums";
import { useHashNavClick } from "@/hooks/use-hash-nav-click";
import { useContactInfo } from "@/builders/site/hooks";

export function Footer() {
  const handleHashClick = useHashNavClick();
  const { data: contact } = useContactInfo();

  const email = contact?.email || SOCIAL_MEDIA.EMAIL;
  const phone = contact?.phone || SOCIAL_MEDIA.PHONE;
  const whatsapp = contact?.whatsapp || SOCIAL_MEDIA.WHATSAPP;
  const locations =
    contact?.locations?.length
      ? contact.locations
      : ["Lagos", "Abuja", "Porthacourt"];
  const youtube = contact?.youtube || SOCIAL_MEDIA.YOUTUBE;
  const tiktok = contact?.tiktok || SOCIAL_MEDIA.TIKTOK;
  // wa.me needs digits only (no "+", spaces, or dashes).
  const whatsappHref = `https://wa.me/${String(whatsapp).replace(/\D/g, "")}`;

  return (
    <footer className="sm:sticky bottom-0 mt-auto">
      <div className="bg-white text-black border-t border-gray-200">
        <Container size="full" maw={MAX_WIDTH} py={50}>
          <div className="flex items-start justify-between gap-10">
            {/* 4-column grid that actually spans the available width */}
            <div className="grid flex-1 grid-cols-1 gap-x-20 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              <Stack gap="sm">
                <Text
                  component={Link}
                  to={PAGES.HOME}
                  hash={PAGES.CONTACT}
                  onClick={handleHashClick(PAGES.HOME, PAGES.CONTACT)}
                  fz={18}
                  fw={400}
                  className="font-poppins"
                  c="black"
                >
                  Help & Support
                </Text>
                <Stack gap={7}>
                  <Text
                    component={Link}
                    to={PAGES.HOME}
                    hash={PAGES.CONTACT}
                    onClick={handleHashClick(PAGES.HOME, PAGES.CONTACT)}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    Customer Care Support
                  </Text>
                  <Text
                    component={Link}
                    to={PAGES.FAQS_PAGE}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    How to Customize Art
                  </Text>
                  <Text
                    component={Link}
                    to={PAGES.HOME}
                    hash={PAGES.CONTACT}
                    onClick={handleHashClick(PAGES.HOME, PAGES.CONTACT)}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    How do I partner with you
                  </Text>
                </Stack>
              </Stack>

              <Stack gap="sm">
                <Text fz={18} fw={400} className="font-poppins" c="black">
                  Features
                </Text>
                <Stack gap={7}>
                  <Text
                    component={Link}
                    to={PAGES.HOME}
                    hash={PAGES.GALLERY}
                    onClick={handleHashClick(PAGES.HOME, PAGES.GALLERY)}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    Art
                  </Text>
                  <Text
                    component={Link}
                    to="/blog"
                    // hash={PAGES.BLOG}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    Blog
                  </Text>
                  <Text
                    component={Link}
                    to={PAGES.EVENTS}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    Events
                  </Text>
                  <Text
                    component={Link}
                    to={PAGES.SERVICES_PAGE}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    Services
                  </Text>
                  <Text
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                    component={Link}
                    to={PAGES.HOME}
                    hash={PAGES.ADS}
                    onClick={handleHashClick(PAGES.HOME, PAGES.ADS)}
                  >
                    Advertisement
                  </Text>
                </Stack>
              </Stack>

              <Stack gap="sm">
                <Text fz={18} fw={400} className="font-poppins" c="black">
                  Company
                </Text>
                <Stack gap={7}>
                  <Text
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                    component={Link}
                    to={PAGES.ABOUT}
                  >
                    About Us
                  </Text>
                  <Text
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                    component={Link}
                    to={PAGES.ABOUT}
                    hash={PAGES.CORE_VALUES}
                    onClick={handleHashClick(PAGES.ABOUT, PAGES.CORE_VALUES)}
                  >
                    Our Values
                  </Text>
                  <Text
                    component={Link}
                    to={PAGES.SERVICES_PAGE}
                    fz={14}
                    c="dimmed"
                    className="font-poppins"
                  >
                    What we do
                  </Text>
                </Stack>
              </Stack>

              <Stack gap="sm">
                <Text
                  component={Link}
                  to={PAGES.HOME}
                  hash={PAGES.CONTACT}
                  onClick={handleHashClick(PAGES.HOME, PAGES.CONTACT)}
                  fz={18}
                  fw={400}
                  className="font-poppins"
                  c="black"
                >
                  Contact us
                </Text>
                <Stack gap={7}>
                  {/* Original hardcoded values, kept for reference:
                  <Text
                    component="a"
                    href={`mailto:${SOCIAL_MEDIA.EMAIL}`}
                    target="_blank"
                    fz={14}
                    c="dimmed"
                    className="font-poppins hover:text-purple-600 transition-colors"
                  >
                    {SOCIAL_MEDIA.EMAIL}
                  </Text>
                  <Text
                    component="a"
                    href={`tel:${SOCIAL_MEDIA.PHONE}`}
                    target="_blank"
                    fz={14}
                    c="dimmed"
                    className="font-poppins hover:text-purple-600 transition-colors"
                  >
                    {SOCIAL_MEDIA.PHONE}
                  </Text>
                  <Text fz={14} c="dimmed" className="font-poppins">
                    Lagos, Abuja, Porthacourt
                  </Text>
                  */}
                  <Text
                    component="a"
                    href={`mailto:${email}`}
                    target="_blank"
                    fz={14}
                    c="dimmed"
                    className="font-poppins hover:text-purple-600 transition-colors"
                  >
                    {email}
                  </Text>
                  <Text
                    component="a"
                    href={`tel:${phone}`}
                    target="_blank"
                    fz={14}
                    c="dimmed"
                    className="font-poppins hover:text-purple-600 transition-colors"
                  >
                    {phone}
                  </Text>
                  <Text
                    component="a"
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    fz={14}
                    c="dimmed"
                    className="font-poppins hover:text-purple-600 transition-colors"
                  >
                    WhatsApp: {phone === whatsapp ? phone : whatsapp}
                  </Text>
                  <Text fz={14} c="dimmed" className="font-poppins">
                    {locations.join(", ")}
                  </Text>
                </Stack>
              </Stack>
            </div>

            {/* Social icons top-right (matches screenshot vibe) */}
            <Stack gap={10} align="flex-end">
              {/* Original hardcoded links, kept for reference:
              <Group gap="md">
                <a href={SOCIAL_MEDIA.YOUTUBE} target="_blank">
                  <IconBrandYoutube size={20} />
                </a>
                <a href={SOCIAL_MEDIA.TIKTOK} target="_blank">
                  <IconBrandTiktok size={20} />
                </a>
              </Group>
              */}
              <Group gap="md">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat on WhatsApp"
                >
                  <IconBrandWhatsapp size={20} />
                </a>
                <a href={youtube} target="_blank" rel="noreferrer">
                  <IconBrandYoutube size={20} />
                </a>
                <a href={tiktok} target="_blank" rel="noreferrer">
                  <IconBrandTiktok size={20} />
                </a>
              </Group>
              <Divider w={64} color="gray.3" />
            </Stack>
          </div>
        </Container>
      </div>

      {/* Bottom strip (black) */}
      <div className="bg-black text-white">
        <Container size="full" maw={MAX_WIDTH} py={18}>
          <div className="relative flex flex-col items-center gap-4 sm:block">
            <Text
              className="font-playball sm:text-left text-center"
              fz={18}
              fw={400}
              style={{ letterSpacing: "1.44px" }}
            >
              Olubukola's
              <br />
              Art Gallery
            </Text>

            <Text
              fz={14}
              c="rgba(255, 255, 255, 0.7)"
              className="font-poppins sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:text-center"
            >
              Olubukola art © {new Date().getFullYear()}. All Rights Reserved.
            </Text>
          </div>
        </Container>
      </div>
    </footer>
  );
}
