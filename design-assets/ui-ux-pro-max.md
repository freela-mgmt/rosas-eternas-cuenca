# Binding visual direction — layered botanical redesign

Reference reused: dribbble-24947930-flower-shop; snapshot in art-direction.json.
Command: `python3 .github/skills/ui-ux-pro-max/scripts/search.py 'florist preserved flowers layered composition' --design-system -f markdown`.
Raw response: ui-ux-pro-max-output.md. All defined visual selections are adopted, not aesthetically reselected.

| Field | Tool selection | Implementation | Status |
| --- | --- | --- | --- |
| Style | Organic Biophilic; nature, organic rounded forms, natural shadows | Organic framing, real rose photographs/cutout, rounded panels and natural shadow token | adopted |
| Primary | #15803D; on-primary #FFFFFF | exact theme tokens | adopted |
| Secondary | #22C55E; on-secondary #0F172A | exact theme tokens | adopted |
| Accent/CTA | #EC4899; on-accent #000000 | exact theme tokens | adopted |
| Background/foreground | #F0FDF4 / #14532D | exact tokens; foreground-colored inverse hero with light text | adopted |
| Card / foreground | #FFFFFF / #14532D | exact theme tokens | adopted |
| Muted / foreground | #E8F0F1 / #475569 | exact theme tokens | adopted |
| Border/ring | #BBF7D0 / #15803D | exact tokens with inverse focus on dark surfaces | adopted |
| Heading font | Inter | Local Inter400–800; Inter headings | adopted |
| Body font | Playfair Display | Local Playfair Display400/500 plus italic400 | adopted |
| Radius |16–24px and organic variations |24px panel token; organic frame/portrait arch from explicit reference | adopted |
| Conversion pattern | Three-step funnel, progressive disclosure, CTAs | Discover offer → location/decision information → direct contact; preserve existing recipe sections | adopted |
| Step colors red/orange/green | Qualitative problem/solution marketing example without matching role tokens | Do not invent a customer problem or add unrelated colors. Use the returned exact palette/CTA roles and real content in existing flow | required_exception: explicit content/composition requirements |
| Flowing SVG shapes | Organic decorative forms | CSS frame/background forms only; photographic assets for flowers | required_exception: user's no coded SVG imagery rule |
| Motion values | Hover150–300ms; reduced motion; no exact entrance sequence |240ms pointer hover,100/160ms pointer press; finite650ms photographic hero reveal and360ms decorative letter entries | ai_completion for unspecified entrance sequence |

Photographic composition comes from the explicitly selected saved reference; its original green/lime colors and font appearance do not override the tool palette or fonts. No existing-client logo or product images are invented. Body/font selections are intentionally retained even though the prior site used Georgia/Arial. No store checkout or backend is added.

Local font weights, exact spacing and focal crop are implementation details completed where the tool did not specify them. UI/UX Pro Max supports light/dark for this style; inverse dark hero uses its existing foreground token, with its background/white tokens for text. No unrecorded palette choice.

Measured accessibility correction: delivery route link in primary#15803D on muted#E8F0F1 measured4.33:1 at12px. It now uses the existing foreground#14532D token on that surface. Palette values remain unchanged; only the text role is corrected.

## Original media refresh — 2026-12-04

Reran the same query: florist preserved flowers layered composition. Returned exact values match the adopted system; all tokens/fonts retained. New media controls use existing tokens. Original brand photo frame replaces the stock cutout without altering the photographed product.
