# Motion and composition review — layered botanical redesign

Reviewed using review-animations and STANDARDS.md, with animate/choreograph for the finite first-visit sequence. Reference image demonstrates layout, not an animation implementation.

| Before / candidate | After / decision | Why |
| --- | --- | --- |
| Prior flat split hero | Photographic alpha cutout, six decorative type planes and framing | Depth exists in the static composition, independently of motion |
| Potential endlessly floating flowers | Finite650ms cutout entry,360ms letters with40ms stagger | Rare first-view explanation; no perpetual distraction |
| SVG dome and flower product stand-ins | Licensed photographic categories including real glass dome | Follows explicit media rule; not a motion trick |
| Native FAQ / category filters | Remain instant | Keyboard, repeated consultation and reading need immediate access |
| Generic press response |100ms press,160ms release; focus-visible excludes scale | Deliberate pointer feedback, not keyboard movement |
| All-device hover | Fine-pointer hover only and reduced-motion suppression | Avoid sticky hover on touch |
| Small secondary green text on dark background | Use existing light border/surface text token for small labels | Contrast correction without introducing a new palette |

Browser: desktop1440px and mobile390px, filter3→1→3, FAQ open, all lazy images decoded after scrolling, local Inter/Playfair fonts loaded, correct WhatsApp href, no horizontal overflow. Reduced-motion emulation: zero running animations. Hero text/CTA are SSR-visible and not sequenced behind image animation. Initial mobile composition compacted so the photographic focus appears earlier.

No animated prices/counters, scroll hijacking or runtime backend. No tests/lint/coverage/Storybook suites enabled. Final live verification and Lighthouse follow the release record outside this public source tree.

Additional768px viewport inspection found a4px horizontal spill from the rotated location frame. Its tilt is now desktop-only; the static frame remains on tablet/mobile. Recheck all four specified widths after rebuild.

After rebuild,375/768/1024/1440px checks all confirmed no horizontal overflow.
