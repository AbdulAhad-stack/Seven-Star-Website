import { PageSection } from "@/components/shared/page-section";
import { leaders, story, why } from "@/data/content";

export const metadata = { title: "About Us" };

export default function Page() {
  return (
    <>
      <PageSection page title="Our leadership" cards={leaders} columns="max-w-3xl! md:grid-cols-2" portrait />
      <PageSection title="Our roots in Bhimber" cards={story} columns="md:grid-cols-2" />
      <PageSection title="Why Seven Star LPG" text="Affordable, easy to obtain LPG, handled safely from the filling plant to the customer." cards={why}>
        <blockquote className="mx-auto mt-10 max-w-3xl border-l-4 border-primary pl-5 text-lg italic md:text-2xl">
          “Our responsibility to society is as vital as our responsibility to our shareholders and stakeholders.”
          <footer className="mt-3 text-sm not-italic text-primary">Engr. Muhammad Rizwan, CEO</footer>
        </blockquote>
      </PageSection>
    </>
  );
}
