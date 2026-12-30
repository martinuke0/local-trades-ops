# Local Trades Ops

Practical, easy-to-deploy job management system for independent tradespeople (plumbers, HVAC techs, electricians, garage door techs) in high-demand US markets.

## Why this exists

US has chronic shortage of skilled trades:
- ~500k+ unfilled construction/trade jobs
- Homeowners struggle to book reliable pros (46% report difficulty)
- High opportunity in NJ (top search demand), MI, PA, GA, FL, Northeast (old housing stock), Sun Belt growth areas.
- Many independents still use paper/phone. This gives them a clean digital ops layer + booking.

**Business model**: SaaS subscription ($29-99/mo per user) or free core + paid leads/premium features. Or white-label for local networks.

## Tech (KISS, enterprise-grade clean)

- Next.js 14 App Router + TypeScript
- Tailwind CSS
- In-memory store for MVP (swap for Prisma + Postgres / Supabase in 1 hour)
- Deployable to Vercel in one click
- No over-engineering. Practical forms, lists, status updates.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

1. Push to GitHub (done)
2. Import repo on Vercel
3. Add env vars if you add DB/auth later
4. Domain + Stripe when ready

## Action plan to profit (practical)

1. **Pick geo**: Start in one underserved metro (e.g. New Brunswick NJ, Rochester NY, Atlanta suburbs, Michigan cities). Validate with 10 local independents.
2. **Onboard supply first**: Offer free for 90 days to 20 plumbers/HVAC. Get them real jobs via local Facebook groups, Nextdoor, Google Business.
3. **Demand side**: Simple public booking page. SEO for "plumber near me [city]", garage door repair, AC repair (high search, low competition in many towns).
4. **Monetize**: 
   - Monthly SaaS after free period
   - Take 5-10% on booked jobs or sell premium leads
   - Add insurance/verification badge for trust
5. **Scale**: Replicate template to next city. Add mobile-friendly PWA. Integrate Stripe + simple calendar.
6. **Legal**: Note licensing is state-specific. Platform is tools, not the service provider. Advise users on local regs.

## Features in MVP

- Job list + status (pending / scheduled / in progress / done)
- Add/edit jobs and customers
- Simple dashboard stats
- Public request form (leads)
- Clean, reusable components

## Next steps for production

- Auth (NextAuth or Clerk)
- Real DB (Prisma + Neon/Supabase)
- Calendar/availability
- Payments (Stripe)
- SMS/email notifications (Twilio/Resend)
- Map view for routes

Built to solve real problems without fluff. Fork, customize, ship.

