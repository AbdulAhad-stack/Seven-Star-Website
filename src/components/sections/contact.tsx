import { contactDetails } from "@/data/content";
import { ContactForm } from "@/components/features/contact-form/contact-form";
import { sectionSpacing } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";

export function Contact() {
  return (
    <section id="contact" className={sectionSpacing}>
          <SectionHeading title="Contact Us" text="Reach our head office or LPG plant workshop for orders and inquiries" />
          <div className="grid gap-8 md:grid-cols-2">
            <dl className="grid content-start gap-4 [overflow-wrap:anywhere]">
              {contactDetails.map(({ label: k, value: v }) => (
                <div key={k}><dt className="font-bold text-primary">{k}</dt><dd className="text-muted-foreground">{v}</dd></div>
              ))}
            </dl>
            <ContactForm />
          </div>
        </section>
  );
}
