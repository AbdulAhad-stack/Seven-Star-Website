import Image from "next/image";
import cylinder from "@/assets/cylinder.webp";
import { aboutCards } from "@/data/content";
import { InfoCard } from "@/components/shared/info-card";
import { sectionSpacing } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";

export function About() {
  return (
    <section id="about" className={sectionSpacing}>
          <SectionHeading title="About Sooper Spark" text="Your trusted LPG gas supply and cylinder manufacturing partner" />
          <div className="grid items-center gap-8 md:grid-cols-[.7fr_1.3fr]">
            <Image src={cylinder} alt="Black Sooper Spark LPG cylinder with gold lettering" placeholder="blur"
              sizes="(min-width: 768px) 256px, 160px" className="mx-auto h-auto w-40 drop-shadow-[0_0_40px_rgba(212,175,55,.25)] md:w-64" />
            <div className="grid gap-4">{aboutCards.map((c) => <InfoCard key={c.title} {...c} />)}</div>
          </div>
        </section>
  );
}
