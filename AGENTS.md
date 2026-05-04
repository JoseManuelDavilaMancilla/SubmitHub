# AGENTS.md — SubmitHub Context

## Project Overrides (Assignment Spec Wins)
- Font MUST be Inter from Google Fonts. The skill's advice to avoid Inter is overridden here.
- Colors, spacing, and radii MUST follow the exact design tokens below. Do not deviate.
- NO TypeScript. NO Tailwind. Use plain CSS / CSS Modules.
- After creating or editing any major file, output a `git add` + `git commit` code block so the user can commit incrementally.
- No emojis. Only allowed icon is the cloud-upload SVG. Logout button must be purely visual (no handler).
- Build a React SPA using Vite.

## Design Tokens
- Brand purple: #4E46DD (hover #3F38C2, soft #EEEEFD)
- Page bg: #FFFFFF
- Section/footer bg: #F9FAFB
- Card border: #E5E7EB
- Header divider: #E5E7EB
- Text primary: #111827
- Text body: #4B5563
- Text muted: #6B7280
- Success bg / fg / dot: #DBFAE7 / #15803D / #22C55E
- Warning bg / fg / dot: #FCF3CC / #B45309 / #EAB308
- Dropzone border: #CBD5E1
- Upload section bg: #F9FAFB
- Font: Inter, system-ui fallback
- Radii: card 12px, button 8px, badge/avatar/logo pill 9999px
- Layout: header 64px tall, page max-width 1200px, horizontal padding 64px

## Frontend Design Skill
Create distinctive, production-grade frontend interfaces with high design quality. Implement real working code with exceptional attention to aesthetic details and creative choices.

### Design Thinking
Before coding, understand the context and commit to a BOLD aesthetic direction:
- **Purpose**: What problem does this interface solve? Who uses it?
- **Tone**: Pick an extreme: brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian, etc.
- **Constraints**: Technical requirements (framework, performance, accessibility).
- **Differentiation**: What makes this UNFORGETTABLE? What's the one thing someone will remember?

**CRITICAL**: Choose a clear conceptual direction and execute it with precision. Bold maximalism and refined minimalism both work - the key is intentionality, not intensity.

### Frontend Aesthetics Guidelines
Focus on:
- **Typography**: Choose fonts that are beautiful, unique, and interesting. (NOTE: For this project, Inter is mandated by the assignment spec. Use Inter as the primary font, but execute it with precision and refinement rather than treating it as a default.)
- **Color & Theme**: Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents outperform timid, evenly-distributed palettes.
- **Motion**: Use animations for effects and micro-interactions. Prioritize CSS-only solutions. Focus on high-impact moments: one well-orchestrated page load with staggered reveals creates more delight than scattered micro-interactions. Use scroll-triggering and hover states that surprise.
- **Spatial Composition**: Unexpected layouts. Asymmetry. Overlap. Diagonal flow. Grid-breaking elements. Generous negative space OR controlled density.
- **Backgrounds & Visual Details**: Create atmosphere and depth rather than defaulting to solid colors. Add contextual effects and textures that match the overall aesthetic. Apply creative forms like gradient meshes, noise textures, geometric patterns, layered transparencies, dramatic shadows, decorative borders, custom cursors, and grain overlays.

NEVER use generic AI-generated aesthetics like cliched color schemes (particularly purple gradients on white backgrounds), predictable layouts and component patterns, and cookie-cutter design that lacks context-specific character.

**IMPORTANT**: Match implementation complexity to the aesthetic vision. Maximalist designs need elaborate code with extensive animations and effects. Minimalist or refined designs need restraint, precision, and careful attention to spacing, typography, and subtle details. Elegance comes from executing the vision well.