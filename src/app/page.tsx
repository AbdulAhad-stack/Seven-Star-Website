import Image from "next/image";
import Link from "next/link";
import logoLarge from "@/assets/logo-large.webp";
import { HeroFire } from "@/components/features/hero-fire/hero-fire";
import { Button } from "@/components/ui/button";
import { PageSection } from "@/components/shared/page-section";
import { heroImage, services } from "@/data/content";
import { sectionSpacing } from "@/lib/utils";


export default function Page() {
  return (
    <>
      <section className="relative isolate grid min-h-[calc(100svh-5rem)] content-center justify-items-center overflow-hidden px-5 py-10 text-center xl:min-h-[calc(100svh-6rem)]">
        <div className="absolute inset-0 -z-10 grid place-items-center opacity-20 [mask-image:radial-gradient(closest-side,black_55%,transparent)]"><HeroFire /></div>
        <p className="mb-6 text-sm font-semibold uppercase tracking-[.25em] text-primary md:text-2xl">The Face of Quality</p>
        {/* the star is sized in em, so it always matches the height of the two text lines */}
        <h1 className="mb-8 flex items-center gap-[.25em] text-left text-[clamp(2rem,8.5vw,7.5rem)] font-extrabold leading-none">
          <Image src={logoLarge} alt="" priority sizes="(min-width: 768px) 260px, 80px" className="h-[2.1em] w-auto shrink-0" />
          <span className="whitespace-nowrap">SEVEN STAR<span className="block text-primary">LPG</span></span>
        </h1>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-2xl">The LPG brand of 7-Star Petroleum (Private) Limited. We supply cylinders to households and businesses through local distributors in AJK and Punjab.</p>
        <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="h-14 px-8 text-lg"><Link href="/services">Our services</Link></Button>
          <Button asChild variant="outline" className="h-14 px-8 text-lg"><Link href="/contact">Contact our team</Link></Button>
        </div>
      </section>
      <ul className="grid grid-cols-2 gap-px border-y bg-border text-center text-sm font-bold md:grid-cols-4">
        {["50 MT LPG storage", "24 authorised distributors", "Registered in 2016", "OGRA listed"].map((t) => <li key={t} className="bg-card px-2 py-4 text-primary">{t}</li>)}
      </ul>
      <div className="px-5 pt-10 md:px-[5%] md:pt-20">
        <Image src={heroImage} alt="Seven Star LPG plant in Bhimber" placeholder="blur" sizes="90vw" className="mx-auto h-auto w-full max-w-6xl rounded-2xl border" />
      </div>
      <PageSection title="Homes and businesses" cards={services} />
    </>
  );
}
