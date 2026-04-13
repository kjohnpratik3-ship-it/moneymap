# Design Brief

## Direction

Clarity Finance — A refined personal finance app that transforms transaction data into visual clarity through intentional hierarchy and warm, trustworthy design.

## Tone

Contemporary minimalism with warmth — not corporate-cold, but confident and transparent, like a premium financial platform designed for human clarity.

## Differentiation

Dollar amounts are primary visual elements with dedicated spacing and hierarchy; warm amber accents on critical actions (save, confirm) create a sense of intent without noise.

## Color Palette

| Token      | OKLCH           | Role                           |
| ---------- | --------------- | ------------------------------ |
| background | 0.98 0.01 270   | Soft off-white with blue tint  |
| foreground | 0.2 0.02 250    | Deep blue-grey text            |
| card       | 1.0 0 0         | Pure white surfaces            |
| primary    | 0.45 0.12 253   | Teal-blue trust & navigation   |
| accent     | 0.68 0.2 50     | Warm amber for actions         |
| muted      | 0.92 0.02 0     | Cool grey secondary elements   |
| destructive| 0.55 0.22 25    | Warm red for destructive acts  |

## Typography

- Display: Figtree — Headers and section titles, bold weight for emphasis
- Body: General Sans — Body text, labels, transaction descriptions (open letterforms for number clarity)
- Scale: Hero 2rem bold, h2 1.5rem, label 0.875rem caps, body 1rem normal

## Elevation & Depth

Three-tier background stratification: header (sidebar) on 0.97 brightness, content cards on 1.0 white with soft grey borders, footer on 0.92 brightness with top border.

## Structural Zones

| Zone    | Background           | Border                    | Notes                                    |
| ------- | -------------------- | ------------------------- | ---------------------------------------- |
| Header  | --sidebar (0.97)     | bottom 1px --border       | Month nav, title, user menu              |
| Content | --background (0.98)  | —                         | Main dashboard, card grid alternates     |
| Cards   | white (1.0)          | 1px --border              | Transactions, summary cards, charts      |
| Footer  | --secondary (0.92)   | top 1px --border          | Status, help, minimal controls          |

## Spacing & Rhythm

Consistent 1rem base unit: sections gap 1.5rem, cards within section gap 1rem, internal card padding 1.5rem, typography line-height 1.6 for readability, numbers get 0.25rem letter-spacing for scanning.

## Component Patterns

- Buttons: Primary (teal bg, white text), Secondary (outline), Accent (warm amber for save/confirm), Destructive (red for delete)
- Cards: 0.625rem radius, white background, 1px grey border, subtle shadow (0 1px 3px rgba(0,0,0,0.05))
- Badges: Rounded-full, muted background with foreground text, used for category tags and status indicators
- Input: Light border, focus ring uses primary color, monospace for currency fields

## Motion

- Entrance: Cards fade in 300ms on page load, staggered by 50ms per item
- Hover: Buttons opacity 0.9, cards border color lightens slightly, all transitions 300ms ease
- Decorative: None — restraint maintained, only functional transitions used

## Constraints

- No gradients except chart rendering (Recharts manages its own colors)
- Numbers always use tabular-nums for alignment
- Maximum two accent colors in view (primary for nav, accent for one CTA per section)
- Cards never use shadows above 0.05 opacity to maintain clarity
- Dark mode inverts lightness but maintains teal/amber color relationships

## Signature Detail

Warm amber accent on the primary CTA (save transaction, add category) creates a moment of intentionality — not a highlight for every button, but a deliberate warm accent that signals importance without noise.
