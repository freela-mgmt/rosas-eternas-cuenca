# Motion review

Reviewed against review-animations and STANDARDS.md. Direct browser verification follows below.

| Before / candidate | After / decision | Why |
| --- | --- | --- |
| Recipe image hover on all devices | Fine-pointer hover only; reduced-motion static | Touch must not stick in hover |
| Native FAQ and category selection | Remain instantaneous | Keyboard and reading actions must not wait |
| Proposed delayed hero text | Rejected; text rendered immediately | LCP and direct contact remain accessible |
| Button press |100ms press /160ms release, focus-visible excludes scale | Deliberate pointer feedback without keyboard movement |
| Delivery emblem | Finite240ms opacity/8px, no hidden SSR content | One visual transition, no loops or repeated scroll effects |

No layout-property animation, motion library, automatic carousel or moving data. Reduced-motion prevents WAAPI entry and CSS movement. Static content remains complete without JavaScript.

Browser checks:390px/1440px, three-to-one category filter, FAQ opens, zero broken images, no horizontal overflow, confirmed WhatsApp target. Reduced-motion emulation showed zero running animations; noindex preserved. Accessible link names corrected to derive from visible text.
