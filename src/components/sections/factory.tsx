import { servicesCards } from "@/data/content";
import { CylinderViewer } from "@/components/features/cylinder-viewer/cylinder-viewer";
import { ErrorBoundary } from "@/components/shared/error-boundary";
import { InfoCard } from "@/components/shared/info-card";
import { sectionSpacing } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";

export function Factory() {
  return (
    <section id="factory" className={sectionSpacing}>
          <SectionHeading title="Cylinder Factory & Services" text="LPG cylinder manufacturing and supply services under one roof" />
          <div id="services" className="grid scroll-mt-20 gap-4 md:grid-cols-3">{servicesCards.map((c) => <InfoCard key={c.title} {...c} />)}</div>
          <ErrorBoundary name="3D cylinder"><CylinderViewer /></ErrorBoundary>
        </section>
  );
}
