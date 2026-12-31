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
      <section className="grid min-h-[calc(100svh-5rem)] content-center items-center gap-8 px-5 py-10 text-center md:px-[5%] lg:grid-cols-[1.15fr_.85fr] lg:text-left xl:min-h-[calc(100svh-6rem)]">
        <div className="order-2 lg:order-1">
          <p className="mb-4 text-lg font-semibold uppercase tracking-[.25em] text-primary md:text-2xl">The Face of Quality</p>
          <h1 className="mb-6 text-5xl font-extrabold leading-none sm:text-7xl xl:text-8xl">SEVEN STAR <span className="text-primary">LPG</span></h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-2xl lg:mx-0">The LPG brand of 7-Star Petroleum (Private) Limited. We supply cylinders to households and businesses through local distributors in AJK and Punjab.</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild className="h-14 px-8 text-lg"><Link href="/services">Our services</Link></Button>
            <Button asChild variant="outline" className="h-14 px-8 text-lg"><Link href="/contact">Contact our team</Link></Button>
          </div>
        </div>
        <div className="relative order-1 grid h-72 place-items-center sm:h-96 lg:order-2 lg:h-[560px]">
          <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(212,175,55,.35),transparent)]" />
          <div className="absolute inset-0 grid place-items-center opacity-35 [mask-image:radial-gradient(closest-side,black_55%,transparent)]"><HeroFire /></div>
          <Image src={logoLarge} alt="Seven Star LPG logo" priority sizes="(min-width: 1024px) 480px, 80vw"
            className="relative h-full w-auto max-w-full object-contain drop-shadow-[0_0_30px_rgba(212,175,55,.45)]" />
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
