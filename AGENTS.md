# Repository instructions

## Dependencies

- Do not install, remove, or upgrade dependencies unless the user explicitly asks for that dependency change.
- Do not run dependency installation commands, including `npm install`, `npm ci`, `yarn install`, or `pnpm install`, without that explicit request.
- If a task appears to require a dependency change, explain why and ask the user before modifying a package manifest or lockfile.

## Review rules

Rules from past PR reviews. Each cites the PR it came from.

### AtlasNG and PR scope

- Don't copy or port AtlasNG components, directives, or styles into hra-ui; they won't be merged. Fix issues with what hra-ui already has (#2441, #2525).
- Keep each PR to one change. Split unrelated changes into separate PRs (#2441).

### Components and inputs

- Give text optional plain inputs. Use content slots only for media and free-form content (#2514).
- Keep the existing input names `label` and `description`, not new ones such as `title` or `supportingText` (#2514).
- Expose a style choice as a named boolean such as `emphasized`, not a style-name enum (#2514).
- Combine an open state and its change event into one `model()` input (#2353).
- Split a template into subcomponents rather than nesting `@for` loops more than two levels deep (#2353).
- Name values for their purpose, for example say when widths exist only for a loading skeleton's look (#2364).
- Remove unused fields and the code that supports them. Keep internal-only fields out of docs and examples (#2353, #2364).

### TypeScript

- Move an inline function into a class method once it grows past a simple expression (#2335).
- Pull logic shared by sibling methods into one private helper (#2373).
- Keep a feature's logic in one place, not scattered across files (#2416).
- Prefer early returns, destructuring defaults, and starting values such as `Infinity` and `-Infinity` for min and max over repeated `??` checks (#2373).
- Format numbers in templates with `DecimalPipe` (`| number`) (#2373).
- Use `NgOptimizedImage` for images (#2337).

### Angular, Material, and libraries

- Before writing signals, effects, or handlers for a widget's behavior, check the library's API for a built-in option, such as Swiper's `pauseOnMouseEnter` (#2523).
- Turn a feature off in its config, such as `autoplay: undefined` for reduced motion, instead of starting it and then stopping it (#2523).
- Read media queries with `MediaMatcher` from `@angular/cdk/layout`, not `WINDOW` or `window.matchMedia`, and keep each result in its own named property (#2523).
- Let Angular Material components manage focus and closing. Don't set `disableClose` and then re-implement Escape and backdrop clicks, or restore focus that `mat-drawer` already restores (#2353).
- Use `@defer (on viewport)` for work that starts when content scrolls into view (#2448).
- Draw visualization overlays, such as a scale bar, as deck.gl layers (#2382).

### DOM access

- Don't manipulate or measure the DOM to match a design: no `querySelector` into child or third-party DOM, `ResizeObserver`, `getBoundingClientRect` or `getComputedStyle`, `Renderer2` style writes, or manual scroll syncing. It works against Angular and complicates SSR. Get as close as templates, bindings, and CSS allow, accept the gap, and file an issue (cns-iu/AtlasNG#377).
- When code must read the rendered DOM, run it in `afterNextRender` from the constructor, and use precise selectors such as `[id="…" i]` instead of filtering elements in code (#2421).

### Styles

- Nest every style rule under `:host` (#2514).
- Comment styles only when the code can't explain itself (#2337).
- Put shared Sass utilities in a shared folder such as `src/sass` and add it to the project's style include paths (#2337).
- Don't hard-code a value such as a font family inside a mixin; take it as an argument or inline the styles (#2337).

### Accessibility

- Don't add ARIA roles that elements already have, such as `role="list"` on `ul`, or a role such as `dialog` on an element that isn't that widget (#2337, #2353).
- To make a card clickable, wrap its content in the link. Don't stretch a link over it with a `::before` or `::after` overlay; it breaks with projected content and blocks other controls in the card (#2337, #2492, #2515).
