# Dizayn — design system and UX lessons

## Look (chosen by the owner)

Always-dark design in the colours of the app icon: navy background, header with violet and cyan glows and a cyan → violet line, violet buttons and active items, cyan/sky for progress and statistics, green = correct, rose = wrong, amber = partial. Fonts: Unbounded (headings, numbers), Manrope (text), Charis SIL (IPA). Key tokens: bg `#0F1426`, surface `#171D33`, band `#0B1020`, cyan `#22D3EE`, violet `#8B5CF6`, accent `#8B7EF0`, good `#22C55E`, bad `#F43F5E`, warning `#F59E0B`; text on status colours uses lighter "-ink" shades for readability. Full token list: `ingliz-ilova` → `references/dizayn.md` and `:root` in `shablon/manba/sahifa.html`.

Icon: dark square, 270° gauge ring from cyan to violet with a glowing dot, big number ("4000") and level ("B2") — `shablon/manba/ikonka.py`.

## How design decisions were made

1. First a lapis-blue light design; the owner asked for a brighter header and a softer inside.
2. Three samples were shown as screenshots (A violet, B sky, C emerald) without changing the app.
3. The owner gave a premium purple/sky palette; it was applied.
4. The owner then asked to see the app in the icon's colours; of the dark/light icon-colour samples they chose the dark one — current design.
Lesson: for visual changes, show side-by-side phone screenshots first; apply when the owner chooses or gives a precise spec.

## UX lessons from the owner's feedback

- Phone first (390 px): everything must fit; the 7 tabs just fit; long instructions are one collapsible line ("? Qanday bajariladi: …").
- Buttons must always react: a disabled "Tekshirish" confused the owner — keep it active and explain what to do.
- Always give a way back ("‹ Oldingi gap", "‹ Orqaga").
- Show progress and results immediately (✓ / ✗ / % counters, rating, history chart).
- Settings live behind a ⚙️ button, not on the home page.
- Avoid glyphs missing from the fonts (◐ showed as ‹; use ½).
- Updates must reach the installed app by themselves.
