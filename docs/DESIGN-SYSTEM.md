# SAAL & SILT — Design System & Brand Identity

## 1. Brand Concept
**SAAL & SILT — A Chitwan Wilderness Retreat**
Named for the two defining elements of Nepal's Inner Terai:
- **Saal (*Shorea robusta*):** The towering subtropical deciduous forest canopy that shelters Chitwan's trails and provides warm regional timber.
- **Silt:** The mineral-rich alluvial earth deposited each monsoon by the Rapti and Narayani rivers, shaping floodplains, reed beds, and Tharu mud-plaster homes.

---

## 2. Color System (Terai Material Palette)

| Token | Hex | Role |
|---|---|---|
| `--color-chalk` | `#F1EBDD` | Primary warm paper / lime-washed mud canvas |
| `--color-chalk-soft` | `#F7F3EA` | Elevated card & field-note surface |
| `--color-forest` | `#203B30` | Deep Sal canopy anchor sections, primary ink on chalk |
| `--color-reed` | `#A3A56F` | Dry elephant grass & wetland reed secondary tone |
| `--color-terracotta` | `#B96443` | Sun-baked clay / *mokha* pigment primary accent & active markers |
| `--color-river` | `#789795` | Rapti & Narayani silt-blue mist accent & river chapter ground |
| `--color-sand` | `#D6C5A7` | Sunlit riverbank sand & warm linen surface |
| `--color-earth` | `#292A21` | Strategic dark soil ground (Experiences stage & After Dark chapter) |

---

## 3. Typography System
Maximum two font families:
1. **Primary Display & UI — `Space Grotesk`** (`--font-display`)
   - Used for monumental display headlines (`THE WILD MOVES AT ITS OWN PACE.`), section indices, coordinates, metadata labels, navigation, and body prose.
   - Tight display tracking (`-0.025em`) with confident line-height (`0.98–1.08`).
2. **Editorial Accent — `Instrument Serif`** (`--font-editorial`)
   - Used sparingly in italic or regular for poetic phrase highlights, pull quotations, Latin species names (*Rhinoceros unicornis*, *Shorea robusta*), and time-of-day field captions.

---

## 4. Graphic Language & Wordmark
- **Wordmark:** Typographic lockup `SAAL & SILT` set in tight uppercase `Space Grotesk` with a custom slender curved river-bend ampersand (`&`) and optional `27°32'N · CHITWAN` coordinate sub-label. No circular leaf badges or giant footer watermarks.
- **Field Markers & Topographic Contours:** Minimal river-meander contour hairlines, section indices (`01 / THE LANDSCAPE`), vertical rotated edge labels (`CHITWAN TERAI · UNESCO SITE 284`), and rectangular field-plate frames (`rounded-none` / `rounded-[2px]`).

---

## 5. Animation & Scroll Choreography
- **Scroll Engine:** Single global `Lenis` instance driven by `gsap.ticker` with `ScrollTrigger.update` (`lagSmoothing(0)`).
- **Hero:** Official Animata `ApertureReveal` operating strictly as a **cinematic expanding shutter mask** on the Chitwan landscape photograph—completely separate from the headline typography.
- **Dynamic Text:** Official `@animate-ui/react/primitives/texts/swapping` (`FOREST.`, `RIVER.`, `WILDERNESS.`, `STILLNESS.`).
- **Headings:** Official Animata `SoftBlurIn` specification (viewport-triggered once per heading).
- **Storytelling Statement:** Official Skiper UI #31 `TextScroll` (character scroll progress with perspective & `rotateX`).
- **Gallery:** Official Skiper UI #30 `OliverParallax` (3 opposing-speed vertical columns, 9 unique Chitwan documentary photos, zero repetition, full lightbox).
- **Buttons & Clicks:** Official Animate UI `LiquidButton` and `Click` (restrained terracotta/chalk ring).
- **Page Transitions:** Official Animate UI `PageTransition` (`effect="wipe"`) with graceful fallback.
