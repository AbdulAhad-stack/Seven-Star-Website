import { PageSection } from "@/components/shared/page-section";
import { records, safety } from "@/data/content";

export const metadata = { title: "Safety" };

export default function Page() {
  return (
    <>
      <PageSection page title="Cylinder safety" cards={safety}>
        <div role="note" className="mx-auto mt-6 max-w-6xl rounded-xl bg-primary p-6 text-black">
          <h2 className="mb-2 text-xl font-bold">If you smell gas</h2>
          <p>Get everyone outside. Do not use flames, electrical switches or a phone near the leak. From a safe distance, call the fire service and your supplier and tell them LPG is involved. Stay out until emergency responders say it is safe.</p>
        </div>
      </PageSection>
      <PageSection title="Licensing and compliance" text="Records published by Pakistan’s Oil and Gas Regulatory Authority (OGRA).">
        <ul className="mx-auto grid max-w-3xl gap-4">
          {records.map((r) => (
            <li key={r.title} className="rounded-xl border bg-card p-5">
              <p className="text-xs font-semibold uppercase text-primary">{r.date}</p>
              <a href={r.url} target="_blank" rel="noreferrer" className="text-lg font-bold underline">{r.title}</a>
              <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
            </li>
          ))}
        </ul>
      </PageSection>
    </>
  );
}
