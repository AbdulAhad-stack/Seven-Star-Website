import Image from "next/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { InfoItem } from "@/types";
import { cn } from "@/lib/utils";

export function InfoCard({ badge, title, text, image, contain, portrait }: InfoItem & { portrait?: boolean }) {
  return (
    <Card className="overflow-hidden p-0 md:p-0">
      {image && (
        <div className={cn("relative", portrait ? "aspect-[4/5] bg-[radial-gradient(ellipse_at_top,#5a4816,#0c0a05_75%)]" : "aspect-[4/3]")}>
          <Image src={image} alt={title} fill placeholder={contain || portrait ? "empty" : "blur"} sizes="(min-width: 768px) 33vw, 100vw"
            className={cn(portrait ? "object-contain object-bottom" : contain ? "object-contain p-4" : "object-cover")} />
        </div>
      )}
      <div className="p-5 md:p-7">
        <p className="mb-3 inline-block rounded-full border border-primary px-3 py-1 text-xs font-semibold text-primary">{badge}</p>
        <CardTitle>{title}</CardTitle>
        <CardContent>{text}</CardContent>
      </div>
    </Card>
  );
}
