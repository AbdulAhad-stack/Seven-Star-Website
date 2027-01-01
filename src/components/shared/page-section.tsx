import { InfoCard } from "@/components/shared/info-card";
import { cn, sectionSpacing } from "@/lib/utils";
import type { InfoItem } from "@/types";

type Props = { title: string; text?: string; cards?: InfoItem[]; columns?: string; portrait?: boolean; page?: boolean; children?: React.ReactNode };

export function PageSection({ title, text, cards, columns = "md:grid-cols-3", portrait, page, children }: Props) {
  const Title = page ? "h1" : "h2";
  return (
    <section className={sectionSpacing}>
      <div className="mx-auto mb-6 max-w-2xl text-center md:mb-12">
        <Title className={cn("mb-2 font-bold text-primary", page ? "text-3xl md:text-5xl" : "text-2xl md:text-4xl")}>{title}</Title>
        {text && <p className="text-muted-foreground">{text}</p>}
      </div>
      {cards && <div className={cn("mx-auto grid max-w-6xl gap-4 md:gap-6", columns)}>{cards.map((c) => <InfoCard key={c.title} {...c} portrait={portrait} />)}</div>}
      {children}
    </section>
  );
}
