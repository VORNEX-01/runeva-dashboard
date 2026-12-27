# RUNEVA

A business operations workspace for monitoring performance and managing
customers, orders, products, analytics and team access from one place.

## Product overview

RUNEVA is a responsive SaaS-style dashboard built on a mature open-source
foundation. It includes a dashboard overview, analytics, operational tables,
customer and product views, calendar, profile settings, role-based user
management, reusable UI components and authentication screens.

The default standalone experience uses sample data so the interface can be
explored without a backend. It is a frontend demonstration, not a live
business system: records, metrics and activity are not connected to a
production database.

## Technology

- React 19 and Next.js 16
- TypeScript
- Tailwind CSS 4
- Shadcn UI and Radix UI
- Recharts and TanStack Table
- Zustand
- next-intl
- Better Auth integration
- Vitest and React Testing Library

## Run locally

Requirements: a supported Node.js version as declared in `package.json`.

```bash
git clone https://github.com/VORNEX-01/runeva-dashboard.git
cd runeva-dashboard
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run type-check
npm run lint
npm test
npm run build
```

## Backend integration

The dashboard runs in standalone mode when no backend environment variables
are configured. To connect it to an API and enable authentication, configure
the variables documented in `.env.example` and follow the integration notes
in the relevant service modules.

Set `NEXT_PUBLIC_SITE_URL` to the final public domain before a production
build so social metadata uses the correct origin.

Do not enter production credentials into a public demo deployment. Use
deployment secrets for any private environment values.

## Licensing and attribution

This project retains the upstream MIT license. See [ATTRIBUTION.md](./ATTRIBUTION.md)
for the source project and adaptation note. The original `license` file and
third-party notices must remain in redistributed copies.
