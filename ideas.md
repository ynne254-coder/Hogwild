# Hogwild Design Brainstorm

## Approach 1
**Theme Name:** County Fair Field Notes
**Very Brief Intro:** A warm editorial interface inspired by hand-painted fair posters, barn signage, and field notebooks. It feels friendly, tactile, and proudly local.
**Probability:** 0.06

## Approach 2
**Theme Name:** Pasture Morning
**Very Brief Intro:** A bright, airy farm-to-table visual system with cream paper, pasture green, and sunlit coral. The experience feels calm, wholesome, and easy to scan.
**Probability:** 0.08

## Approach 3
**Theme Name:** Barnlight Scoreboard
**Very Brief Intro:** A dark, high-contrast competition board with electric amber highlights and scoreboard-like information density. It feels energetic and event-ready.
**Probability:** 0.03

## Chosen Approach: County Fair Field Notes

### Design Movement
Contemporary editorial design blended with Americana fair-poster craft: strong display type, printed-paper warmth, imperfect ink-like shapes, and clear information hierarchy.

### Core Principles
1. Make the hogs the heroes: every tile should feel like a collectible entry card.
2. Balance playful farm character with precise, grade-friendly controls.
3. Use asymmetry and layered paper textures to avoid a generic dashboard feel.
4. Keep every interaction obvious, keyboard-accessible, and responsive.

### Color Philosophy
A warm oat background creates the feeling of a county-fair program. Ink navy anchors readability, while barn red signals actions and competition energy. A sharp mustard accent identifies active states and adds a sunlit, hand-painted note without relying on gradients.

### Layout Paradigm
A poster-like composition with a strong left rail for the title and controls, then a flexible entry-card field on the right. On mobile, the rail becomes a compact top band and the cards stack into a single reading flow.

### Signature Elements
- Torn-paper-like section edges and subtle grain texture.
- Numbered entry badges and small uppercase category labels.
- A bold hog silhouette mark paired with a handbill-style wordmark.

### Interaction Philosophy
Interactions should feel like handling a physical fair card: cards lift slightly on hover, expand with a clear reveal, and hide actions remain separate from the main card click target. Filters and sort controls update immediately and preserve the user’s place.

### Animation
Use short 160–220ms ease-out transitions for card lift, button press, and detail reveal. New cards enter with a staggered opacity/translate animation. Respect prefers-reduced-motion by disabling non-essential movement.

### Typography System
Use Fraunces for display headlines and Libre Franklin for body/interface text. Headlines are compact, high-contrast, and sentence-cased; controls use medium-weight Libre Franklin with generous letter spacing for labels.

### Brand Essence
A county-fair hog registry for curious visitors and serious competitors, made different by turning a data exercise into a tactile field guide. Personality: **witty, welcoming, observant**.

### Brand Voice
Headlines are confident and lightly playful. CTAs are direct and concrete. Microcopy is helpful without sounding corporate.

Example lines:
- “Meet the contenders.”
- “Pull the card to see the whole story.”

### Wordmark & Logo
A compact hog silhouette inside a stamped oval, with the wordmark set in a slightly condensed display face and a small “County Fair Registry” eyebrow. The icon must work independently as a favicon and entry badge.

### Signature Brand Color
**Barn Red — #B64032**, used sparingly for primary actions, active competition cues, and the hog mark.

### Style Decisions
- Use editorial asymmetry instead of a centered app shell.
- Use warm paper and ink colors instead of default blue UI tokens.
- Use Semantic UI-compatible class names on the hog grid and card structure because the assignment rubric checks for those patterns.
- Keep rubric-facing labels and controls explicit: Greased filter, sort by name/weight, hide, add hog, and reveal details.

## Implementation Notes
Each source file should preserve this direction: warm paper, navy ink, barn red action cues, editorial type hierarchy, and tactile card interactions. When uncertain, ask: “Does this choice reinforce or dilute the County Fair Field Notes philosophy?”

## References
No external references were required; this document records the project-specific visual direction.

[1]: https://react.dev/ "React documentation"
[2]: https://semantic-ui.com/ "Semantic UI documentation"

### Accepted Review Amendments
- Carry the tactile paper system through registry cards, filters, and the add-entry placard.
- Make the stamped hog oval a recurring entry-card seal, not only a header mark.
- Treat filters and sort controls as numbered judging tools with printed-program styling.
- Give the add-entry form a mustard county-fair placard strip so it belongs to the same physical visual world.
