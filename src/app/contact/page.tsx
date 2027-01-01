import { PageSection } from "@/components/shared/page-section";
import { company } from "@/data/content";
import { ContactForm } from "@/components/features/contact-form/contact-form";

export const metadata = { title: "Contact Us" };

export default function Page() {
  return (
    <>
      <PageSection page title="Contact us" text="LPG supply and distribution">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <dl className="grid content-start gap-4 [overflow-wrap:anywhere]">
            {[["Plant and registered office", company.address], ["Mobile", company.mobile], ["Plant office", company.office], ["Seven Star Group head office", company.group], ["Group phone", company.groupPhone], ["Email", company.email]].map(([k, v]) => (
              <div key={k}><dt className="font-bold text-primary">{k}</dt><dd className="text-muted-foreground">{v}</dd></div>
            ))}
          </dl>
          <ContactForm />
        </div>
      </PageSection>
    </>
  );
}
