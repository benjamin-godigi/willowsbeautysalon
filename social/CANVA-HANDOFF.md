# Willows Beauty Salon — Canva Handoff Kit & Brand Sheet

## 1. Brand Colour Palette

| Name | Hex | Usage |
| --- | --- | --- |
| Blush White (Primary Ground) | `#FBF5F2` | Main page & light social template background |
| Soft Blush | `#F4E4DF` | Arched cards, secondary panels, gentle tint |
| Deep Plum (Wordmark & Ink) | `#4A1838` | Brand name, primary headings, high-contrast buttons |
| Eyeliner Pink | `#C73E6B` | Primary buttons, active accents, heart flourishes |
| Swoosh Rose | `#E46B92` | Decorative eyelash/eyeliner curves only |
| Deep Emerald | `#143C33` | Dark feature cards, footer, house-call templates |
| Warm Sand | `#DEC7A8` | Subtle accents & highlights on dark emerald |
| Polish Red | `#BA2D36` | Sparingly on nail-polish drops & accent marks |
| Leaf Green | `#3F684C` | Willow-leaf botanical line art |
| Amber Gold | `#C88A36` | Hair price-list card warmth |

## 2. Fonts

| Role | Canva Font | Weight |
| --- | --- | --- |
| Wordmark (Calligraphic) | Alex Brush (built into Canva) | 400 |
| Display & Prices (Editorial Serif) | Cormorant Garamond (built into Canva) | 600 / 400 Italic |
| Body & Labels (Humanist Sans) | Plus Jakarta Sans (built into Canva) | 400 / 500 / 600 |

## 3. Exact Canvas Sizes & Safe Zones

| Format | Dimensions | Safe Margin (Top / Right / Bottom / Left px) |
| --- | --- | --- |
| IG Feed Portrait | 1080 × 1350 px | 96 / 88 / 112 / 88 |
| IG Square / Carousel | 1080 × 1080 px | 88 / 88 / 88 / 88 |
| Story / Reel Cover / WA Status | 1080 × 1920 px | 250 / 84 / 280 / 84 |
| Facebook Post | 1200 × 630 px | 64 / 84 / 64 / 84 |
| Facebook Cover | 820 × 312 px | 36 / 72 / 36 / 72 |
| Profile Picture | 1080 × 1080 px | 180 / 180 / 180 / 180 |
| IG Highlight Cover | 1080 × 1920 px | 320 / 180 / 320 / 180 |

## 4. Named Text Slot Specs (Per Format)

> **Important Canva Note:** Always upload the **textless background PNG** from `social/exports/backgrounds/` and add native Canva text layers on top. Do **not** upload an SVG expecting Canva to preserve editable text boxes — Canva flattens or converts text paths.

### IG Feed Portrait (1080 × 1350)
- **slot_wordmark:** x=88, y=96, w=904, font=Alex Brush 82pt, align=left
- **slot_eyebrow:** x=88, y=184, w=904, font=Plus Jakarta Sans 22pt SemiBold, tracking=180, align=left
- **slot_headline:** x=88, y=310, w=904, font=Cormorant Garamond 66pt SemiBold, align=left
- **slot_body_or_menu:** x=88, y=430, w=904, font=Plus Jakarta Sans 32pt Regular / Cormorant Garamond 40pt prices (right-aligned)
- **slot_cta:** x=88, y=1190, w=904, font=Plus Jakarta Sans 26pt SemiBold, align=left

### IG Square / Carousel (1080 × 1080)
- **slot_wordmark:** x=88, y=88, w=904, font=Alex Brush 74pt, align=left
- **slot_headline:** x=88, y=260, w=904, font=Cormorant Garamond 58pt SemiBold, align=left
- **slot_body:** x=88, y=365, w=904, font=Plus Jakarta Sans 30pt Regular
- **slot_cta:** x=88, y=940, w=904, font=Plus Jakarta Sans 24pt SemiBold

### Story / Reel Cover / WA Status (1080 × 1920)
- **slot_wordmark:** x=84, y=250, w=912, font=Alex Brush 84pt, align=center
- **slot_headline:** x=84, y=540, w=912, font=Cormorant Garamond 72pt SemiBold, align=center
- **slot_interactive_zone (Poll / Quiz / Slots):** x=84, y=760, w=912, h=580
- **slot_cta:** x=84, y=1560, w=912, font=Plus Jakarta Sans 28pt SemiBold, align=center

### Facebook Post (1200 × 630) & Cover (820 × 312)
- Keep all text inside safe margins (64px top/bottom, 84px sides on Post; 36px top/bottom, 72px sides on Cover) so mobile profile crop does not clip phone numbers.

## 5. Step-by-Step Guide to Turn Background PNGs into Editable Canva Templates
1. Create a new Canva design with the exact pixel dimensions above.
2. Upload the matching textless PNG from `social/exports/backgrounds/<template-id>.png`.
3. Right-click the image in Canva -> **Set image as background** (lock the layer).
4. Turn on **File -> Settings -> Show margins** and verify text stays inside the safe margins.
5. Add Canva text boxes matching the named slots above (`Alex Brush`, `Cormorant Garamond`, `Plus Jakarta Sans`).
6. For any post using sample reviews, placeholder photos, or sample slots, keep a clear **Sample** tag only while previewing, and remove it once real client photos/quotes replace the demo.

## 6. Asset Folder Structure
```
social/
  index.html
  template-renderer.html
  content-calendar.csv
  content-calendar.md
  reel-kit.md
  extras-copy.md
  CANVA-HANDOFF.md
  exports/
    backgrounds/   # Textless PNGs at exact pixel sizes
    examples/      # Example renders with sample copy
    highlights/    # 6 Highlight cover PNGs (1080x1920)
```
