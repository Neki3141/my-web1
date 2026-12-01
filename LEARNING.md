# Learning log

I'm learning React + CSS by building this portfolio myself. Claude acts as a **teacher**:
it explains, gives hints and small snippets, and reviews my code, but I write the code.

---

## Lesson 1: 2026-12-01: Background, rounded card, CSS structure

### What I learned

**Files and folders**
- `public/` files are served as-is: `public/bg.jpg` → `url('/bg.jpg')`.
- `src/assets/` files are `import`ed and bundled by Vite.
- One `.css` file per `.tsx` file: `Foo.tsx` starts with `import './Foo.css'`.
- All imported CSS is merged into ONE stylesheet, so class names must be unique.
  Prefix them with the component name: `.about-card`, `.project-card`, `.journey-item`.

**React**
- In JSX write `className`, not `class` (`class` is a reserved JavaScript word).
- Keep content in data files (`profile.ts`), not hard-coded in JSX.

**CSS**
- `border-radius` rounds corners. `padding` = space inside, `margin` = space outside.
- `background-image: url(...)` + `background-size: cover` + `background-position: center`.
- **Colour tokens:** never write `white` / `aqua` / `#fff` in components. Use `var(--paper)`,
  `var(--leaf)`… Tokens are defined in `src/index.css` twice (light `:root` and dark
  `:root[data-theme='dark']`) so dark mode works.
  - Added green tokens: `--leaf` (strong, for small accents/text) and `--leaf-soft` (pale, for big backgrounds).
  - Strong colours for small things, calm colours behind text.
  - Variables can be overridden for one part of the page: `.about { --highlight: var(--leaf-soft); }`.
- `var(--name, fallback)`: the fallback goes after a **comma**. Invalid CSS is silently ignored.
- **`::before` / `::after`** = fake elements made by CSS, for decoration only. Need `content: ''`.
- **Positioning:** `position: absolute` measures against the **nearest ancestor with a
  `position`** (e.g. `relative`). Forgetting `position: relative` on the parent makes it fill
  something bigger (my aqua `.about-card::before` filled the whole section).
- `inset: 10%` = top/right/bottom/left 10% → a box 80% wide and tall.
- `z-index: -1` puts a layer behind; `isolation: isolate` on the parent keeps it from going
  behind the whole page.
- **Grid only arranges its direct children.** An extra wrapper div breaks the layout.
  Before adding a wrapper div, ask: can I style an element that already exists?
- `vw` / `vh` = browser window width / height. `width: 100vw` inside a padded section
  overflows → horizontal scrollbar. `100vh` is a height unit; don't use it for width.

**Debugging**
- Horizontal scrollbar = something is too wide. F12 → arrow tool → hover to find it.
- If a style "does nothing", check the spelling/syntax first.

### Mistakes I made (so I don't repeat them)
1. Wrapper `<div className="about-bg">` broke the `.about` grid.
2. `width: 100vh` / `100vw` → page overflow, header looked shifted left, photo pushed off-screen.
3. Hard-coded colours (`aquamarine`, `darkseagreen`, `aqua`) → break dark mode.
4. `var(--highlight:aqua)` → invalid syntax.
5. `.about-card::before` without `position: relative` on `.about-card`.
6. Photo `public/185.png` is really a 185×138 WebP → blurry. Need a ≥640px image with the right extension.

### Where I am now (unfinished)
In `src/sections/About/`:
- [ ] Delete the `.about-bg` div (`About.tsx`) and the `.about-bg` rule (`About.css`).
- [x] `.about::before` = green 80% background rectangle (done, keep it).
- [ ] `.about-card`: add `position: relative`; change background from `var(--leaf)` to a calm
      token (`var(--white)` / `var(--paper)`); replace `aqua` in `.about-card::before` with a token
      (or remove that experiment).
- [ ] Replace the profile photo with a bigger, correctly named image.
- [ ] Test: phone width (no horizontal scrollbar) + dark mode toggle.

### Homework before next lesson
Study CSS in this order (web.dev/learn/css, MDN for lookups, practise in DevTools):
1. Box model
2. Units (`px`, `rem`, `%`, `vw`, `vh`)
3. Normal flow (block vs inline)
4. Flexbox → play **Flexbox Froggy**
5. Grid → play **Grid Garden**
6. Positioning + `z-index`
7. Pseudo-elements, specificity, CSS variables
8. Responsive design (`@media`, `clamp()`)

This week: 1–3, plus the two games. Then redo the About section with what I learned.

Open question to answer: what does `.journey-item::before` draw on the page?
