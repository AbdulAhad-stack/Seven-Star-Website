import { PageSection } from "@/components/shared/page-section";
import { plantCards, steps } from "@/data/content";

export const metadata = { title: "Our Plant" };

export default function Page() {
  return (
    <>
      <PageSection page title="The Bhimber plant" text="50 metric tonnes of LPG storage capacity." cards={plantCards} />
      <PageSection title="How we supply LPG" cards={steps} columns="md:grid-cols-2 xl:grid-cols-4" />
    </>
  );
}
