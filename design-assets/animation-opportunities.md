# Original-media motion opportunities

| # | Location | Today | Purpose | Frequency | Suggested motion |
| --- | --- | --- | --- | --- | --- |
| 1 | packages/design-system/media-rail.tsx | Photo and video sets exceed viewport | Spatial consistency | Occasional | Native touch scroll/snap; browser-managed smooth pointer movement, instant keyboard/reduced-motion navigation; no custom per-frame drag state |
| 2 | apps/web/src/components/botanical-scene.tsx | First-visit photograph in the retained layered composition | Explanation | Rare | Keep existing 650ms ease-out settle using transform only and opacity 1 from first paint; no delayed CTA |
| 3 | apps/web/src/components/video-gallery.tsx | Five independent players | State indication | User initiated | Playback controls are native and immediate; stop competing/offscreen player, no transition or autoplay |

Rejected: auto-advancing photo/video rail (reading and choice interrupted), autoplay with audio (unrequested), moving prices/filters (functional data), staggered player children (competing motion), background 3D (no requirement in the reference). No motion library is needed.

The highest-value change is manual exploration of real products and videos. Retained organic theme and existing hover/press tokens provide cohesion. Implementation uses animate guidance and the browser native gesture model.
