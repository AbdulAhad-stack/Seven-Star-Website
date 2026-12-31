import * as React from "react";
import { cn } from "@/lib/utils";
export const field = "w-full rounded-md border bg-background px-4 py-3 text-base focus-visible:border-primary focus-visible:outline-none";
export const Input = ({ className, ...p }: React.ComponentProps<"input">) => <input className={cn(field, className)} {...p} />;
