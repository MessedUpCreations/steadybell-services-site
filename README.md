# SteadyBell Services website

Responsive launch website for **SteadyBell Services** and `steadybellservices.com`, prepared for GitHub + Vercel.

## September 13, 2026 update

This version adds the current onboarding/activation workflow and new brand treatment:

- New SteadyBell wordmark in the header (`assets/steadybell-brand.png`)
- Guided onboarding and forwarding-setup section
- Typical activation language: **1–2 business days after first payment and completed onboarding**, subject to phone-provider/setup delays
- Clear statement that clients keep their existing public business number
- Call-forwarding setup and test calls before go-live
- Billing cycle starts on the actual activation date
- Monthly plans paid in advance; overages billed after the usage cycle closes
- Expanded forwarding, activation, billing, cancellation, and coverage FAQs
- Added `terms.html` with cancellation/refund terms
- Added `privacy.html`
- Added legal links to the footer and contact form
- Updated sitemap

Three original logo concepts are retained in `assets/brand-options/`. The live header uses option 3, cropped for web display.

## Files

- `index.html` — main website
- `styles.css` — responsive visual system
- `script.js` — mobile navigation, current year, and AJAX contact form
- `terms.html` — website/service Terms of Service and cancellation/refund terms
- `privacy.html` — Privacy Policy
- `assets/steadybell-brand.png` — current header wordmark
- `assets/steadybell-logo.svg` — compact mark used in footer
- `assets/favicon.svg` — browser icon
- `assets/brand-options/` — alternate logo concepts
- `api/contact.js` — Vercel serverless contact endpoint
- `package.json` — Nodemailer dependency
- `vercel.json` — clean URLs + basic security headers
- `.env.example` — environment variable template
- `404.html`, `robots.txt`, `sitemap.xml`
- `SITE_UPDATE_NOTES.md` — deployment/legal review notes

## Upload to GitHub

If you are replacing the existing site, upload **the contents of this folder to the repository root**, preserving the folder structure. Commit the changed/new files and let Vercel redeploy from GitHub.

The most important changed/new files are:

```text
index.html
styles.css
terms.html
privacy.html
sitemap.xml
404.html
README.md
SITE_UPDATE_NOTES.md
assets/steadybell-brand.png
assets/brand-options/logo-option-1.png
assets/brand-options/logo-option-2.png
assets/brand-options/logo-option-3.png
```

The existing contact endpoint and environment-variable setup were not changed.

## Contact-form email environment variables

In Vercel, keep the existing variables configured for the SteadyBell mailbox:

```text
SMTP_HOST=smtp.ionos.com
SMTP_PORT=587
SMTP_USER=hello@steadybellservices.com
SMTP_PASS=YOUR_IONOS_MAILBOX_PASSWORD
SMTP_FROM=hello@steadybellservices.com
CONTACT_TO=hello@steadybellservices.com
```

Never commit the actual mailbox password to GitHub.

## Current website assumptions

- Live coverage: Monday–Friday, 8 AM–5 PM Central
- Missed Call Rescue: $99/month, 50 minutes, $2.50/min overage
- Overflow 100: $199/month, 100 minutes, $2.50/min overage
- Overflow 200: $379/month, 200 minutes, $2.25/min overage
- Optional authorized outbound work: $55/hour, billed in 15-minute increments
- Standard $49 onboarding fee currently waived
- Standard usage billed in 30-second increments
- Unused minutes do not roll over
- First monthly payment is collected before activation
- Billing period begins on the actual go-live date
- Most accounts are expected to activate within 1–2 business days after payment and completed onboarding, but carrier/phone-system issues can extend setup

## Legal-page review

The included Terms and Privacy Policy are practical starting drafts based on the current SteadyBell workflow. They are **not a substitute for review by an Arkansas attorney**, especially before scaling into additional states, recording calls, handling regulated/sensitive information, hiring staff, or materially changing payment/cancellation practices.
