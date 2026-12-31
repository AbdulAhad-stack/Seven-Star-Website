import { Button } from "@/components/ui/button";
import { HeroFire } from "@/components/features/hero-fire/hero-fire";
import { sectionSpacing } from "@/lib/utils";

export function Hero() {
  return (
    <section id="home" className={`${sectionSpacing} grid items-center gap-6 text-center md:grid-cols-2 md:text-left`}>
          <div className="order-2 md:order-1">
            <p className="mb-3 text-sm font-semibold text-primary">Hi-Tek Cylinder Factory & LPG Gas Supply Partner</p>
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-6xl">SOOPER SPARK <span className="block text-primary">(PVT) LTD.</span></h1>
            <p className="mb-6 max-w-xl leading-relaxed text-muted-foreground">Safe, reliable, and high-standard LPG cylinder manufacturing, testing, and energy solutions tailored for residential, commercial, and industrial sectors across Pakistan.</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Button asChild><a href="#factory">Explore our cylinder unit</a></Button>
              <Button asChild variant="outline"><a href="#contact">Contact our team</a></Button>
            </div>
          </div>
          <div className="order-1 md:order-2"><HeroFire /></div>
        </section>
  );
}
