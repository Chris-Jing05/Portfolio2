import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

/** Converts "4/5" to a CSS aspect-ratio value. */
export const ratio = (r?: string) => (r ? r.replace("/", " / ") : "4 / 5");
