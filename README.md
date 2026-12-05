# Rosas Eternas Cuenca

Independent Spanish-language T0 website preview using the local `floricultura/v2` section recipe and saved **Botânica em camadas** art direction. The website includes actual Instagram photographs/video excerpts and a dated WhatsApp product catalogue with search, collection filters, published USD prices, product descriptions and individual photo galleries. Queries and orders use the business's real WhatsApp links.

- Preview: https://freela-mgmt.github.io/rosas-eternas-cuenca/
- Catalogue: https://freela-mgmt.github.io/rosas-eternas-cuenca/catalogo/
- Documentation: https://freela-mgmt.github.io/rosas-eternas-cuenca/docs/
- Build: `pnpm install --frozen-lockfile && pnpm changelog && pnpm build`
- Develop: `pnpm dev`

CMS JSON lives in `apps/web/content/es-EC/site.json` and `catalogue.json`. The existing ContentFactory and JSON CMS adapter validate product identities, collection references, media and prices at build time. Config/CMS provider shift keys remain explicit and unsupported values fail fast. Product routes are generated during static export; search, filters and photo selection run locally in the browser. No checkout, payment processing, data collection or backend is included. The catalogue is a snapshot dated December 5, 2026, with current availability and final conditions confirmed by the business.

The binding UI/UX Pro Max green/pink palette and Inter/Playfair Display pairing are preserved in `design-assets/` and `packages/config-tailwind`. Shared accessible controls live in `packages/design-system`. At the user's request, the previously approved photographic bouquet cutout is restored **only in the hero**. It is explicitly illustrative, from licensed Pexels photography with its background removed; other current photographs remain the business's actual Instagram/catalogue media. Media manifests record sources, integrity and processing. Brand media rights remain `[TBD - license]`, with attribution and an owner-authorization notice in this independent preview.

The public source repository and noindex GitHub Pages preview remain under `freela-mgmt`. Automated tests, lint, coverage and Storybook are disabled; build/export, direct responsive/functionality/motion review and Lighthouse comparison remain active. Firebase needs a separate final-release request. Raw research, authenticated browser state and outreach records remain outside this repository. This update sends no business messages.
