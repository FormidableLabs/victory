# victory-core

## 38.2.1

No changes in this release.

## 38.2.0

### Minor Changes

- [#3128](https://github.com/FormidableLabs/victory/pull/3128) [`df6b955`](https://github.com/FormidableLabs/victory/commit/df6b955d8fbd92d1213405fc9924875d7d371ddb) - Updated lodash dependency

## 38.1.1

No changes in this release.

## 38.1.0

### Minor Changes

- [#3166](https://github.com/FormidableLabs/victory/pull/3166) [`c47d8ca`](https://github.com/FormidableLabs/victory/commit/c47d8cae5a1c65abac058f8efa042d6ff0d6b6a5) - The primitives `Circle`, `Line`, `Path`, `Rect`, `Text` and `TSpan` accept their element's SVG attributes in TypeScript, such as `<Line x1={25} y1={270} />`, `<Path d="..." />` and `<Circle cx={1} cy={2} r={3} />` ([#3122](https://github.com/FormidableLabs/victory/issues/3122)). These worked at runtime but failed to type-check. Where a Victory prop shares a name with an SVG attribute (`origin`, `role`, `style`, `id`, `tabIndex`, `rx`, ...), Victory's type is kept; `name`, which the primitives don't write to the element, stays out. `VictoryPrimitiveShapeProps` takes an optional element type (`VictoryPrimitiveShapeProps<SVGLineElement>`). New exported types: `TSpanProps` (the props of `TSpan`) and `VictoryPrimitiveSvgProps`.

### Patch Changes

- [#3165](https://github.com/FormidableLabs/victory/pull/3165) [`3ba0908`](https://github.com/FormidableLabs/victory/commit/3ba0908bf8120ac4ad1724ea9633398e8907aca6) - `DataGetterPropType` (the type of `x`, `y`, `y0` and `sortKey`) accepts accessors that return a `Date`, such as `x={(d) => new Date(d.date)}`. These worked at runtime but failed to type-check (TS2769).

- [#3164](https://github.com/FormidableLabs/victory/pull/3164) [`1e3997f`](https://github.com/FormidableLabs/victory/commit/1e3997f53855f2b6edc5a43b943f1cf77645e9da) - Fix type errors in published declarations under `skipLibCheck: false`. `createContainer` and `makeCreateContainerFunction` now have explicit return types (TS2344 before), with the same props as before. `ErrorBar`'s props are `ErrorBarProps` instead of `any` (`typeof ErrorBar.default`, TS2339 before). Code that passed `ErrorBar` undeclared props, or wrongly typed ones, compiled only because of this and now fails to type-check. `Axis.getTicks` returns `number[] | string[] | Date[]`: it returns `Date`s for date `tickValues`, which its inferred `number[] | string[]` left out (also `VictoryAxis`'s inferred `ticks`).

- [#3160](https://github.com/FormidableLabs/victory/pull/3160) [`37c7a74`](https://github.com/FormidableLabs/victory/commit/37c7a747cf09f86176666c0399590f7effdb168d) - Build type declarations with `@types/react` 19. Refs from `useCanvasContext()` (`canvasRef`) and `useVictoryContainer()` (`localContainerRef`) are now typed `RefObject<HTMLCanvasElement | null>` and `RefObject<HTMLDivElement | null>` (no change on `@types/react` 18; correct on 19). Inferred `ReactElement` return types of some render methods now use `unknown` props instead of `any`, and class component types no longer list the legacy `refs` property. Code type-checks the same on `@types/react` 18 and 19.

## 38.0.1

### Patch Changes

- [#3156](https://github.com/FormidableLabs/victory/pull/3156) [`974becf`](https://github.com/FormidableLabs/victory/commit/974becfcea43beab7f345f1246b831ef44deb1d0) - Fix charts on React 19: Victory reads props from child elements (and props like `labelComponent`) before React renders them, and React 19's JSX runtime no longer adds a class component's `defaultProps` to `element.props`. Charts lost defaults such as `data`, `samples` and VictoryLegend's `titleComponent` (missing bars, wrong lines, a `TypeError` with a titled legend), and VictoryBrushLine lost its width as an `axisComponent`. Victory now adds the missing defaults itself, as React 18 did. Adds `Helpers.getElementProps` and `Helpers.withDefaultProps` to `victory-core`.

- [#3158](https://github.com/FormidableLabs/victory/pull/3158) [`a01b1e9`](https://github.com/FormidableLabs/victory/commit/a01b1e99db10ee9d2351d7116b4d0d590ed735d5) - Fix charts on React 19 whose children are an iterable other than an array (such as a `Set`): `Helpers.withDefaultProps` now adds missing `defaultProps` to their elements too, returning them as an array, and its return type now says so.

## 38.0.0

### Major Changes

- [#3138](https://github.com/FormidableLabs/victory/pull/3138) [`b7ebc3e`](https://github.com/FormidableLabs/victory/commit/b7ebc3e316d05740f11d4e8b8072d420db6ccfad) - Require React 18 or later: the `react` peer dependency is now `>=18` (was `>=16.6.0`). If you're on React 16 or 17, stay on Victory 37.x until you upgrade React.

- [#3107](https://github.com/FormidableLabs/victory/pull/3107) [`4c436bd`](https://github.com/FormidableLabs/victory/commit/4c436bd47b835e795e96bc205cdf9c590fe92ddb) - Remove the UMD bundles (`dist/<package>.js` and `dist/<package>.min.js`). To use Victory in the browser without a build step, import it as ESM from a CDN with an import map; see [Using Victory in the browser](https://commerce.nearform.com/open-source/victory/docs/introduction/browser).

- [#3108](https://github.com/FormidableLabs/victory/pull/3108) [`8f16467`](https://github.com/FormidableLabs/victory/commit/8f1646767d6059d764541118284cf71cc1da5c95) - Packages are now built with tsdown and published from `dist/`, with an `exports` map:
  
  - ESM is `dist/*.mjs` and CommonJS is `dist/*.cjs`, with matching `.d.mts`/`.d.cts` types. `main`, `module` and `types` still point at them for older tooling.
  - Only the package root (and `package.json`) can be imported. Deep imports into `lib/`, `es/` or `src/` no longer resolve; import from the package root instead (for example `import { Helpers } from "victory-core"`).
  - The output targets ES2022 and is no longer down-leveled further. If you support older browsers, transpile `node_modules` in your bundler.
  - `src/` is no longer published.

### Patch Changes

- [#3108](https://github.com/FormidableLabs/victory/pull/3108) [`8f16467`](https://github.com/FormidableLabs/victory/commit/8f1646767d6059d764541118284cf71cc1da5c95) - Export the `ComponentEvent` type. Component declarations that use it (such as `componentEvents` on `VictoryArea`) now reference `victory-core` instead of an internal path.

- [#3115](https://github.com/FormidableLabs/victory/pull/3115) [`1864919`](https://github.com/FormidableLabs/victory/commit/18649193d7c8d42a8f5f58ade9c63288af68a7f8) - Fix `VictoryLabel`'s default `fontFamily`: an invisible soft hyphen inside `'Seravek'` meant that font never matched. Remove the unused `lodash` dependency from `victory-canvas`, `victory-histogram` and `victory-scatter`.

- [#3123](https://github.com/FormidableLabs/victory/pull/3123) [`4261e04`](https://github.com/FormidableLabs/victory/commit/4261e0453733d19154dc0700f14c03e8e0aad539) - Stop the primitives (`Circle`, `Line`, `Path`, `Rect`, `Text`, `TSpan`) from writing Victory props such as `standalone`, `polar`, `theme` and `stringMap` to the DOM. `VictoryChart`, `VictoryGroup` and `VictoryStack` inject these into every child, so a primitive placed directly in a chart triggered React warnings like "Received `false` for a non-boolean attribute `standalone`" ([#3118](https://github.com/FormidableLabs/victory/issues/3118)).

- [#3132](https://github.com/FormidableLabs/victory/pull/3132) [`f74f959`](https://github.com/FormidableLabs/victory/commit/f74f95912f5f1ca6fdb8b501bfad0ed7ffc6cb67) - Fix `TS1540` errors when type-checking the published declarations with TypeScript 7 and `skipLibCheck: false` by using `namespace` instead of the deprecated `module` keyword in the Immutable.js type declarations. Thanks @vinassefranche ([#3077](https://github.com/FormidableLabs/victory/issues/3077)).

## 37.4.1

No changes in this release.

## 37.4.0

No changes in this release.

## 37.3.6

## 37.3.5

## 37.3.4

## 37.3.3

### Patch Changes

- Upgrade typescript to 5.7.2 ([#2997](https://github.com/FormidableLabs/victory/pull/2997))

* Remove deprecated babel-plugin-lodash plugin ([#2965](https://github.com/FormidableLabs/victory/pull/2965))

- Improve types in victory-core helpers ([#2999](https://github.com/FormidableLabs/victory/pull/2999))

* Zoomed bar graph items will no longer be culled from the view when more than 50% of width or height is outside of the clipping parent. Instead they will be clipped once 100% outside" ([#2970](https://github.com/FormidableLabs/victory/pull/2970))

- fix hydration error using victory line with nextjs ([#2973](https://github.com/FormidableLabs/victory/pull/2973))

## 37.3.2

### Patch Changes

- Fix regression to touchAction override in VictoryContainer ([#2953](https://github.com/FormidableLabs/victory/pull/2953))

## 37.3.1

### Patch Changes

- Remove duplicate types from interfaces ([#2940](https://github.com/FormidableLabs/victory/pull/2940))

## 37.3.0

### Minor Changes

- Clean theme color updates and other minor adjustments ([#2920](https://github.com/FormidableLabs/victory/pull/2920))

* Fix VictoryPortal id changing for every render ([#2929](https://github.com/FormidableLabs/victory/pull/2929))

### Patch Changes

- fix categories array of strings ([#2919](https://github.com/FormidableLabs/victory/pull/2919))

## 37.2.0

### Minor Changes

- Minor updates for clean theme ([#2909](https://github.com/FormidableLabs/victory/pull/2909))

* more minor updates to clean theme ([#2915](https://github.com/FormidableLabs/victory/pull/2915))

### Patch Changes

- replace useId for backwards compatibility ([#2916](https://github.com/FormidableLabs/victory/pull/2916))

## 37.1.2

### Patch Changes

- Fix victory-native container styles ([`eae3fe5dd`](https://github.com/FormidableLabs/victory/commit/eae3fe5dde175e68e146576655cb2e8054ad6456))

## 37.1.1

## 37.1.0

### Minor Changes

- Refactor containers and portal to function components ([#2799](https://github.com/FormidableLabs/victory/pull/2799))

* Pin all internal victory package versions ([#2876](https://github.com/FormidableLabs/victory/pull/2876))

## 37.0.2

### Patch Changes

- Ensure undefined props do not overwrite defaults ([#2852](https://github.com/FormidableLabs/victory/pull/2852))

## 37.0.1

## 37.0.0

### Major Changes

- Upgrade babel dependencies and build target to modern browsers ([#2804](https://github.com/FormidableLabs/victory/pull/2804))

## 36.9.2

### Patch Changes

- Replace lodash keys with native code ([#2811](https://github.com/FormidableLabs/victory/pull/2811))

* Replace lodash identity with native code ([#2829](https://github.com/FormidableLabs/victory/pull/2829))

- Refactor victory-accessible-group to a function component ([#2777](https://github.com/FormidableLabs/victory/pull/2777))

* Convert victory-animation to function component ([#2788](https://github.com/FormidableLabs/victory/pull/2788))

- Replace lodash.invert with native code ([#2830](https://github.com/FormidableLabs/victory/pull/2830))

* Replace lodash difference with native code ([#2828](https://github.com/FormidableLabs/victory/pull/2828))

- Replace lodash array utils with native code ([#2810](https://github.com/FormidableLabs/victory/pull/2810))

* allow VictoryBoxPlot childStyles to override VictoryGroup parent styles ([#2824](https://github.com/FormidableLabs/victory/pull/2824))

- Replace lodash values and mapValues with native code ([#2808](https://github.com/FormidableLabs/victory/pull/2808))

* Replace lodash isNil and isNan with native code ([#2800](https://github.com/FormidableLabs/victory/pull/2800))

- Replace lodash isFunction with native code ([#2802](https://github.com/FormidableLabs/victory/pull/2802))

## 36.9.1

## 36.9.0

### Minor Changes

- Remove prop-types definitions and dependency ([#2758](https://github.com/FormidableLabs/victory/pull/2758))

## 36.8.6

### Patch Changes

- Migrate victory-native to TypeScript ([#2739](https://github.com/FormidableLabs/victory/pull/2739))

## 36.8.5

### Patch Changes

- Replace instances of lodash.assign with Object.assign ([#2757](https://github.com/FormidableLabs/victory/pull/2757))

* Replace instances of lodash.range with equivalent native code ([#2760](https://github.com/FormidableLabs/victory/pull/2760))

## 36.8.4

## 36.8.3

### Patch Changes

- Fix incorrect typescript props ([#2745](https://github.com/FormidableLabs/victory/pull/2745))

* Refactor param reassignments ([#2724](https://github.com/FormidableLabs/victory/pull/2724))

- Migrate victory-shared-events to TypeScript ([#2733](https://github.com/FormidableLabs/victory/pull/2733))

* Migrate victory-tooltip to typescript ([#2725](https://github.com/FormidableLabs/victory/pull/2725))

## 36.8.2

### Patch Changes

- Fix the label background position when using dy fns ([#2720](https://github.com/FormidableLabs/victory/pull/2720))

* Migrate victory-legend to TypeScript ([#2712](https://github.com/FormidableLabs/victory/pull/2712))

## 36.8.1

### Patch Changes

- Correctly type props in Victory Primitives ([#2695](https://github.com/FormidableLabs/victory/pull/2695))

## 36.8.0

### Minor Changes

- Remove v37 experimental code ([#2697](https://github.com/FormidableLabs/victory/pull/2697))

### Patch Changes

- Remove usage of defaultProps from components ([#2679](https://github.com/FormidableLabs/victory/pull/2679))

* Fixed issue where VictoryChart would throw an unhandled exception when passed non-element children (fixes [#2391](https://github.com/FormidableLabs/victory/issues/2391)) ([#2536](https://github.com/FormidableLabs/victory/pull/2536))

- Fix text label measurements after SSR hydration mismatch ([#2626](https://github.com/FormidableLabs/victory/pull/2626))

## 36.7.0

### Minor Changes

- added ref forwarding for path and bar components ([#2673](https://github.com/FormidableLabs/victory/pull/2673))

## 36.6.12

### Patch Changes

- Add aria-hidden flag to svg for textsize util to fix accessibility issue ([#2661](https://github.com/FormidableLabs/victory/pull/2661))

## 36.6.11

### Patch Changes

- Fix text size regression when using line-height ([#2615](https://github.com/FormidableLabs/victory/pull/2615))

## 36.6.10

### Patch Changes

- Setup NPM Provenance ([#2590](https://github.com/FormidableLabs/victory/pull/2590))

## 36.6.9

### Patch Changes

- Lint fixes. ([#2497](https://github.com/FormidableLabs/victory/pull/2497))

* Setup NPM Provenance ([#2587](https://github.com/FormidableLabs/victory/pull/2587))

- Improve accuracy of text size measurements (fixes [#2475](https://github.com/FormidableLabs/victory/issues/2475)) ([#2505](https://github.com/FormidableLabs/victory/pull/2505))

## 36.6.8

### Patch Changes

- Updated dependencies []:
  - victory-vendor@36.6.8

## 36.6.7

### Patch Changes

- Updated dependencies []:
  - victory-vendor@36.6.7

## 36.6.6

### Patch Changes

- Updated dependencies []:
  - victory-vendor@36.6.6

## 36.6.5

### Patch Changes

- Manually included types for Immutable (fixes [#2439](https://github.com/FormidableLabs/victory/issues/2439)) ([#2440](https://github.com/FormidableLabs/victory/pull/2440))

- Updated dependencies [[`6f4972123`](https://github.com/FormidableLabs/victory/commit/6f49721238332bb5ee879571a45b34a04e44d416)]:
  - victory-vendor@36.6.5

## 36.6.4

### Patch Changes

- Allow data accessors to accept any data types (fixes [#2360](https://github.com/FormidableLabs/victory/issues/2360)) ([#2436](https://github.com/FormidableLabs/victory/pull/2436))

- Updated dependencies [[`9a6319cff`](https://github.com/FormidableLabs/victory/commit/9a6319cffbc480711b8c286dcae00575081170f0)]:
  - victory-vendor@36.6.4

## 36.6.3

### Patch Changes

- Do not generate \*.js.map sourcemaps (fixes [#2346](https://github.com/FormidableLabs/victory/issues/2346)) ([#2432](https://github.com/FormidableLabs/victory/pull/2432))

- Updated dependencies [[`4bfc65df5`](https://github.com/FormidableLabs/victory/commit/4bfc65df5a10aa6a10084882ed5c6d0d894dec6f)]:
  - victory-vendor@36.6.3

## 36.6.2

### Patch Changes

- Updated dependencies []:
  - victory-vendor@36.6.2

## 36.6.1

### Patch Changes

- - Removed Template Literal Types to increase TS compatibility (fixes [#2418](https://github.com/FormidableLabs/victory/issues/2418)) ([#2420](https://github.com/FormidableLabs/victory/pull/2420))
  - Improved type for `VictoryLabelProps["textAnchor"]` (fixes [#2361](https://github.com/FormidableLabs/victory/issues/2361))
  - Fixed exported types for `VictoryAxis`, `VictoryBoxPlot`, `VictoryErrorBar`, and `VictoryScatter` (fixes [#2411](https://github.com/FormidableLabs/victory/issues/2411))
  - Migrate `victory-cursor-container` to TS (fixes [#2402](https://github.com/FormidableLabs/victory/issues/2402))
- Updated dependencies []:
  - victory-vendor@36.6.1

## 36.6.0

### Minor Changes

- Migration of victory-errorbar to TypeScript ([#2395](https://github.com/FormidableLabs/victory/pull/2395))

### Patch Changes

- Update source code with minor lint-based improvements (see [#2236](https://github.com/FormidableLabs/victory/issues/2236)). ([#2403](https://github.com/FormidableLabs/victory/pull/2403))

- Updated dependencies [[`a2f48555a`](https://github.com/FormidableLabs/victory/commit/a2f48555adfed15bdb004dc0793f197d90c950a2)]:
  - victory-vendor@36.6.0

## 36.5.3 and earlier

Change history for version 36.5.3 and earlier can be found in our root [CHANGELOG.md](https://github.com/FormidableLabs/victory/blob/main/CHANGELOG.md).
