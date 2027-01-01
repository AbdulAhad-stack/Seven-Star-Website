import { PageSection } from "@/components/shared/page-section";
import { areas, company, tankImage } from "@/data/content";
import Image from "next/image";

export const metadata = { title: "Distributors" };

export default function Page() {
  return (
    <>
      <PageSection page title="Our distributors" text="24 authorised distributors: 21 in AJK and 3 in Punjab (OGRA register of 15 December 2026).">
        <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-3 text-center md:grid-cols-4">
          {areas.map((a) => <li key={a} className="rounded-lg border bg-card py-4 font-semibold text-primary">{a}</li>)}
        </ul>
        <div className="mx-auto mt-8 max-w-3xl text-center text-muted-foreground">
          <p>Call our plant on <a className="font-bold text-primary" href={`tel:${company.mobile.replace(/ /g, "")}`}>{company.mobile}</a> for a nearby contact.</p>
          <p className="mt-3">To discuss a distribution partnership, email your business name, service area, expected monthly demand, LPG experience and contact number to <a className="font-bold text-primary" href={`mailto:${company.email}`}>{company.email}</a>.</p>
          <Image src={tankImage} alt="Seven Star storage tank" placeholder="blur" sizes="(min-width: 768px) 768px, 90vw" className="mt-8 h-auto w-full rounded-2xl border" />
        </div>
      </PageSection>
    </>
  );
}
