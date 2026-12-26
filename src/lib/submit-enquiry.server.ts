import { getRequest } from "@tanstack/react-start/server";
import type { Enquiry, EnquiryResult } from "./enquiry-schema";
import { deliverEnquiry } from "./resend.server";
import { createEnquiryGuard } from "./enquiry-guard";

// A process-wide ceiling limits accidental bursts. Production also needs
// host/edge rate limiting; this counter is not shared between processes.
const allowRequest = createEnquiryGuard();

const DEFAULT_RESEND_FROM = "Skoorite Website <hello@skoorite.com>";

export async function processEnquiry(data: Enquiry): Promise<EnquiryResult> {
  const request = getRequest();
  if (!allowRequest(request.headers.get("origin"), data.website, Date.now(), process.env.NODE_ENV === "production", process.env.ENQUIRY_STAGING_ORIGIN)) {
    return { status: "rejected" };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM?.trim() || DEFAULT_RESEND_FROM;
  if (!apiKey || !from || /[\r\n]/.test(from)) return { status: "unavailable" };
  return deliverEnquiry(data, { apiKey, from });
}
