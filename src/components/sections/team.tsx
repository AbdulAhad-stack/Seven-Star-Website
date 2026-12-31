import { team } from "@/data/content";
import { Card } from "@/components/ui/card";
import { sectionSpacing } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";

export function Team() {
  return (
    <section id="team" className={sectionSpacing}>
          <SectionHeading title="Meet Our Team" text="Experienced leadership driving quality and reliability" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {team.map(({ name, role, phone }) => (
              <Card key={name} className="border-t-4 border-t-primary px-2 text-center">
                <h3 className="font-bold">{name}</h3>
                <p className="text-sm font-semibold text-primary">{role}</p>
                {phone && <a href={`tel:${phone.replace(/-/g, "")}`} className="text-xs text-muted-foreground md:text-sm">{phone}</a>}
              </Card>
            ))}
          </div>
        </section>
  );
}
