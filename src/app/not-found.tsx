import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found | Sooper Spark" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="relative isolate grid min-h-[calc(100svh-5rem)] xl:min-h-[calc(100svh-6rem)] place-items-center overflow-hidden px-5 py-16 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,#4a3a10_0%,#000_70%)]">
          <Image src="/fire-poster.webp" alt="" width={440} height={500} priority
            className="absolute bottom-0 left-1/2 h-[85%] w-auto max-w-none -translate-x-1/2 opacity-35 mix-blend-screen" />
        </div>
        <div>
          <p className="text-[7rem] font-extrabold leading-none text-primary md:text-[13rem]">404</p>
          <h1 className="mt-4 text-2xl font-bold uppercase md:text-5xl">Sorry, we can’t find that page!</h1>
          <p className="mt-4 font-semibold md:text-lg">The page you’re looking for isn’t available.</p>
          <Button asChild className="mt-8 h-14 px-6 text-base md:text-xl">
            <Link href="/">Go back to homepage</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
