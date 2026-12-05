# Original-media motion review

| Before | After | Why |
| --- | --- | --- |
| Hero photograph enters from opacity 0 | Original photograph stays at opacity 1 while retaining the finite transform settle | Own product remains visible from first paint |
| Mobile hero minimum 3.25rem produces a third title line | Theme minimum 2.65rem; desktop clamp preserved | Keeps the real photograph closer to the first mobile viewport without changing selected fonts/colors |
| Stock category pictures and no social-media exploration | Corresponding brand photos, native manual photo/video rails | Makes the business work inspectable without artificial decorative motion |
| Multiple videos could compete | Native user-started controls; pause competing/offscreen players | Playback remains under visitor control |

## Verdict

Approve. Final theme inspection after clearing a stale local CSS build cache confirmed the mobile headline at 42.4px, hero photograph opacity 1 from first paint and no horizontal overflow. The shared theme changes are included in this release. Direct Chromium inspection at 375/768/1024/1440 found no horizontal overflow. All 16 image uses decoded successfully. Pointer rail movement and immediate arrow-key navigation were observed. Two video files played at 480px/15s; selecting the second paused the first; leaving the video section paused playback. No page errors or failed requests. Reduced motion produced zero running animations and hero opacity 1. The files are clearly labelled silent visual excerpts, with text descriptions and full original source links.

Only transform/opacity enter; existing native gesture/scroll behavior stays interruptible. No auto-advance, loops, animated prices/FAQ, or new motion library. Build/export passed. Tests, lint, coverage and Storybook remain disabled. Final docs/build and published Lighthouse are recorded in the research handoff. Evidence: research/rosas-eternas-cuenca/sources/real-media-browser-review.txt.

## Catalogue extension and hero restoration — December 5, 2026

| Before | After | Why |
| --- | --- | --- |
| The hero used a different brand photograph | User-selected bouquet restored in the hero only; the existing 650ms transform settle and opacity 1 remain | Honors the requested composition without changing the other original-media sections |
| Newly introduced catalogue controls had plain press states | Shared PressButton and header CTA use .97 pointer press at 100ms / release at 160ms, strong ease-out | Consistent feedback with the existing interface; focus-visible and reduced-motion guards prevent keyboard movement |
| Loading more by keyboard left focus after the newly inserted products | Immediate focus on the first newly added product; keyboard reset returns to search | Keeps the additional products reachable in their reading order without an animated focus jump |
| Repeated product inspection could invite decorative transitions | Photo selection, search, sorting and filters remain immediate | Visitors can compare photos and prices without waiting; all photos remain under their control |

**Approve.** Direct Chromium inspection of the final export verified all 139 unique products through load-more navigation, the complete ROSAS filter (30 products), accent-insensitive search, price sorting, empty/reset behavior and immediate keyboard focus on product 13 after loading the next group. Product-card hover reaches matrix(1.02,0,0,1.02,0,0) on a fine pointer and becomes none under reduced motion. No horizontal overflow at 375/768/1024/1440. The restored hero stays at opacity 1; reduced motion leaves zero running animations. An emulated mobile browser at 360px reports coarse pointer and hover:none; tapping photos changes the selected image with no overflow. A ten-photo product gallery was inspected on mobile and desktop, including the last photograph. No page errors were observed.

Prices and reading content stay still. Source galleries and static exports reconcile to 139 product pages and 882 decoded responsive image files (453 published image occurrences, 441 distinct original photos). Existing Instagram rails/video behavior is preserved. Web/docs build passed; tests, lint, coverage and Storybook remain disabled. Lighthouse is measured separately against the saved mobile baseline.

Evidence: local research `catalogue-final-browser-review.json`, `catalogue-product-browser-review.json` and `catalogue-export-reconciliation.json`. Relevant implementation: `apps/web/src/components/product-catalogue.tsx` (keyboard focus and immediate controls), `product-gallery.tsx` (photo selection), `product-card.tsx` (fine-pointer hover) and `packages/design-system/index.tsx` (press feedback).
