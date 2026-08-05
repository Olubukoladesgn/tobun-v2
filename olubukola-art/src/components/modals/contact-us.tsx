import {
  Box,
  Button,
  Modal,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";
import { notifications } from "@mantine/notifications";
import { IconCheck, IconX } from "@tabler/icons-react";
import { sendContactEmail } from "@/utils/send-contact";

export type ContactFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};

export type ContactModalProps = {
  opened: boolean;
  onClose: () => void;
};

// This is the header's "Contact Us" form specifically — deliberately its
// own component, not the shared MakeEnquiryModal used by the booking/gallery
// flows, since this one only needs a name, email, and a message.
export function ContactModal({ opened, onClose }: ContactModalProps) {
  const form = useForm<ContactFormValues>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    },
    validate: {
      firstName: (value) => (value.trim() ? null : "First name is required"),
      lastName: (value) => (value.trim() ? null : "Last name is required"),
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "A valid email is required",
      message: (value) => (value.trim() ? null : "Message is required"),
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = form.onSubmit(async (vals) => {
    setIsSubmitting(true);

    try {
      const result = await sendContactEmail({ data: vals });

      if (result.success) {
        notifications.show({
          title: "Message Sent!",
          message: "Thanks for reaching out — we'll get back to you soon.",
          color: "green",
          icon: <IconCheck size={18} />,
          autoClose: 5000,
        });

        onClose();
        form.reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      notifications.show({
        title: "Message Failed to Send",
        message: "Please try again or email us directly.",
        color: "red",
        icon: <IconX size={18} />,
        autoClose: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      withCloseButton={false}
      size={600}
      padding={0}
      radius={0}
      overlayProps={{
        opacity: 0.65,
        blur: 0,
        color: "#000",
      }}
      styles={{
        content: {
          borderRadius: 12,
          overflow: "hidden",
          width: "100%",
          maxWidth: "min(92vw, 600px)",
          border: "3px solid #000",
          boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
        },
        body: {
          padding: 0,
          maxHeight: "calc(100vh - 120px)",
          overflowY: "auto",
        },
      }}
    >
      <Box bg="transparent" p={{ base: 0, sm: 12 }}>
        <Paper bg="white" radius={10} p={{ base: 18, sm: 24 }}>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack gap={24}>
              {/* <Text className="font-playball" fz={18} lh={1.1} c="black.8">
                Olubukola&apos;s
                <br />
                Art Gallery
              </Text> */}
              <Stack align="center" gap={4}>
                <Title
                  order={3}
                  className="font-playfair text-center"
                  fz={18}
                  fw={700}
                >
                  Get in touch
                </Title>
                <Text className="font-playfair" fz={18} fw={700} c="gray.6">
                  Please fill the form
                </Text>
              </Stack>

              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                <TextInput
                  label="First Name"
                  placeholder="Harry"
                  withAsterisk
                  {...form.getInputProps("firstName")}
                />
                <TextInput
                  label="Last Name"
                  placeholder="Potter"
                  withAsterisk
                  {...form.getInputProps("lastName")}
                />
              </SimpleGrid>

              <TextInput
                label="Email Address"
                placeholder="harrypotter@gmail.com"
                withAsterisk
                {...form.getInputProps("email")}
              />

              <Textarea
                label="Message (Request)"
                placeholder="Please type here"
                autosize
                minRows={6}
                withAsterisk
                {...form.getInputProps("message")}
              />

              <Button
                fullWidth
                h={54}
                disabled={isSubmitting}
                loading={isSubmitting}
                radius={6}
                type="submit"
                className="font-playfair!"
                styles={{
                  root: {
                    backgroundColor: "#000",
                    border: "2px solid #000",
                    boxShadow: "0 10px 22px rgba(0,0,0,0.22)",
                  },
                }}
              >
                Send Message
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </Modal>
  );
}
