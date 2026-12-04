# Rosas Eternas Cuenca

Independent Spanish-language T0 website preview built from the local `floricultura/v2` section recipe. No whole-site template was instantiated. Scope: editorial categories and verified direct contact links, without prices, cart, checkout, data collection or backend.

- Preview: https://freela-mgmt.github.io/rosas-eternas-cuenca/
- Documentation: https://freela-mgmt.github.io/rosas-eternas-cuenca/docs/
- Build: `pnpm install --frozen-lockfile && pnpm changelog && pnpm build`
- Develop: `pnpm dev`

JSON content: apps/web/content/es-EC/site.json. Recipe snapshot: design-assets/section-plan.json. Theme: packages/config-tailwind. Components: packages/design-system. Config and CMS ports use explicit providers and fail fast on unsupported keys. Media manifest records the illustrative Unsplash asset, license and hashes. The original client logo was not republished without rights verification.

Public-source repository for GitHub Pages preview under freela-mgmt. Preview is noindex. Storybook, automated tests, lint and coverage are disabled; basic browser checks and Lighthouse remain active. Firebase requires a separate final-release request. Raw research and outreach state remain outside this repository.

## Layered botanical redesign

The saved art direction `dribbble-24947930-flower-shop` is reused via design-assets/art-direction.json. It is separate from the floricultura/v2 content recipe. The exact UI/UX Pro Max green/pink palette and Inter/Playfair Display pairing are implemented; output and field decisions are preserved in design-assets. Licensed Pexels/Unsplash photographs replace all SVG product stand-ins; the transparent bouquet is an AI-assisted extraction of stock photography, explicitly illustrative. Font licenses are included locally. Previous presentation remains in Git history.
