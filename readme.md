# Human Hours — Design System

**Human Hours (휴먼아워스)** — 사람이 들인 시간, 사람이 서로에게 내어 준 시간. A lifestyle brand for relationships and anniversaries that combines the physicality of handwritten letters and calendars with interactive web experiences.

## Source
- *브랜드 및 서비스 통합 기획서 v1.2* (2026.11.28), pasted into chat. No Figma, codebase, logo or imagery was provided. Everything here is a first realisation of that brief; values marked "제안" in the brief (colours) are used as-is.

## Products
| Product | Medium | Role |
|---|---|---|
| Calendar | offline | Front = month, back = letter paper (12 sheets → 12 letters) |
| Letter | on/offline | Write → preview → link |
| Moment | online 3D | Cake whose candles you blow out (mic or tap) → card flips → letter |
| Room | online 3D | Optional explorable space (Quiet / Celebration / Memory / Milestone) |
| Board | online | Finale scene: big congratulation, names, key message |
| Archive | later | Yearly record |

Surfaces covered as UI kits: **Website** (integrated landing), **Receive** (recipient flow), **Create** (sender flow).

---

## CONTENT FUNDAMENTALS
- **Language:** Korean first; English used for product names (Calendar, Moment, Room), section eyebrows and short taglines ("Made of time.").
- **Tone:** plain observation and clear verbs. No exaggeration, no preaching, no stacked adjectives. Warm but restrained — "과한 감정 표현 없이도 즐겁게".
- **Address:** speaks to the reader as 당신 / implicit you, polite 해요체 in UI ("열어 보세요", "괜찮아요"); headlines may use 합니다체 ("우리에게는 기념할 날이 많습니다.") or drop the verb ("소원을 빌고, 후—.").
- **Shape:** short headlines, often two beats separated by a comma; one idea per scene. Question hero: "모든 게 쉬워진 세상에서, 무엇이 귀해질까요?"
- **Imperatives** are gentle triplets: "고르고, 쓰고, 전하세요."
- **Reassure, don't pressure:** "한 줄이어도, 직접 쓴 마음." / "비워 두어도 괜찮아요." / "녹음 파일은 저장하지 않아요."
- **Never:** scores, rankings, urgency ("지금 바로!"), price-as-love, exclamation stacks, emoji. Don't call it a birthday service — birthday is the first occasion, not the brand.
- **CTAs** are verbs: 기념일 만들기 (primary), 미리 체험하기 (secondary), 편지 읽기, 공간 둘러보기, 나중에 보기.
- **Not-yet-built** features are labelled 준비 중 (Badge tone="soon").
- **Dates** are dotted: 2026.11.28.

## VISUAL FOUNDATIONS
Direction: **Editorial × Tactile Objects × Interactive Web** — a design-studio product page with exhibition-style interaction, not a game UI or kids' party.
- **Colour:** brand primary **brown `#4F2D2C`** and secondary **mint `#BFDCD4`**, taken from the logo. Brown = primary CTA (`accent`, mint text on brown), inverse surfaces (footer, Room section, Board). Mint = soft fills (`accent-soft` mint-100), brand surfaces, and the counterpart of brown in two-tone moments. Neutrals: ivory paper `#F5F3ED` page, charcoal `#262626` body ink, warm gray `#C5C2BA` lines. Material colours (kraft, wax, flame) only in objects. Room themes change scene colour and light, never type or buttons.
- **Type:** Pretendard Variable for everything UI (600 for headings, tight −0.025em tracking, 1.15 leading; body 16–18 at 1.7). Gowun Batang only inside letters. IBM Plex Mono for dates, section indices ("04 — MOMENT"), step numbers. `word-break: keep-all` globally for Korean.
- **Layout:** wide margins, editorial grid, max 1200px container, one subject per scene, 96–192px between sections. Sticky translucent header (64px).
- **Backgrounds:** flat paper; dark charcoal or Room colour for immersive scenes. No gradients except soft light glows in Room scenes and the faint paper gradient behind the cake. No patterns or textures beyond optional lined letter paper.
- **Imagery:** 3D still-lifes of paper, kraft, ceramic, wax, translucent glass; natural light, real shadows, warm. Until renders exist use `MediaPlaceholder` (hatched, labelled).
- **Corners:** paper and cards nearly square (2px); inputs 6px; choice tiles 10px; dialogs 16px; buttons, tags, toasts full pill.
- **Cards:** paper surface `#FBFAF6`, no border, warm soft shadow (`--shadow-paper`); hover lifts 2px to `--shadow-lift`. Selected tiles get a 1.5px charcoal inset ring + check.
- **Borders:** hairline rgba(38,38,38,.12) dividers; warm gray field borders; charcoal on focus.
- **Shadows:** warm brown-tinted (rgba(38,30,20)), three steps: paper, lift, object.
- **Motion:** `--ease-paper` cubic-bezier(.2,.7,.2,1) for UI; `--ease-turn` for the 1200ms card flip. Fades rise 8px. Flicker for candle flames, smoke when blown out. No bounces. Never hijack scroll. All durations go to 0 under `prefers-reduced-motion`.
- **Hover:** primary buttons darken to ink-0 / accent-strong; outline & ghost get a paper-2 / 6% ink fill; links underline 1px offset 3px.
- **Press:** scale(.98). No colour flash.
- **Transparency & blur:** only for the sticky header and glass controls over 3D scenes (16px blur, 55% white).
- **Focus:** 2px accent outline, 3px offset.

