import { networkCards } from "@/data/content";
import { InfoCard } from "@/components/shared/info-card";
import { sectionSpacing } from "@/lib/utils";

export function Distributors() {
  return (
    <section id="distributors" className={`${sectionSpacing} grid gap-4 md:grid-cols-2`}>
          {networkCards.map((c, i) => <InfoCard key={c.title} {...c} id={i === 1 ? "hsse" : undefined} />)}
        </section>
  );
}
