import * as React from "react";
import { cn } from "@/lib/utils";
import { field } from "./input";
export const Textarea = ({ className, ...p }: React.ComponentProps<"textarea">) => <textarea className={cn(field, className)} {...p} />;
