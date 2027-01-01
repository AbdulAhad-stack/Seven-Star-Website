"use server";
import { Resend } from "resend";
import { z } from "zod";
import { contactSchema, type ContactState } from "@/lib/contact-schema";
import { logError } from "@/lib/logger";

const failed: ContactState = { ok: false, message: "We couldn’t send your message. Please email info@sevenstar.com.pk." };

export async function sendInquiry(form: FormData): Promise<ContactState> {
  // hidden field: people leave it empty, spam bots fill it
  if (form.get("company")) return { ok: true, message: "Thank you. Your message was sent." };

  const parsed = contactSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    return { ok: false, message: "Please fix the fields below.", errors: z.flattenError(parsed.error).fieldErrors };
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    logError("Contact form", "RESEND_API_KEY is missing in .env.local");
    return failed;
  }

  const { name, email, phone, message } = parsed.data;
  try {
    const { error } = await new Resend(key).emails.send({
      from: process.env.CONTACT_FROM || "Seven Star LPG <onboarding@resend.dev>",
      to: process.env.CONTACT_TO || "info@sevenstar.com.pk",
      replyTo: email,
      subject: `Website inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
    });
    if (error) {
      logError("Contact form", error);
      return failed;
    }
  } catch (error) {
    logError("Contact form", error);
    return failed;
  }
  return { ok: true, message: "Thank you. Your message was sent." };
}
