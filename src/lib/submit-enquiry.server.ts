import { getRequest } from "@tanstack/react-start/server";
import type { ContactChallenge, Enquiry, EnquiryResult } from "./enquiry-schema";
import { deliverEnquiry } from "./resend.server";
import {
  createContactShield,
  extractClientIp,
  issueChallengeToken,
  resolveChallengeSecret,
} from "./enquiry-guard";

// Layered per-IP, per-email, duplicate-content, nonce-replay, and burst shield.
const contactShield = createContactShield();

const DEFAULT_RESEND_FROM = "Skoorite Website <hello@skoorite.com>";

export function issueContactChallenge(): ContactChallenge {
  const secret = resolveChallengeSecret(process.env);
  const issued = issueChallengeToken({ secret });
  const siteKey = process.env.VITE_TURNSTILE_SITE_KEY?.trim();
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
  return {
    token: issued.token,
    nonce: issued.nonce,
    difficulty: issued.difficulty,
    turnstileSiteKey: siteKey && secretKey ? siteKey : null,
  };
}

export async function processEnquiry(data: Enquiry): Promise<EnquiryResult> {
  const request = getRequest();
  const secret = resolveChallengeSecret(process.env);
  const decision = await contactShield.evaluate({
    origin: request.headers.get("origin"),
    referer: request.headers.get("referer"),
    secFetchSite: request.headers.get("sec-fetch-site"),
    ip: extractClientIp(request.headers),
    email: data.email,
    message: data.message,
    website: data.website,
    companyUrl: data.companyUrl,
    challengeToken: data.challengeToken,
    powSolution: data.powSolution,
    turnstileToken: data.turnstileToken,
    turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY,
    secret,
    production: process.env.NODE_ENV === "production",
    stagingOrigin: process.env.ENQUIRY_STAGING_ORIGIN,
    vercelUrl: process.env.VERCEL_URL,
  });

  if (!decision.ok) {
    return { status: decision.status };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM?.trim() || DEFAULT_RESEND_FROM;
  if (!apiKey || !from || /[\r\n]/.test(from)) return { status: "unavailable" };
  return deliverEnquiry(data, { apiKey, from });
}
