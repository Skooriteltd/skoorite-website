# cPanel and Resend deployment

The site builds as a standalone Nitro Node server. The current cPanel account did not expose an Application Manager or Node.js in its shell path, and the standard `/opt/cpanel/ea-nodejs*/bin/node` locations were absent when checked. This does not rule out another provider-specific Node setup. Confirm support before deploying.

## Required before deployment

1. Ask the hosting provider to enable Node.js 22 and a supported application manager or reverse proxy for the domain, including a way to set private server environment variables and restart the application. Confirm a staging URL, process management, TLS, logs and rollback. Do not overwrite the live document root while investigating. The application has not yet been validated with Passenger or this hosting account.
2. In Resend, verify a sending domain or subdomain and identify a sender on that verified domain. Add only the DNS records Resend asks for, after checking existing records. Do not replace existing mail-receiving MX records merely to set up outbound mail.
3. Create a Resend API key with **sending-only** access, restricted to the verified sending domain if available. Configure it privately on the server as `RESEND_API_KEY`; configure the verified From address as `RESEND_FROM`. Do not commit either value or use a `VITE_` prefix. `.env.example` lists names only; it is not automatically loaded by the production Node process.
4. Confirm that `sales@skoorite.com` can receive external mail and is monitored. The form sends to this fixed recipient and uses the visitor's address as Reply-To.
5. Before public access, configure a host or edge request-size limit and an independent per-client rate limit for the server-function endpoint. The application's origin check, honeypot and process-wide ceiling are additional measures, not a distributed or per-client anti-abuse system. Determine the endpoint from the built application and test the protection without blocking ordinary enquiries.

## Build and verify

- Use a clean Linux build environment matching the hosting server's architecture, with Node.js 22.12 or later and access to the package registry. Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`. The build script also runs the migration command; do not provide a production `DATABASE_URL` to a local or unreviewed build.
- Nitro emits `.output/`; its standalone entry is `.output/server/index.mjs`. A local test can be started with `PORT=8082 HOST=127.0.0.1 NODE_ENV=production node .output/server/index.mjs`, then checked with `npm run check:pages -- http://127.0.0.1:8082`. These checks do not prove the host's process manager or proxy configuration.
- On a protected staging deployment, set `ENQUIRY_STAGING_ORIGIN` to its exact HTTPS origin, without a path or trailing slash. Remove this variable from the live deployment. The application also accepts `https://skoorite.com` and `https://www.skoorite.com`; local port 8080 is accepted only outside production. Do not weaken the origin check globally to make staging work.
- After the host has configured a protected test environment and the verified sender, test validation, success, provider failure, retry behavior and delivery to the monitored inbox. A Resend acceptance response is not proof of inbox delivery; verify the actual message and provider delivery status. Test the fallback links and ensure no secret or enquiry content enters logs or browser assets.
- Verify canonical redirects, HTTPS, page metadata, 404s, accessibility and mobile journeys on the final domain. Confirm backups and rollback before switching traffic. Record sign-off and post-deployment results in the launch backlog.
