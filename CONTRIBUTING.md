# Contributing to RUNEVA

Thank you for your interest in improving RUNEVA.

This repository contains RUNEVA customizations built on an MIT-licensed
open-source dashboard foundation. The upstream copyright and license notices
are preserved. See [ATTRIBUTION.md](./ATTRIBUTION.md) before redistributing
or adapting the project.

## Local development

Requirements: a supported Node.js version declared in `package.json`.

```bash
git clone https://github.com/VORNEX-01/runeva-dashboard.git
cd runeva-dashboard
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The dashboard works in standalone mode with sample data. To connect a live API
or authentication provider, configure the environment variables described in
`.env.example`. Never commit credentials or production secrets.

## Before submitting changes

Run the checks relevant to your changes:

```bash
npm run lint
npm run type-check
npm test
npm run build
```

For interface changes, verify both dark and light themes and check the
responsive layout at desktop and mobile widths.

## Pull requests

1. Create a focused branch from `main`.
2. Keep changes scoped and document meaningful behavior changes.
3. Ensure lint, type-check, tests and production build pass.
4. Include a clear summary and screenshots for significant UI changes.

## Licensing

The project retains its upstream MIT license and third-party notices.
Contributions to this repository are distributed under the repository's
applicable license. Preserve all existing copyright and attribution notices.
