import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80, "Name is too long"),
  email: z.string().trim().pipe(z.email("Enter a valid email")),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid phone number"),
  message: z.string().trim().min(10, "Write at least 10 characters").max(2000, "Message is too long"),
});

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<keyof z.infer<typeof contactSchema>, string[]>>;
};
