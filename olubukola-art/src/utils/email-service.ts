import { SOCIAL_MEDIA } from "./enums";

export type BookingEmailData = Partial<{
  firstName: string;
  lastName: string;
  email: string;
  date: string | null;
  eventType?: string;
  location?: string;
  message: string;
  interest?: string;
  comments: string;
  agree: boolean;
}>;

export interface SubscriptionEmailData {
  email: string;
}

// Kept deliberately separate from BookingEmailData — the header's general
// "Contact Us" form is a simple message, not an art booking/enquiry, so it
// gets its own minimal shape rather than reusing (and being coupled to)
// the booking modal's fields.
export interface ContactEmailData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

interface SendEmailWithMailjetProps {
  from: { email: string; name: string };
  to: { email: string; name: string };
  subject: string;
  htmlContent: string;
}

// ==========================================
// HTML TEMPLATE FUNCTIONS
// ==========================================

export function generateBookingEmailHTML(data: BookingEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New ${data.eventType ? "Event Enquiry Request" : "Booking Request"}</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px;">
          New ${data.eventType ? "Event Enquiry Request" : "Booking Request"} from Olubukola Art
        </h2>

        <h3 style="color: #34495e; margin-top: 30px;">Customer Details:</h3>

        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
          <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${data.email}" style="color: #3498db;">${data.email}</a></p>
          <p style="margin: 10px 0;"><strong>Preferred Date:</strong> ${data.date ? new Date(data.date).toLocaleDateString() : "Not specified"}</p>
          <p style="margin: 10px 0;"><strong>${data.eventType ? "Event Type" : "Interest"}:</strong> ${data.eventType || data.interest}</p>
          <p style="margin: 10px 0;"><strong>Comments:</strong> ${data.comments || "No comments provided"}</p>
          ${data.location ? `<p style="margin: 10px 0;"><strong>Location:</strong> ${data.location}</p>` : ""}
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 14px;">
          <p>This ${data.eventType ? "event enquiry request" : "booking request"} was submitted through the Olubukola Art website.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function generateContactEmailHTML(data: ContactEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Contact Message</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px;">
          New Contact Message from Olubukola Art
        </h2>

        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
          <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${data.email}" style="color: #3498db;">${data.email}</a></p>
          <p style="margin: 10px 0;"><strong>Message:</strong></p>
          <p style="margin: 10px 0; white-space: pre-wrap;">${data.message}</p>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 14px;">
          <p>This message was submitted through the "Contact Us" form on the Olubukola Art website.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function generateSubscriptionEmailHTML(
  data: SubscriptionEmailData,
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Welcome to Olubukola Art Newsletter</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #2c3e50; margin-bottom: 10px;">Welcome to Olubukola Art!</h1>
          <p style="color: #666; font-size: 16px;">Thank you for subscribing with ${data.email}</p>
        </div>

        <div style="background-color: #f8f9fa; padding: 30px; border-radius: 8px; margin: 20px 0; text-align: center;">
          <h2 style="color: #34495e; margin-bottom: 20px;">🎨 Your Creative Journey Begins Here</h2>
          <p style="margin: 15px 0; font-size: 16px;">
            Get ready to receive exclusive updates on:
          </p>
          <ul style="text-align: left; display: inline-block; margin: 20px 0;">
            <li style="margin: 10px 0;">Latest art exhibitions and collections</li>
            <li style="margin: 10px 0;">Behind-the-scenes studio updates</li>
            <li style="margin: 10px 0;">Exclusive art tutorials and techniques</li>
            <li style="margin: 10px 0;">Limited edition prints and digital downloads</li>
            <li style="margin: 10px 0;">Special offers and early access to new releases</li>
          </ul>
        </div>

        <div style="text-align: center; margin: 30px 0;">
          <p style="font-size: 18px; color: #2c3e50; margin-bottom: 20px;">
            <strong>Stay Connected:</strong>
          </p>
          <div style="margin: 20px 0;">
            <a href="${SOCIAL_MEDIA.YOUTUBE}" style="display: inline-block; margin: 0 10px; text-decoration: none;">
              <span style="background: #FF0000; color: white; padding: 10px 20px; border-radius: 5px;">YouTube</span>
            </a>
            <a href="${SOCIAL_MEDIA.TIKTOK}" style="display: inline-block; margin: 0 10px; text-decoration: none;">
              <span style="background: #000000; color: white; padding: 10px 20px; border-radius: 5px;">TikTok</span>
            </a>
          </div>
        </div>

        <div style="border-top: 2px solid #3498db; padding-top: 20px; margin-top: 30px; text-align: center;">
          <p style="color: #666; font-size: 14px;">
            You're receiving this because you subscribed to updates from Olubukola Art.<br>
            If you no longer wish to receive these emails, you can unsubscribe at any time.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function generateAdminSubscriptionNotificationHTML(
  data: SubscriptionEmailData,
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Newsletter Subscriber</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px;">
          🔔 New Newsletter Subscriber
        </h2>

        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>New Subscriber Email:</strong> <a href="mailto:${data.email}" style="color: #3498db;">${data.email}</a></p>
          <p style="margin: 10px 0;"><strong>Subscription Date:</strong> ${new Date().toLocaleString()}</p>
        </div>

        <div style="margin: 30px 0;">
          <p><strong>What happens next?</strong></p>
          <ul style="margin: 15px 0;">
            <li>The subscriber has been added to your mailing list</li>
            <li>A welcome email has been sent to the subscriber</li>
            <li>Their email has been registered to our newsletter (<a href="${SOCIAL_MEDIA.NEWSLETTER}" style="color: #3498db;">${SOCIAL_MEDIA.NEWSLETTER}</a>)</li>
          </ul>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 14px;">
          <p>This is an automated notification from your Olubukola Art website.</p>
          <p>You can manage your subscribers through your email service provider or ${SOCIAL_MEDIA.NEWSLETTER} dashboard.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

// ==========================================
// EMAIL SENDING UTILITIES
// ==========================================

async function sendEmailWithMailjet({
  to,
  subject,
  htmlContent,
  from,
}: SendEmailWithMailjetProps) {
  const mailjetPkg = await import("node-mailjet");
  const Client = mailjetPkg.default.Client;
  // Set in Vercel → Project → Settings → Environment Variables (never commit them)
  const apiKey = process.env.MAILJET_API_KEY;
  const apiSecret = process.env.MAILJET_API_SECRET;
  if (!apiKey || !apiSecret) {
    throw new Error("MAILJET_API_KEY / MAILJET_API_SECRET are not set");
  }
  const mailjet = Client.apiConnect(apiKey, apiSecret);

  const request = mailjet.post("send", { version: "v3.1" }).request({
    Messages: [
      {
        From: {
          Email: from.email,
          Name: from.name,
        },
        To: [
          {
            Email: to.email,
            Name: to.name,
          },
        ],
        Subject: subject,
        HTMLPart: htmlContent,
      },
    ],
  } as any);

  const result = await request;

  return {
    success: true,
    messageId: (result as any).body.Messages[0].To[0].MessageID,
  };
}

// Kit.co subscription integration
export async function subscribeToKit(email: string) {
  try {
    // Kit.co API integration - you'll need to replace with actual Kit.co API endpoint and credentials
    // This is a placeholder - Kit.co's API documentation should provide the exact endpoint
    const kitResponse = await fetch("https://api.kit.co/v1/subscribers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.KIT_API_KEY || ""}`,
      },
      body: JSON.stringify({
        email,
        // Add other required fields based on Kit.co API documentation
      }),
    });

    if (!kitResponse.ok) {
      throw new Error(`Kit subscription failed: ${kitResponse.statusText}`);
    }

    const kitData = await kitResponse.json();
    return { success: true, kitData };
  } catch (error) {
    console.error("Kit subscription error:", error);
    throw new Error("Failed to subscribe to Kit");
  }
}

export async function sendBookingEmailWithMailjet(data: BookingEmailData) {
  const emailContent = generateBookingEmailHTML(data);

  return await sendEmailWithMailjet({
    to: { email: SOCIAL_MEDIA.EMAIL, name: "Olubukola Art" },
    from: {
      email: SOCIAL_MEDIA.DEFAULT_EMAIL,
      name: `${data.firstName} ${data.lastName}`,
    },
    subject: `New Booking Request - ${data.interest}`,
    htmlContent: emailContent,
  });
}

export async function sendBookingEmailWithResend(_data: BookingEmailData) {
  // const { Resend } = await import("resend");
  // const resend = new Resend(process.env.RESEND_API_KEY);

  // const emailContent = generateBookingEmailHTML(data);

  // const result = await resend.emails.send({
  //   from: "Olubukola Art <onboarding@resend.dev>",
  //   to: [SOCIAL_MEDIA.EMAIL],
  //   subject: `New Booking Request - ${data.interest}`,
  //   html: emailContent,
  // });

  // return { success: true, messageId: result.data?.id };
  throw new Error("Resend is not configured");
}

export async function sendBookingEmail(data: BookingEmailData) {
  try {
    return await sendBookingEmailWithMailjet(data);
    // return await sendBookingEmailWithResend(data);
  } catch (error) {
    console.error("Email sending failed:", error);
    throw new Error("Failed to send email");
  }
}

export async function sendContactEmailWithMailjet(data: ContactEmailData) {
  const emailContent = generateContactEmailHTML(data);

  return await sendEmailWithMailjet({
    to: { email: SOCIAL_MEDIA.EMAIL, name: "Olubukola Art" },
    from: {
      email: SOCIAL_MEDIA.DEFAULT_EMAIL,
      name: `${data.firstName} ${data.lastName}`,
    },
    subject: `New Contact Message from ${data.firstName} ${data.lastName}`,
    htmlContent: emailContent,
  });
}

export async function sendContactEmail(data: ContactEmailData) {
  try {
    return await sendContactEmailWithMailjet(data);
  } catch (error) {
    console.error("Contact email sending failed:", error);
    throw new Error("Failed to send contact message");
  }
}

// Subscription Email Services
export async function sendSubscriptionEmailWithMailjet(
  data: SubscriptionEmailData,
) {
  const emailContent = generateSubscriptionEmailHTML(data);

  return await sendEmailWithMailjet({
    to: { email: data.email, name: "Art Enthusiast" },
    from: { email: SOCIAL_MEDIA.NO_REPLY_EMAIL, name: "Olubukola Art" },
    subject: "🎨 Welcome to Olubukola Art - Your Creative Journey Begins!",
    htmlContent: emailContent,
  });
}

export async function sendAdminSubscriptionNotification(
  data: SubscriptionEmailData,
) {
  const emailContent = generateAdminSubscriptionNotificationHTML(data);

  return await sendEmailWithMailjet({
    to: { email: SOCIAL_MEDIA.EMAIL, name: "Olubukola Art Admin" },
    from: { email: SOCIAL_MEDIA.NO_REPLY_EMAIL, name: "Olubukola Art" },
    subject: "🔔 New Newsletter Subscriber - " + data.email,
    htmlContent: emailContent,
  });
}

export async function subscribeUser(data: SubscriptionEmailData) {
  try {
    // First subscribe to Kit
    // await subscribeToKit(data.email);

    // Send welcome email to subscriber
    const emailResult = await sendSubscriptionEmailWithMailjet(data);

    // Send notification email to admin
    const adminNotificationResult =
      await sendAdminSubscriptionNotification(data);

    return {
      success: true,
      message: "Successfully subscribed and emails sent",
      emailResult,
      adminNotificationResult,
    };
  } catch (error) {
    console.error("Subscription process failed:", error);
    throw new Error("Failed to complete subscription");
  }
}