## ICONOGRAPHY
- No brand icon set exists. **Lucide** (via `lucide-static@0.460.0` on unpkg, rendered as CSS masks by the `Icon` component) is the substitute — outline, round caps, 2px stroke, which suits the restrained editorial tone. **Flagged substitution.**
- Icons are functional only: navigation, actions, form affordances (mail, cake, mic, link, copy, arrow-right, lightbulb, door-open). Never decorative clusters, never in headlines.
- No emoji. No unicode glyphs as icons (the em dash in "후—." is typography, not an icon).
- **Logo:** two hands circling each other (giving and receiving time) above a high-contrast serif "Human Hours" wordmark. Files in `assets/` (transparent PNG, cropped from the supplied artwork): `logo-*` (stacked lockup), `symbol-*` (hands only), `wordmark-*` (type only), each in `main` (two-tone brown + mint, for white/ivory), `brown` (light/mint backgrounds), `mint` (brown/dark backgrounds). Use the `Logo` / `Wordmark` components; never redraw or recolour. Originals in `uploads/`.

---

## Index
- `styles.css` — entry; imports `tokens/fonts.css, colors.css, typography.css, spacing.css, effects.css, base.css`
- `guidelines/` — foundation cards (Colors, Type, Spacing, Brand)
- `components/` — React primitives (below)
- `ui_kits/website/` — Home landing · `ui_kits/receive/` — recipient flow · `ui_kits/create/` — sender flow
- `thumbnail.html`, `SKILL.md`

## Components
- **core/** — Button, IconButton, Icon, Logo, Wordmark
- **forms/** — TextField, TextArea, Select, Checkbox, Radio, Switch, ChoiceCard
- **display/** — Badge, Tag, Tabs, StepIndicator, SectionHeader, ProductCard, MediaPlaceholder
- **feedback/** — Dialog, Toast, Tooltip
- **objects/** — LetterSheet, FlipCard, Candle, DateStamp

### Intentional additions
No source component library exists, so this is a standard set sized to the brief, plus brand objects:
- **Icon** — wrapper for the Lucide substitute.
- **Logo / Wordmark** — image wrappers for the official logo files (lockup, symbol, horizontal header logo).
- **MediaPlaceholder** — stand-in for 3D renders/photos.
- **ChoiceCard, StepIndicator, SectionHeader, ProductCard** — Create flow and editorial landing patterns.
- **LetterSheet, FlipCard, Candle, DateStamp** — the brand's core objects (letter, cake→letter flip, candles, dates).

## Fonts
Pretendard Variable (jsDelivr CDN), Gowun Batang and IBM Plex Mono (Google Fonts). Chosen by us — the brief specifies only "명료한 산세리프".
