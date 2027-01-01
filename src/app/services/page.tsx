import { PageSection } from "@/components/shared/page-section";
import { services } from "@/data/content";
import { CylinderViewer } from "@/components/features/cylinder-viewer/cylinder-viewer";
import { ErrorBoundary } from "@/components/shared/error-boundary";

export const metadata = { title: "Services" };

export default function Page() {
  return (
    <>
      <PageSection page title="Homes and businesses" text="LPG supply for kitchens without a piped gas connection." cards={services}>
        <ErrorBoundary name="3D cylinder"><CylinderViewer /></ErrorBoundary>
      </PageSection>
    </>
  );
}
