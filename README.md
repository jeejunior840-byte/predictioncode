# PredictionCode.com

A Next.js starter application for a transparent Mines probability simulator. It includes a responsive homepage, random 5x5 simulator, registration/login foundations, Prisma schema, admin overview, and a Paystack server-side payment initialization/webhook foundation.

## Important product limitation

This is a starter codebase, not a fully audited production gambling product. The simulator generates random cell selections and theoretical probability only. It does not predict real casino outcomes or access hidden game state. No prediction accuracy or winnings are promised.

## Requirements

- Node.js 20+
- PostgreSQL database
- npm
- Vercel account for deployment

## Local installation

1. Extract the ZIP.
2. Open the project folder in VS Code or a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Fill in `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD`.
6. Run `npx prisma generate`.
7. Run `npx prisma db push`.
8. Run `npm run db:seed` to create the first admin account.
9. Run `npm run dev` and open http://localhost:3000.

## Deploy to Vercel

1. Create a GitHub repository and upload this project.
2. In Vercel choose **Add New → Project**, import the repository.
3. Add the same environment variables in Project Settings → Environment Variables.
4. Set `NEXTAUTH_URL` to the deployed HTTPS URL.
5. Set `PAYSTACK_CALLBACK_URL` to your deployed callback URL if payments have been approved and configured.
6. Deploy.
7. Run database migrations/push against the production database from a trusted local environment: `npx prisma db push`.

## Payment setup — do not skip

- Create and verify a Paystack merchant account that supports the desired Ghana Mobile Money collection method.
- Confirm the merchant settlement bank/mobile-money details directly with Paystack. The display name and phone in the UI do not configure settlement.
- Add the secret key only to server environment variables in Vercel. Never use a `NEXT_PUBLIC_` variable for a secret.
- Configure the Paystack webhook URL as `https://YOUR-DOMAIN/api/payments/webhook`.
- Test with provider test credentials first, then complete live-account approval.
- The webhook verifies the signature and then independently verifies the transaction before crediting tokens.
- The current sample package values are examples and should be reviewed and configured by an authorized admin before sales.
- Payment callback page, refunds, disputes, full receipts, reconciliation, and extensive webhook replay tests still need implementation before launch.

## Authentication notes

Credentials authentication and optional Google provider are included. Google OAuth requires creating OAuth credentials and setting the authorized redirect URI to `https://YOUR-DOMAIN/api/auth/callback/google`. Add a password-reset email provider and account recovery flow before public production use.

## Security and production checklist

- Use strong unique secrets and HTTPS.
- Add rate limiting/WAF protection to registration, login and payment endpoints.
- Add email verification and password reset.
- Add account suspension checks to all protected server actions.
- Add full admin user/package/transaction management with audit trails.
- Add CSRF/origin policy and security monitoring.
- Review privacy policy, terms, responsible-use notices and applicable Ghana legal requirements.
- Have payment and security code reviewed before accepting real money.
- Never request a user's MoMo PIN, OTP, casino password or wallet seed phrase.

## Routes

- `/` Homepage
- `/simulator` Mines simulator
- `/register` Registration
- `/login` Login
- `/account` Account dashboard
- `/pricing` Token packages
- `/admin` Admin overview
- `/api/register` Registration API
- `/api/predictions` Randomized simulation API
- `/api/payments/initialize` Paystack initialization
- `/api/payments/webhook` Verified webhook
- `/api/admin/overview` Admin-only metrics
