import Image from "next/image";
import Link from "next/link";
import logoLarge from "@/assets/logo-large.webp";
import { HeroFire } from "@/components/features/hero-fire/hero-fire";
import { Button } from "@/components/ui/button";
import { Stove } from "@/components/features/hero-fire/stove";
import { PageSection } from "@/components/shared/page-section";
import { heroImage, services } from "@/data/content";


export default function Page() {
  return (
    <>
      {/* one shared width (max-w-6xl) keeps every block on the same left and right edges */}
      <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl content-center items-center gap-10 px-5 py-10 lg:grid-cols-[1.25fr_.75fr] xl:min-h-[calc(100svh-11rem)]">
        <div className="text-center lg:text-left">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[.25em] text-primary md:text-base">The Face of Quality</p>
          <h1 className="mb-6 flex items-center justify-center gap-[.25em] text-left text-[clamp(2rem,8vw,4.75rem)] font-extrabold leading-none lg:justify-start">
            <Image src={logoLarge} alt="" priority sizes="(min-width: 768px) 170px, 80px" className="h-[2.1em] w-auto shrink-0" />
            <span className="whitespace-nowrap">SEVEN STAR<span className="block text-primary">LPG</span></span>
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">We supply LPG cylinders to homes and businesses in AJK and Punjab through authorised local distributors.</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild className="h-14 px-8 text-base"><Link href="/services">Our services</Link></Button>
            <Button asChild variant="outline" className="h-14 px-8 text-base"><Link href="/contact">Contact our team</Link></Button>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <HeroFire />
          <Stove />
        </div>
      </section>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 text-center md:grid-cols-4">
        {[["50 MT", "LPG storage"], ["24", "Authorised distributors"], ["2016", "Registered"], ["OGRA", "Listed company"]].map(([value, label]) => (
          <li key={label} className="rounded-xl border bg-card px-2 py-5">
            <p className="text-2xl font-extrabold text-primary md:text-3xl">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </li>
        ))}
      </ul>
      <div className="mx-auto max-w-6xl px-5 pt-10 md:pt-20">
        <Image src={heroImage} alt="Seven Star LPG plant in Bhimber" placeholder="blur" sizes="(min-width: 1152px) 1112px, 95vw" className="h-64 w-full rounded-2xl border object-cover md:h-[420px]" />
      </div>
      <PageSection title="Homes and businesses" cards={services} />
    </>
  );
}
