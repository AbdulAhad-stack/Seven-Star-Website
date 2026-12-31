"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.svg";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [["Home", "home"], ["About Us", "about"], ["Cylinder Factory", "factory"], ["Services", "services"], ["Distributors", "distributors"], ["HSSE Policy", "hsse"]];
const tracked = [...links.map(([, id]) => id), "team", "contact"];

/** Returns the id of the section being read (home page only). */
function useActiveSection() {
  const onHome = usePathname() === "/";
  const [active, setActive] = useState("home");
  const clicked = useRef("");

  useEffect(() => {
    if (!onHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = "home", best = -Infinity;
      for (const id of tracked) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) { best = top; current = id; }
      }
      // some targets sit close together, so a clicked link wins while it is in view
      const top = document.getElementById(clicked.current)?.getBoundingClientRect().top;
      if (top !== undefined && top >= 0 && top <= line) current = clicked.current;
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome]);

  const select = (id: string) => { clicked.current = id; if (onHome) setActive(id); };
  return [onHome ? active : "", select] as const;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, select] = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const go = (id: string) => () => { select(id); setOpen(false); };

  return (
    <header className="sticky top-0 z-50 border-b bg-black/95">
      <div className="flex h-20 items-center justify-between px-5 xl:h-24 xl:px-[5%]">
        <a href="/#home" onClick={go("home")} className="flex items-center gap-3 text-lg font-extrabold leading-tight tracking-wide text-primary xl:text-xl">
          <Image src={logo} alt="" width={52} height={52} priority />
          <span>SOOPER SPARK<span className="block text-xs tracking-[.3em] text-foreground">(PVT) LTD.</span></span>
        </a>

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
            {links.map(([label, id]) => (
              <li key={id}>
                <a href={`/#${id}`} onClick={go(id)} aria-current={active === id ? "location" : undefined}
                  className={cn("block border-b border-l-4 border-l-transparent px-4 py-4 text-lg font-semibold transition-colors hover:text-primary",
                    "xl:rounded-full xl:border-0 xl:py-2.5 xl:text-sm",
                    active === id && "border-l-primary bg-card text-primary xl:bg-primary xl:text-black xl:hover:text-black")}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild className={cn("mt-6 h-12 shrink-0 rounded-full xl:mt-0", active === "contact" && "ring-2 ring-ring ring-offset-2 ring-offset-black")}>
            <a href="/#contact" onClick={go("contact")}>Contact Us</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
