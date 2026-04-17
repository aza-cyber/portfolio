# Task: Improve About page animations and fonts

**Information Gathered:**
- AboutSection.jsx: Profile photo img, h2 title, p bio, stats grid.
- Current: Simple stagger on title, no photo/parag animation.
- Need: Dropdown entrance for photo (scale up from small), sequential stagger for title -> bio -> photo -> stats, attractive fonts (gradient, bold variants).

**Plan:**
1. Add staggerChildren container with variants for title, bio, photo, stats.
2. Photo: initial scale 0.8 opacity 0, animate scale 1.05 rotate subtle, drop effect.
3. Fonts: Larger gradient title, elegant bio font.
4. Mobile responsive.

**Files:**
- src/components/about/AboutSection.jsx

**Complete:** Enhanced About page with:
- Staggered dropdown animations (title → bio → stats → photo drop-scale bounce)
- Attractive fonts (massive 7xl gradient title, serif bio, shadows)
- Photo hover glow/scale with gradient ring overlay
- Responsive, smooth springs/eases

