# Motion plan

Applied Emil design engineering and ask-emil routing: native interactions, finite first-visit image reveal, CSS pointer feedback; animate skill for implementation. No motion dependency needed.

| Surface | Purpose | Trigger / frequency | Properties / timing | Mobile / reduced motion |
| --- | --- | --- | --- | --- |
| Hero | Immediate comprehension | Initial visit | Text and CTA static, no delayed entrance | Same |
| Category images | Feedback / continuity | Fine-pointer hover | Transform scale up to 1.02, 240ms strong ease-out | Static on touch and reduced motion |
| Buttons | Feedback | Pointer/touch press | Scale .97 in 100ms, release160ms, cubic-bezier(.23,1,.32,1) | No keyboard scale; no motion in reduced mode |
| Delivery emblem | Prevent abrupt visual change | One intersection per mount | 8px/opacity,240ms strong ease-out; content never hidden until JS | Omitted with reduced motion |
| Filters / FAQ / rating / contact | Immediate access to functional information | Repeated | Instant filter and native details, static numbers | Identical; no autoplay or counters |

Only the image container reveals; text remains readable. No loops, video autoplay, scroll hijacking, smooth scrolling, parallax or animated prices. Source recipe motion is adapted to available content and accessibility.
