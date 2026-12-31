import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...i: ClassValue[]) => twMerge(clsx(i));

export const sectionSpacing = "px-5 py-10 md:px-[5%] md:py-20";
