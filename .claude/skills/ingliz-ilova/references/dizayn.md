# Dizayn — design system

## Current look: "Belgi rangi · qorongʻi" (chosen by the user)

The app is **always dark** (one theme, also when the phone is in light mode), in the colours of the app icon: navy background, a band with violet and cyan glows, a cyan → violet "ring" line, violet actions, cyan/sky statistics. There are no light/dark media queries any more — don't reintroduce a light theme unless the user asks.

Tokens (`:root` in `manba/sahifa.html`):

```
--bg #0F1426   --surface #171D33   --surface-2 #1E2540   --line #2A3150
--ink #E8EBF5  --muted #A1ABC2     --faint #6E7891
--band #0B1020 (header base)       --cyan #22D3EE  --violet #8B5CF6  --ring linear-gradient(90deg, #22D3EE, #8B5CF6)
--accent #8B7EF0 (buttons, active, links) --accent-hover #9D92F3 --accent-soft #29245A --accent-ink #FFFFFF
--sky #38BDF8 --teal #7DD3FC (text for statistics/chips) --teal-soft/--sky-soft #0B2A3F
--good #22C55E --good-soft #0F2E1C --good-ink #4ADE80      (correct)
--bad  #F43F5E --bad-soft  #3B1420 --bad-ink  #FB7185      (wrong)
--saffron #F59E0B --saffron-soft #3A2A0B --saffron-ink #FBBF24 (partial / warning)
--r 16px (card radius)  --shadow  --shadow-accent
fonts: Unbounded (display), Manrope (body), Charis SIL (IPA) — Google Fonts, SIL OFL
```

Rules of thumb:
- Status fills/borders use `--good/--bad/--saffron`; **text** uses the `-ink` variant (readability).
- Purple/violet = actions and brand; cyan/sky = progress and statistics; green/rose = right/wrong — keep this meaning consistent across all pages.
- Header: `.band` radial glows + `.band::after` 3 px ring line; "B2" in cyan; active tab underline cyan; ⚙️ `.gear` button at the right.
- Progress bars use `--ring`; the big "learned" number on Bosh uses gradient text.
- Cards: `--surface`, 1 px `--line`, radius 16, `--shadow`. Buttons radius 12; `.btn.primary` = accent + `--shadow-accent`.
- PWA colours: `manifest.webmanifest` theme `#0B1020`, background `#0F1426`; `ilova.js` meta theme-color and the install/update buttons match.

Reusable components: `.card`, `.btn(.primary|.ghost|.sm|.lg)`, `.chip(.teal|.blue|.saffron|.good|.mid|.low)`, `.seg` (segmented toggle), `.opt` (answer option, `.ok/.no/.dim/.sel`), `.livescore` (✓ ✗ % pills), `.lvlchip` + `.meterbar` (rating level), `.howto` (one-line collapsible instructions), `.ustoz/.agent` (avatar + speech bubble), `.verdict` (✓ ½ ✗ badges), `.tipbox`, `.formula`, `.steps`.

## Icon (`manba/ikonka.py`)

Dark navy square with violet/cyan glows, a 270° gauge ring from cyan to violet with a glowing end dot, "4000" (Unbounded 800) and "B2" in cyan. Change `NUMBER` / `LABEL` and run `python3 manba/ikonka.py` (Pillow; fonts cached in `.venv/fonts`). Phones refresh home-screen icons slowly (Chrome checks the manifest at most daily; iPhone only on reinstall) — tell the user.

## How the user likes design work

- When they say "namuna koʻrsat" / "toʻgʻridan-toʻgʻri oʻzgartirma": make mock-ups first. Technique that worked: serve the current build, inject a theme `<style>` **at the end of `<body>`** (the page's own `<style>` sits in the body, so a style added to `<head>` loses), screenshot Bosh and a test screen at 390 px for each option, and combine them side by side with Pillow with captions (A, B, C). Note that the page's own rules may win on specificity; check that the sample really shows the intended colours before sending.
- When they give a concrete spec ("bundey dizayn qil" + palette), apply it directly, then send light/dark screenshot sheets.
- Always check phone width (390 px): tab bar fit, wrapping labels, button rows.

## Design history

1. Lapis-blue "workbook" with gold accents (original).
2. Premium purple `#6C5CE7` / sky `#38BDF8` light design (user's palette spec).
3. Current: icon-coloured dark design (user picked "Belgi rangi · qorongʻi" from three samples).
