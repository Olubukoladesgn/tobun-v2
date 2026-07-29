import { MAX_WIDTH } from "@/utils/constants";
import {
  Group,
  Button,
  Container,
  Text,
  Popover,
  Burger,
  Stack,
  UnstyledButton,
} from "@mantine/core";
import { IconPhoneCall } from "@tabler/icons-react";
import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { PAGES } from "@/utils/enums";
import { ContactModal } from "@/components/modals/contact-us";
import { useHashNavClick } from "@/hooks/use-hash-nav-click";

export function Header() {
  const navItems: { label: string; to: string; hash?: string }[] = [
    { label: "Home", to: PAGES.HOME },
    { label: "About Us", to: PAGES.ABOUT },
    { label: "Services", to: PAGES.HOME, hash: PAGES.SERVICES },
    { label: "Gallery", to: PAGES.GALLERY },
    // { label: "Blog", to: PAGES.HOME, hash: PAGES.BLOG },
    { label: "Blog", to: "/blog" },
    { label: "Events", to: PAGES.EVENTS },
    { label: "FAQs", to: PAGES.HOME, hash: PAGES.FAQS },
  ];
  const [opened, setOpened] = useState(false);
  const [contactOpened, setContactOpened] = useState(false);
  const location = useLocation();
  const handleHashClick = useHashNavClick();

  // Anchor-only items (Services, FAQs) share the "/" path with Home, so
  // only items that represent a real distinct route get an active state.
  const isActive = (item: (typeof navItems)[number]) => {
    if (item.hash) return false;
    if (item.to === PAGES.HOME) return location.pathname === PAGES.HOME;
    return (
      location.pathname === item.to ||
      location.pathname.startsWith(`${item.to}/`)
    );
  };

  const toggle = (value?: boolean) => {
    setOpened((prev) => (typeof value === "boolean" ? value : !prev));
  };

  return (
    <header className="bg-black border-b border-gray-700">
      <Container size="full" py="md" maw={MAX_WIDTH}>
        <Group justify="space-between">
          <Text
            component={Link}
            to={PAGES.HOME}
            className="font-playball"
            fz={24}
            fw={400}
            c="white"
            style={{ letterSpacing: "1.44px", textDecoration: "none" }}
          >
            OlubukolaArt
          </Text>

          {/* Desktop nav */}
          <Group gap="xl" visibleFrom="lg">
            <Group gap="lg" visibleFrom="lg">
              {navItems.map((item) => {
                const active = isActive(item);
                return (
                  <Text
                    key={item.label}
                    component={Link}
                    to={item.to}
                    {...(item.hash ? { hash: item.hash } : {})}
                    onClick={handleHashClick(item.to, item.hash)}
                    className="font-segoe cursor-pointer hover:text-purple-300 transition-colors"
                    fz={16}
                    fw={active ? 700 : 400}
                    c={active ? "purple.3" : "white"}
                    style={{
                      letterSpacing: "1.20px",
                      borderBottom: active
                        ? "2px solid var(--mantine-color-purple-3)"
                        : "2px solid transparent",
                      paddingBottom: 4,
                    }}
                  >
                    {item.label}
                  </Text>
                );
              })}
            </Group>

            <Button
              color="purple"
              radius="xs"
              rightSection={<IconPhoneCall size={18} />}
              onClick={() => setContactOpened(true)}
            >
              Contact Us
            </Button>
          </Group>

          {/* Mobile nav */}
          <Group hiddenFrom="lg">
            <Popover
              radius="md"
              trapFocus={false}
              transitionProps={{
                transition: "pop-top-left",
              }}
              opened={opened}
              onChange={toggle}
              classNames={{
                dropdown: "bg-white/70! mt-4 left-1/2 border-none!",
              }}
              styles={{
                dropdown: {
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                },
              }}
              position="bottom-end"
              withArrow={false}
            >
              <Popover.Target>
                <Burger
                  hiddenFrom="lg"
                  opened={opened}
                  onClick={() => toggle(!opened)}
                  aria-label="Toggle navigation"
                  transitionDuration={500}
                  className="relative"
                  size="md"
                  color="white"
                />
              </Popover.Target>

              <Popover.Dropdown
                className="rounded-xl shadow-2xl"
                style={{
                  width: "min(75vw,300px)",
                }}
              >
                <Stack py={10}>
                  {navItems.map((item) => {
                    const active = isActive(item);
                    return (
                      <UnstyledButton
                        key={item.label}
                        component={Link}
                        to={item.to}
                        {...(item.hash ? { hash: item.hash } : {})}
                        onClick={(e) => {
                          handleHashClick(item.to, item.hash)(e);
                          toggle(false);
                        }}
                        className="px-4 py-3 text-left hover:bg-black/5 transition-colors w-full"
                        style={{
                          backgroundColor: active
                            ? "rgba(105, 39, 146, 0.08)"
                            : "transparent",
                          borderLeft: active
                            ? "3px solid var(--mantine-color-purple-5)"
                            : "3px solid transparent",
                        }}
                      >
                        <Text
                          className="font-segoe"
                          fz={16}
                          c="black"
                          fw={active ? 700 : 400}
                        >
                          {item.label}
                        </Text>
                      </UnstyledButton>
                    );
                  })}

                  <Button
                    onClick={() => {
                      toggle(false);
                      setContactOpened(true);
                    }}
                    className="transition-colors"
                  >
                    <Group justify="space-between" wrap="nowrap" w="100%">
                      <Text className="font-segoe" fz={16} c="white" fw={600}>
                        Contact Us
                      </Text>
                      <IconPhoneCall size={18} />
                    </Group>
                  </Button>
                </Stack>
              </Popover.Dropdown>
            </Popover>
          </Group>
        </Group>
      </Container>

      <ContactModal
        opened={contactOpened}
        onClose={() => setContactOpened(false)}
      />
    </header>
  );
}
