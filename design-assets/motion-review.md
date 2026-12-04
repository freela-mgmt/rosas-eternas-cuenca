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
