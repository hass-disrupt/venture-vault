Generate Remotion video component from storyboard.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/05-Design/Design-System/` for brand tokens.

## Default Stack

- **Remotion** — Programmatic video generation in React
- **Tailwind CSS** — Styling within Remotion compositions
- **motion.dev** — Complex animations within video frames
- **TypeScript** — Fully typed compositions

## Instructions

1. **Read design system:**
   - `docs/05-Design/Design-System/tokens.md` — Colors, fonts for video
   - `docs/09-Brand/Brand-Guidelines.md` — Brand rules for video content
   - `docs/09-Brand/Color-Palette.md` — Brand colors for backgrounds, text

2. **Determine video type:**
   - **Product demo:** Screen recording + annotations + transitions
   - **Explainer:** Animated graphics + text + voiceover sync
   - **Social content:** Short-form, branded, optimized for platform (16:9, 9:16, 1:1)
   - **Changelog/release:** Feature highlights with product screenshots
   - **Onboarding:** Step-by-step tutorial with animated callouts

3. **Generate Remotion composition:**
   ```
   apps/web/remotion/           (or packages/video/)
   ├── [video-name]/
   │   ├── index.tsx            # Main composition
   │   ├── scenes/              # Individual scenes
   │   │   ├── intro.tsx
   │   │   ├── feature-demo.tsx
   │   │   └── outro.tsx
   │   ├── components/          # Reusable video components
   │   │   ├── branded-text.tsx
   │   │   └── transition.tsx
   │   └── config.ts            # Duration, FPS, dimensions
   ```

4. **Brand-consistent video:**
   - Background colors from brand palette
   - Typography from brand font stack (loaded via @remotion/google-fonts or local)
   - Intro/outro with brand logo and tagline
   - Transitions matching brand animation style (snappy vs. smooth)
   - Aspect ratio appropriate for target platform

5. **Document the video:** Spec the storyboard and composition in `docs/08-Marketing/Content/` or `docs/05-Design/` via _inbox/

## Validation

- [ ] Remotion composition renders without errors
- [ ] Brand colors and typography used throughout
- [ ] Scenes have clear transitions
- [ ] Duration and FPS configured in config.ts
- [ ] Aspect ratio matches target platform
- [ ] Storyboard documented in vault
