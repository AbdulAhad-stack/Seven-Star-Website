import * as React from "react";
import { cn } from "@/lib/utils";
export const Card = ({ className, ...p }: React.ComponentProps<"div">) => (
  <div className={cn("rounded-xl border bg-card p-5 md:p-7", className)} {...p} />
);
export const CardTitle = ({ className, ...p }: React.ComponentProps<"h3">) => (
  <h3 className={cn("mb-2 text-lg font-bold text-primary md:text-xl", className)} {...p} />
);
export const CardContent = ({ className, ...p }: React.ComponentProps<"p">) => (
  <p className={cn("text-sm leading-relaxed text-muted-foreground md:text-base", className)} {...p} />
);
