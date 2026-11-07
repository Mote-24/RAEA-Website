import { z } from "zod";

/* Shared by the Contact form (client) and /api/contact (server) so both
   validate identically. The server check is the one that counts. */

export const CONTACT_TOPICS = [
  { value: "General questions", label: "General questions (students and parents)" },
  { value: "Start a chapter", label: "Start a chapter" },
  { value: "Partnerships", label: "Partnerships (universities, companies, nonprofits)" },
  { value: "Outreach", label: "Outreach (STEAM workshops)" },
];

export const contactSchema = z.object({
  name: z
    .string({ required_error: "Enter your name." })
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string({ required_error: "Enter your email." })
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email is too long."),
  topic: z.enum(
    CONTACT_TOPICS.map((t) => t.value),
    { errorMap: () => ({ message: "Choose a topic." }) }
  ),
  message: z
    .string({ required_error: "Enter a message." })
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
  /* Honeypot: hidden from people, so it should always arrive empty. Checked
     separately in the route so bots get a fake success instead of an error. */
  company: z.string().optional(),
});

/** Flatten Zod issues into { field: "first message" }. */
export function fieldErrors(error) {
  const out = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
