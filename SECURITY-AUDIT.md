# Source-code security review — uploaded `akhandyogdan-main.zip`

## Findings confirmed in the uploaded source

1. `login.html` contained fixed usernames/passwords in browser JavaScript and generated/displayed a demo OTP in the browser. This is not server-side authentication.
2. `admin-reset.html` exposed default account credentials and stored/reset account data in `localStorage`.
3. `admin.html` compared a fixed SHA-256 digest in browser code and set `sessionStorage.adminLoggedIn`; the dashboard data was read from `localStorage`. A client-side hash/session flag is not an authorization boundary.
4. `script.js` contained a hard-coded `admin123` check for the legacy gallery admin flow. It also contained a malformed gallery data entry that could break JavaScript parsing.
5. `membership.html` posted membership information and uploaded files to a Google Apps Script endpoint. This source package does not include the Apps Script server code, so server-side validation, permissions and file access cannot be verified.
6. `donation.html` and `donation-slip.html` stored donor records in browser `localStorage`; this is not a shared or secure central record store.
7. `game-registration.html`, `educational-registration.html`, `cultural-registration.html` and `Verify.html` reference a public Google Apps Script URL. The endpoint implementation was not included, so its data exposure and abuse protections remain unverified.
8. `verification.html` uses browser `localStorage` for certificate/record data. This is local to a browser and must not be treated as a central authoritative database.

## Changes made in this package

- Replaced legacy `login.html`, `admin.html`, `admin-reset.html` and `membership.html` with redirects to the new portal.
- Removed the old hard-coded browser admin password flow from `script.js` and repaired its syntax so the public site can load the helper script.
- Added a Supabase-based member login and account registration UI.
- Added a member application form and member-only application history.
- Added an admin review dashboard. Admin permissions are checked by Supabase JWT `app_metadata.role` and database RLS; UI checks alone are not relied upon.
- Added a PostgreSQL schema with RLS policies and a server-side approval function that issues unique membership numbers.
- Added a private storage bucket definition for a later document workflow; this initial UI does not collect identity documents.
- Added a Super Admin-only Edge Function with an atomic five-slot registry for Staff Admin invitations.
- Added Cloudflare Pages security headers and legacy route redirects.

## Not yet verified / required before launch

- Supabase has not been provisioned or connected; `portal/config.js` contains placeholders.
- The first Super Admin account and email delivery have not been configured.
- The Google Apps Script backend source is unavailable; event-registration and certificate-verification endpoints need a separate audit or migration.
- Legacy donation and certificate/ID-card workflows are not yet migrated to server-side authenticated data.
- Live HTTPS, DNS, Cloudflare headers, rate limits, MFA and backup configuration must be tested after deployment.

This is a source-code review and starter implementation, not a penetration test or a claim that the live domain is fully secure.
