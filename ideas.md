# Remax Rose Bank — Design Direction

## Three visual approaches considered

| Theme Name | Very Brief Intro | Probability |
| --- | --- | --- |
| Precision Workshop | A cinematic, industrial-tech showroom where meticulous repair craft meets premium retail. It feels engineered rather than decorated. | 0.07 |
| Gallery of Glass | A restrained editorial retail space using warm paper tones, oversized product cutouts, and careful typography. It would make accessories feel collectible. | 0.04 |
| Electric Rose | A high-contrast, after-hours accessories boutique with jewel-tone color and glossy reflections. It is expressive and youth-forward without becoming neon cyberpunk. | 0.08 |

## Selected approach — Precision Workshop

### Design Movement

**Technical Futurism with Swiss editorial restraint.** The experience draws on precision instruments, device internals, and premium camera packaging rather than generic technology aesthetics.

### Core Principles

1. **Repair as a visible craft:** Fine diagnostic grids, calibration marks, and measured labels give the service confidence and technical credibility.
2. **Cinematic clarity:** Large device imagery, deliberate contrast, and deep near-black surfaces create visual drama without compromising readability.
3. **Asymmetric movement:** Content travels on an offset, editorial spine rather than a collection of centered cards.
4. **Tactile control:** Buttons, chips, and icon controls react with fast physical feedback, while scroll entrances remain restrained and purposeful.

### Color Philosophy

The signature dark mode is **graphite-black and cloud-grey**, echoing machined handset bodies and repair benches. A precisely rationed **Rose Signal** red cuts through the neutral field to identify actions, status, and repair routes; it adds human warmth without a bright marketing sheen. Light mode becomes a warm off-white workshop paper with ink-black type and the same Rose Signal accent, retaining the brand personality in daylight.

### Layout Paradigm

The homepage follows a **diagnostic timeline**: a high-impact hero with a floating device specimen leads into an off-axis service ledger, then a horizontal accessories filmstrip, a dark repair-care band, and a direct location module. Sections are divided by thin rule lines, cropped number markers, and purposeful white space—not conventional centered grids.

### Signature Elements

1. **The Rose Core:** A translucent, red-tinted 3D orb nested in a device-frame system—an abstract visual for restored connection.
2. **Calibration marks:** Hairline measurement ticks and micro-labels appear beside headings, product clusters, and service milestones.
3. **The Repair Ribbon:** A scrolling, monospaced ribbon of repair states that appears between major portions of the page.

### Interaction Philosophy

The interface should feel like calibrated equipment: controls slightly depress on activation, service cards tilt only a few degrees under pointer movement, and the 3D hero follows the cursor with a low-amplitude parallax. Every key link remains clear and keyboard accessible; decoration never obstructs a primary task.

### Animation

Hero typography settles in with staggered opacity and 10–16px upward translation, while the Rose Core executes a slow orbital rotation. Scroll reveals use 450–650ms strong ease-out transforms. The repair ribbon moves steadily as a supporting texture. Buttons react in 120–160ms, and tiles use 180–240ms transforms. The experience must respect `prefers-reduced-motion`, replacing all nonessential motion with static composition.

### Typography System

**Space Grotesk** is the primary display and interface face, using bold compact headlines and sharp, technical punctuation. **DM Mono** carries service labels, metadata, repair statuses, and numerical detail. Headlines use tight tracking, while body copy is open and calm with a generous line height. No default sans-serif styling is used as a substitute for hierarchy.

### Brand Essence

**Remax Rose Bank restores the devices people rely on and equips them for every day at Rosebank Mall, Johannesburg.**

**Personality:** precise, reassuring, contemporary.

### Brand Voice

The voice is direct, capable, and quietly confident. Headlines focus on restoration and readiness; CTAs name the outcome rather than using generic marketing language.

> “Your device, back in rhythm.”

> “Bring the damage. Leave with momentum.”

### Wordmark & Logo

The wordmark uses a custom all-caps construction where the inner counters of the two **R** letters form a paired camera-lens motif. The standalone mark is a red rose-petal aperture split by a crisp lightning-like repair seam, contained within a rounded-square device outline. The logo is symbol-first and has no text inside the graphic.

### Signature Brand Color

**Rose Signal — #E83E48.**

## Style Decisions

- The site follows the visitor’s operating-system light/dark preference by default and offers a visible, accessible manual override.
- Hero and visual support use custom generated imagery and 3D CSS forms rather than stock-looking placeholders.
- Animations are cinematic but efficient: opacity and transforms only, plus a reduced-motion fallback.
- Space Grotesk leads all display hierarchy. Any expressive treatment is limited to a restrained Rose Signal color change rather than a dominant editorial serif voice.
- Rose Signal remains an action, status, numeral, and calibration color. Large red planes are avoided outside tightly defined brand moments.
- Each major section must visibly extend the diagnostic system through micro-labels, calibration ticks, cropped numbering, fine rules, or ledger-like structure.
