Generate motion.dev animation from interaction spec.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/05-Design/Design-System/` for animation tokens.

## Default Stack

- **motion.dev** (Framer Motion) — Primary animation library
- **Tailwind CSS** — For static transitions (hover, focus)
- **React** — Functional components with hooks

## Instructions

1. **Read animation guidelines:**
   - `docs/05-Design/Design-System/tokens.md` → animation section (durations, easings, springs)
   - `docs/09-Brand/Brand-Guidelines.md` → brand personality (informs animation style)

2. **Determine animation type:**
   - **Micro-interaction:** Button press, toggle, hover effect, input focus
   - **Transition:** Page enter/exit, modal open/close, tab switch
   - **Layout animation:** List reorder, card expand/collapse, accordion
   - **Scroll animation:** Parallax, reveal on scroll, progress indicator
   - **Loading animation:** Skeleton pulse, spinner, progress bar
   - **Gesture:** Drag, swipe, pinch (mobile)

3. **Generate using motion.dev patterns:**
   ```tsx
   // Micro-interaction example
   import { motion } from "motion/react"

   <motion.button
     whileHover={{ scale: 1.02 }}
     whileTap={{ scale: 0.98 }}
     transition={{ type: "spring", stiffness: 400, damping: 17 }}
   />

   // Page transition example
   import { AnimatePresence, motion } from "motion/react"

   <AnimatePresence mode="wait">
     <motion.div
       key={currentPage}
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       exit={{ opacity: 0, y: -20 }}
       transition={{ duration: 0.3, ease: "easeInOut" }}
     />
   </AnimatePresence>
   ```

4. **Brand-aligned animation principles:**
   - **Professional brand:** Subtle, fast (150-250ms), ease-out curves
   - **Playful brand:** Bouncy springs, slightly longer (200-400ms), overshoot
   - **Minimal brand:** Opacity-only, very fast (100-200ms), linear or ease

5. **Document the animation:** Spec the animation in `docs/05-Design/Components/` or the relevant user flow.

## Animation Token Reference

Always use tokens from `docs/05-Design/Design-System/tokens.md`:
```
duration-fast: 150ms      → quick micro-interactions
duration-normal: 250ms    → standard transitions
duration-slow: 400ms      → page transitions, complex animations
easing-default: [0.25, 0.1, 0.25, 1]
spring-snappy: { stiffness: 400, damping: 17 }
spring-bouncy: { stiffness: 300, damping: 12 }
spring-gentle: { stiffness: 200, damping: 20 }
```

## Validation

- [ ] Uses motion.dev (not CSS @keyframes or other animation libraries)
- [ ] Durations and easings from design tokens
- [ ] Respects prefers-reduced-motion media query
- [ ] Animation style matches brand personality
- [ ] No layout thrashing (uses transform/opacity, not width/height)
- [ ] AnimatePresence used for mount/unmount animations
