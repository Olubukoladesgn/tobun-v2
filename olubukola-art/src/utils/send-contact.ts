import { createServerFn } from "@tanstack/react-start";
import { ContactEmailData, sendContactEmail as sendEmail } from "./email-service";

// Deliberately its own server function, not shared with the booking/enquiry
// flow in send-booking.tsx — the header's "Contact Us" form is a separate,
// simpler concern (see contact-us.tsx and email-service.ts's ContactEmailData).
export const sendContactEmail = createServerFn({ method: "POST" })
  .inputValidator((data: ContactEmailData) => data)
  .handler(async ({ data }) => {
    return await sendEmail(data);
  });
