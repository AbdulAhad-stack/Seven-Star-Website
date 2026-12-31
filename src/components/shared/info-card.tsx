import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { InfoItem } from "@/types";

export function InfoCard({ badge, title, text, id }: InfoItem & { id?: string }) {
  return (
    <Card id={id} className="scroll-mt-20">
      <p className="mb-3 inline-block rounded-full border border-primary px-3 py-1 text-xs font-semibold text-primary">{badge}</p>
      <CardTitle>{title}</CardTitle>
      <CardContent>{text}</CardContent>
    </Card>
  );
}
