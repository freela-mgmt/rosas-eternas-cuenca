# Original-media motion opportunities

| # | Location | Today | Purpose | Frequency | Suggested motion |
| --- | --- | --- | --- | --- | --- |
| 1 | packages/design-system/media-rail.tsx | Photo and video sets exceed viewport | Spatial consistency | Occasional | Native touch scroll/snap; browser-managed smooth pointer movement, instant keyboard/reduced-motion navigation; no custom per-frame drag state |
| 2 | apps/web/src/components/botanical-scene.tsx | First-visit photograph in the retained layered composition | Explanation | Rare | Keep existing 650ms ease-out settle using transform only and opacity 1 from first paint; no delayed CTA |
| 3 | apps/web/src/components/video-gallery.tsx | Five independent players | State indication | User initiated | Playback controls are native and immediate; stop competing/offscreen player, no transition or autoplay |

Rejected: auto-advancing photo/video rail (reading and choice interrupted), autoplay with audio (unrequested), moving prices/filters (functional data), staggered player children (competing motion), background 3D (no requirement in the reference). No motion library is needed.

The highest-value change is manual exploration of real products and videos. Retained organic theme and existing hover/press tokens provide cohesion. Implementation uses animate guidance and the browser native gesture model.

## Catalogue extension — 2026-12-05

| # | Location | Today | Purpose | Frequency | Suggested motion |
| --- | --- | --- | --- | --- | --- |
| 1 | packages/design-system/index.tsx | New catalogue controls need consistent press feedback | Feedback | Occasional | Reuse 100ms .97 pointer press / 160ms release with cubic-bezier(0.23,1,0.32,1), reduced-motion and focus-visible guards |
| 2 | apps/web/src/components/product-card.tsx | Real product photographs act as navigation | Feedback | Tens per visit | Retain existing 1.02 scale / 240ms strong ease-out, fine pointer only; no image opacity change |

Rejected after checking frequency, purpose, budget and function: staggered filtered results (slows repeated comparison), crossfading product photos (delays inspection), animated prices (functional information), route transitions (delay navigation) and automatic photo rotation (interrupts choice). All first-visit hero/Instagram motion is preserved rather than multiplied over the product grid.
