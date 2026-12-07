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

---

## Lesson 2: 2026-12-07 → 2026-12-08: First React hooks, background slideshow

### What I learned

**CSS**
- `inset` takes 1–4 values like `padding`: `inset: 10% 0` = top/bottom 10%, left/right 0.
  Only the second value changes the width. Negative values make the box stick out (watch for scrollbars).
- `display: flex` / `grid` arrange a box's **children**. They don't affect a `position: absolute` `::before`.
  `%` values in `inset` already make the shape resize with the section.
- Background image: `background-image: url('/file.jpg')` + `background-size: cover` + `background-position: center`.
  Keep `background-color: var(--leaf-soft)` as a fallback while it loads.
- **Content in TSX, decoration in CSS.** "If this image disappeared, would the visitor lose information?"
  Yes → `<img alt>` in TSX (profile photo). No → CSS background (wallpaper).
- **CSS variables set by React:** TSX writes the value, CSS reads it. Variables are inherited, so `::before` can read one set on its parent.
  ```tsx
  <section style={{ '--about-bg': `url(${currentBg})` } as CSSProperties}>
  ```
  ```css
  .about::before { background-image: var(--about-bg); }
  ```

**React**
- A component is a **function** that React calls to get JSX. The JSX is a **photo** of the values at that moment.
- **React doesn't watch normal variables.** `let index` + `index = index + 1` changes the variable, but the screen
  never updates, and each render starts again from `let index = 100`.
- **`useState`** = a value React remembers between renders. Calling the setter → React **re-renders** (runs the function again).
  `const [index, setIndex] = useState(0)`
- Each render has its **own `const index`**. It never changes. The next render gets a new one (a **snapshot**).
- **`useEffect(() => { ... return cleanup }, [])`**: runs **after** render. `[]` = only once.
  Never start timers in the component body, because every render would start another one.
- `setInterval` returns an id; stop it in the cleanup with `clearInterval(id)`.
  StrictMode (dev only) mounts → unmounts → mounts again on purpose, to catch a missing cleanup.
- **Stale closure:** the timer's function was created in render #1, so it remembers `index = 0` forever.
- **Functional update:** `setIndex(prev => prev + 1)`. React passes the **latest** value. The name `prev` is my choice.
  Rule: if the new value depends on the old one, use the function form.
- Wrap an index with `%` and `.length` (never hard-code `3`): `(prev + 1) % aboutBackgrounds.length`.
- `const` vs `let`: `const` can't be reassigned. `index = 5` is an error, so `setIndex` is the only way.

**TypeScript**
- `Object literal may only specify known properties`: `style` only accepts real CSS property names.
  `--about-bg` is a custom one, so tell TS to trust me: `as CSSProperties` (import with `type CSSProperties` from `'react'`).
  Use `as` rarely, because it switches off the check.
- `npm run build` fails on type errors even if `npm run dev` works. Run it before calling something done.

**Code style**
- Variables in `camelCase` (`aboutBackgrounds`, `prev`), not `snake_case`. Plural names for arrays.
- Data files lowercase: `about.data.ts`. Paths must match real files **exactly** (`.jpg` included).

**Debugging**
- `console.log` in the render body and in the effect/cleanup shows when React renders, mounts and unmounts.
- Saving a file can make Vite reset state (hot reload). Test without editing files.

### Mistakes I made (so I don't repeat them)
1. Image paths without `.jpg` in the data file → silent 404, blank background.
2. `snake_case` names and `About.data.ts` instead of `about.data.ts`.
3. Thought `const` was why the plain variable didn't update. Really, React only re-renders on state changes.
4. Hard-coded `% 3` instead of `.length`.
5. The button uses `setIndex(index + 1)` with no wrap → index 3 → `url(undefined)` → background disappears.

### Where I am now (unfinished)
In `src/sections/About/`:
- [x] Removed `.about-bg` wrapper + rule.
- [x] `.about-card` uses `var(--white)`.
- [x] Background image + `--leaf-soft` fallback on `.about::before`.
- [x] Slideshow: `useState` + `useEffect` timer + CSS variable. Build passes.
- [ ] Button: use `prev => (prev + 1) % aboutBackgrounds.length` (or remove the button).
- [ ] Remove the temporary `<p>{index}</p>`; set the timer back to 5000–10000 ms.
- [ ] Fix my comment: `prev` is the **latest** value, not an old snapshot.
- [ ] Delete the empty `.about-card::before` rule.
- [ ] `inset: 10% -10%`: check for a horizontal scrollbar at phone width; fix the outdated "80%" comment.
- [ ] Replace the profile photo (`185.png`) with a real ≥640px image.
- [ ] Check dark mode with the wallpaper (maybe `opacity`).

### Next lesson
- **Step 5:** smooth fade between images (`transition`, or two layers `::before` + `::after`).
- **Step 6:** move the timer into a custom hook `useSlideshow(items, ms)` in its own file. This is the "split" I asked about.
- Quiz to answer: after one click, what does this show? And with `prev => prev + 1` three times?
  ```tsx
  setIndex(index + 1); setIndex(index + 1); setIndex(index + 1)
  ```
- Still open: what does `.journey-item::before` draw on the page?
- Homework (from Lesson 1) continues: box model, units, normal flow, Flexbox Froggy, Grid Garden.
