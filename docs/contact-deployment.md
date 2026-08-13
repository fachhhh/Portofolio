# Contact Delivery Deployment

The production contact form posts to the Vercel Function at `POST /api/contact`.

Configure these server-only variables in each Vercel environment that should send mail:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`
- `CONTACT_FROM_NAME` (optional)

`CONTACT_FROM_EMAIL` must belong to a sending domain verified in Resend. `CONTACT_TO_EMAIL` is the portfolio owner's inbox. The function sets the validated visitor address as `Reply-To`; it never uses the visitor address as `From`.

The endpoint provides schema and size validation, a honeypot, and provider idempotency. Resend rate-limit responses are handled safely. For stronger deployment-level abuse controls, configure a Vercel WAF rate-limit rule for `POST /api/contact`; no process-memory limiter is used because it would not be reliable across serverless instances.

After changing environment variables, redeploy the affected Vercel environment. Never prefix these variables with `VITE_`.
