"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.webp";
import { Button } from "@/components/ui/button";
import { nav } from "@/data/content";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const active = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-black/95">
      <div className="flex h-20 items-center justify-between px-5 xl:h-24 xl:px-[5%]">
        <Link href="/" onClick={close} className="flex items-center gap-3 text-lg font-extrabold leading-tight tracking-wide text-primary xl:text-xl">
          <Image src={logo} alt="" className="h-14 w-auto xl:h-16" priority />
          <span>SEVEN STAR<span className="block text-xs tracking-[.3em] text-foreground">LPG</span></span>
        </Link>

        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}
          className="relative size-11 cursor-pointer rounded-full border border-primary/60 xl:hidden">
          {[open ? "rotate-45" : "-translate-y-1.5", open ? "opacity-0" : "", open ? "-rotate-45" : "translate-y-1.5"].map((pos, i) => (
            <span key={i} className={cn("absolute left-3 top-1/2 h-0.5 w-5 bg-primary transition", pos)} />
          ))}
        </button>

        <nav id="site-nav" className={cn(open ? "flex" : "hidden",
          "absolute inset-x-0 top-full h-[calc(100dvh-5rem)] flex-col overflow-y-auto bg-black px-5 py-4",
          "xl:static xl:flex xl:h-auto xl:flex-row xl:items-center xl:gap-4 xl:overflow-visible xl:bg-transparent xl:p-0")}>
          <ul className="flex flex-col xl:flex-row xl:rounded-full xl:border xl:bg-card xl:p-1.5">
            {nav.map(([label, href]) => (
              <li key={href}>
                <Link href={href} onClick={close} aria-current={active === href ? "page" : undefined}
                  className={cn("block border-b border-l-4 border-l-transparent px-4 py-4 text-lg font-semibold transition-colors hover:text-primary",
                    "xl:rounded-full xl:border-0 xl:py-2.5 xl:text-sm",
                    active === href && "border-l-primary bg-card text-primary xl:bg-primary xl:text-black xl:hover:text-black")}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild className={cn("mt-6 h-12 shrink-0 rounded-full xl:mt-0", active === "/contact" && "ring-2 ring-ring ring-offset-2 ring-offset-black")}>
            <Link href="/contact" onClick={close}>Contact Us</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
