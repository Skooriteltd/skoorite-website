import { z } from "zod";
import { products, services } from "../data/content.ts";

const hasControl = (value: string, allowLineBreaks = false) =>
  [...value].some((char) => {
    const code = char.charCodeAt(0);
    return (code < 32 || code === 127) && !(allowLineBreaks && (code === 9 || code === 10 || code === 13));
  });
const singleLine = (max: number) => z.string().trim().max(max).refine((value) => !hasControl(value));

export const enquirySchema = z.object({
  name: singleLine(120).refine((value) => value.length >= 2),
  organisation: singleLine(160),
  email: z.string().trim().max(254).email().refine((value) => !/[\r\n]/.test(value)),
  need: z
    .string()
    .refine(
      (value) =>
        value === "" ||
        value === "unsure" ||
        value === "individual-automation" ||
        services.some((item) => item.slug === value),
    ),
  product: z.string().refine((value) => value === "" || products.some((item) => item.slug === value)),
  message: z.string().trim().min(1).max(5000).refine((value) => !hasControl(value, true)),
  website: z.string().max(200),
  requestId: z.string().uuid(),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryResult = { status: "accepted" | "unavailable" | "rejected" | "uncertain" };
