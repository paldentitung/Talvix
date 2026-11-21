// contact.validation.ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(120),
  subject: z.string().trim().min(1).max(120),
  message: z.string().trim().min(10).max(2000),
  website: z.string().optional(), // honeypot
});
