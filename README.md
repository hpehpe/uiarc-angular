# Arc UI — Angular 22 (`uiarc-angular`)

An idiomatic **Angular 22 standalone** port of [Arc UI v2](https://github.com/kuratlielia/uiarc) by Elia Kuratli.

## Highlights

- **Exact Arc v2 OKLCH design tokens** ([foundation.css](./src/app/arc/foundation.css)): light & dark themes, 8 accent presets (`blue`, `neutral`, `violet`, `green`, `amber`, `orange`, `coral`, `rose`), compact/comfortable density, and critically-damped CSS `--ease-spring` motion with `prefers-reduced-motion` support.
- **Zero external UI or icon runtime dependencies**: pure Angular 22 standalone components with inline SVGs.
- **Modern Angular signal APIs**: `input()`, `output()`, `model()`, `signal()`, `computed()`, and `ControlValueAccessor` on form controls so every input works with both signal bindings and Angular Reactive Forms.
- **SSR-safe**: `ArcThemeService`, tooltips, and keyboard/document listeners guard browser APIs with `isPlatformBrowser`.
- **Full Component Parity (Waves 1–4) + 7 Page Blocks: 129 standalone Angular 22 components** covering all 123 upstream React primitives plus 7 reusable SaaS/marketing page blocks and a live interactive showcase. See [PORTING_ROADMAP.md](./PORTING_ROADMAP.md).

## Run the Interactive Showcase

```bash
npm install
npm start
```

Open `http://localhost:4200` to browse all 122 components + 7 page blocks and toggle light/dark mode, accent presets, and density live.

## Run Tests & Production Build

```bash
npm test
npm run build
```

## Using in Another Angular App (CaribPay, StaffLog, etc.)

Arc UI is designed to be copy-owned (just like the React upstream registry):

1. Copy `src/app/arc/` into your Angular app (e.g. `src/app/ui/arc/`).
2. Import `foundation.css` once in your app's global `styles.css`:
   ```css
   @import './app/ui/arc/foundation.css';
   ```
3. Import any standalone component or service from the barrel:
   ```ts
   import {
     ArcButtonComponent,
     ArcMoneyInputComponent,
     ArcSortableDataTableComponent,
     ArcThemeService,
     ArcToastService,
   } from './ui/arc';
   ```
4. Mount `<arc-toast-stack />` once in your root `App` template if using `ArcToastService`.

## Attribution & License

Original Arc UI design system, OKLCH token palette, and React components: **Copyright (c) 2026 Elia Kuratli** ([kuratlielia/uiarc](https://github.com/kuratlielia/uiarc)), MIT License.  
Angular port licensed under the same [MIT License](./LICENSE).
