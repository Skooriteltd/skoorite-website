export function createEnquiryGuard() {
  let windowStart = 0;
  let windowCount = 0;

  return (origin: string | null, website: string, now: number, production: boolean, stagingOrigin?: string) => {
    let allowedStaging = false;
    if (stagingOrigin && origin === stagingOrigin) {
      try {
        const parsed = new URL(stagingOrigin);
        allowedStaging = parsed.protocol === "https:" && parsed.origin === stagingOrigin && !parsed.username && !parsed.password;
      } catch {
        allowedStaging = false;
      }
    }
    const allowed = origin === "https://skoorite.vercel.app" || origin === "https://www.skoorite.com" || origin === "https://skoorite.com" ||
      allowedStaging || (!production && (origin === "http://localhost:8080" || origin === "http://127.0.0.1:8080"));
    if (!allowed || website.trim()) return false;
    if (now - windowStart >= 60_000 || now < windowStart) {
      windowStart = now;
      windowCount = 0;
    }
    if (windowCount >= 20) return false;
    windowCount += 1;
    return true;
  };
}
