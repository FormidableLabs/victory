# victory

## 38.2.1

No changes in this release.

## 38.2.0

### Minor Changes

- [#3128](https://github.com/FormidableLabs/victory/pull/3128) [`df6b955`](https://github.com/FormidableLabs/victory/commit/df6b955d8fbd92d1213405fc9924875d7d371ddb) - Updated lodash dependency

## 38.1.1

No changes in this release.

## 38.1.0

No changes in this release.

## 38.0.1

No changes in this release.

## 38.0.0

### Major Changes

- [#3138](https://github.com/FormidableLabs/victory/pull/3138) [`b7ebc3e`](https://github.com/FormidableLabs/victory/commit/b7ebc3e316d05740f11d4e8b8072d420db6ccfad) - Require React 18 or later: the `react` peer dependency is now `>=18` (was `>=16.6.0`). If you're on React 16 or 17, stay on Victory 37.x until you upgrade React.

- [#3107](https://github.com/FormidableLabs/victory/pull/3107) [`4c436bd`](https://github.com/FormidableLabs/victory/commit/4c436bd47b835e795e96bc205cdf9c590fe92ddb) - Remove the UMD bundles (`dist/<package>.js` and `dist/<package>.min.js`). To use Victory in the browser without a build step, import it as ESM from a CDN with an import map; see [Using Victory in the browser](https://commerce.nearform.com/open-source/victory/docs/introduction/browser).

- [#3108](https://github.com/FormidableLabs/victory/pull/3108) [`8f16467`](https://github.com/FormidableLabs/victory/commit/8f1646767d6059d764541118284cf71cc1da5c95) - Packages are now built with tsdown and published from `dist/`, with an `exports` map:
  
  - ESM is `dist/*.mjs` and CommonJS is `dist/*.cjs`, with matching `.d.mts`/`.d.cts` types. `main`, `module` and `types` still point at them for older tooling.
  - Only the package root (and `package.json`) can be imported. Deep imports into `lib/`, `es/` or `src/` no longer resolve; import from the package root instead (for example `import { Helpers } from "victory-core"`).
  - The output targets ES2022 and is no longer down-leveled further. If you support older browsers, transpile `node_modules` in your bundler.
  - `src/` is no longer published.

## 37.4.1

No changes in this release.

## 37.4.0

No changes in this release.

## 37.3.6

## 37.3.5

## 37.3.4

## 37.3.3

## 37.3.2

## 37.3.1

## 37.3.0

## 37.2.0

## 37.1.2

### Patch Changes

- Fix victory-native container styles ([`eae3fe5dd`](https://github.com/FormidableLabs/victory/commit/eae3fe5dde175e68e146576655cb2e8054ad6456))

## 37.1.1

## 37.1.0

### Minor Changes

- Refactor containers and portal to function components ([#2799](https://github.com/FormidableLabs/victory/pull/2799))

* Pin all internal victory package versions ([#2876](https://github.com/FormidableLabs/victory/pull/2876))

## 37.0.2

## 37.0.1

## 37.0.0

### Major Changes

- Upgrade babel dependencies and build target to modern browsers ([#2804](https://github.com/FormidableLabs/victory/pull/2804))

## 36.9.2

## 36.9.1

## 36.9.0

### Minor Changes

- Remove prop-types definitions and dependency ([#2758](https://github.com/FormidableLabs/victory/pull/2758))

## 36.8.6

### Patch Changes

- Update victory package.json source to the correct index file ([#2765](https://github.com/FormidableLabs/victory/pull/2765))

## 36.8.5

### Patch Changes

- Replace instances of lodash.assign with Object.assign ([#2757](https://github.com/FormidableLabs/victory/pull/2757))

## 36.8.4

## 36.8.3

## 36.8.2

## 36.8.1

## 36.8.0

## 36.7.0

### Patch Changes

- Fix Date equality in axis ([#2642](https://github.com/FormidableLabs/victory/pull/2642))

## 36.6.12

### Patch Changes

- Add aria-hidden flag to svg for textsize util to fix accessibility issue ([#2661](https://github.com/FormidableLabs/victory/pull/2661))

## 36.6.11

## 36.6.10

### Patch Changes

- Setup NPM Provenance ([#2590](https://github.com/FormidableLabs/victory/pull/2590))

## 36.6.9

### Patch Changes

- Setup NPM Provenance ([#2587](https://github.com/FormidableLabs/victory/pull/2587))

* Setup NPM Provenance ([#2587](https://github.com/FormidableLabs/victory/pull/2587))

## 36.6.8

### Patch Changes

- Updated dependencies [[`c5b4f660c`](https://github.com/FormidableLabs/victory/commit/c5b4f660cb91d8d1979d216b846a44f0c5030ec1), [`1da86d186`](https://github.com/FormidableLabs/victory/commit/1da86d18615bf75db35cfc55cc8e3d5c0b5772b6)]:
  - victory-zoom-container@36.6.8
  - victory-stack@36.6.8
  - victory-area@36.6.8
  - victory-axis@36.6.8
  - victory-bar@36.6.8
  - victory-box-plot@36.6.8
  - victory-brush-container@36.6.8
  - victory-brush-line@36.6.8
  - victory-candlestick@36.6.8
  - victory-canvas@36.6.8
  - victory-chart@36.6.8
  - victory-core@36.6.8
  - victory-create-container@36.6.8
  - victory-cursor-container@36.6.8
  - victory-errorbar@36.6.8
  - victory-group@36.6.8
  - victory-histogram@36.6.8
  - victory-legend@36.6.8
  - victory-line@36.6.8
  - victory-pie@36.6.8
  - victory-polar-axis@36.6.8
  - victory-scatter@36.6.8
  - victory-selection-container@36.6.8
  - victory-shared-events@36.6.8
  - victory-tooltip@36.6.8
  - victory-voronoi@36.6.8
  - victory-voronoi-container@36.6.8

## 36.6.7

### Patch Changes

- Updated dependencies [[`3f476632f`](https://github.com/FormidableLabs/victory/commit/3f476632fcd41c31cb69fcfae74d1bbaaa78103d)]:
  - victory-line@36.6.7
  - victory-area@36.6.7
  - victory-axis@36.6.7
  - victory-bar@36.6.7
  - victory-box-plot@36.6.7
  - victory-brush-container@36.6.7
  - victory-brush-line@36.6.7
  - victory-candlestick@36.6.7
  - victory-canvas@36.6.7
  - victory-chart@36.6.7
  - victory-core@36.6.7
  - victory-create-container@36.6.7
  - victory-cursor-container@36.6.7
  - victory-errorbar@36.6.7
  - victory-group@36.6.7
  - victory-histogram@36.6.7
  - victory-legend@36.6.7
  - victory-pie@36.6.7
  - victory-polar-axis@36.6.7
  - victory-scatter@36.6.7
  - victory-selection-container@36.6.7
  - victory-shared-events@36.6.7
  - victory-stack@36.6.7
  - victory-tooltip@36.6.7
  - victory-voronoi@36.6.7
  - victory-voronoi-container@36.6.7
  - victory-zoom-container@36.6.7

## 36.6.6

### Patch Changes

- Updated dependencies [[`6c6764f73`](https://github.com/FormidableLabs/victory/commit/6c6764f734b9655170c75798b7fe1c6d9e63f2a5)]:
  - victory-brush-container@36.6.6
  - victory-cursor-container@36.6.6
  - victory-selection-container@36.6.6
  - victory-voronoi-container@36.6.6
  - victory-zoom-container@36.6.6
  - victory-area@36.6.6
  - victory-axis@36.6.6
  - victory-bar@36.6.6
  - victory-box-plot@36.6.6
  - victory-brush-line@36.6.6
  - victory-candlestick@36.6.6
  - victory-canvas@36.6.6
  - victory-chart@36.6.6
  - victory-core@36.6.6
  - victory-create-container@36.6.6
  - victory-errorbar@36.6.6
  - victory-group@36.6.6
  - victory-histogram@36.6.6
  - victory-legend@36.6.6
  - victory-line@36.6.6
  - victory-pie@36.6.6
  - victory-polar-axis@36.6.6
  - victory-scatter@36.6.6
  - victory-shared-events@36.6.6
  - victory-stack@36.6.6
  - victory-tooltip@36.6.6
  - victory-voronoi@36.6.6

## 36.6.5

### Patch Changes

- Updated dependencies [[`6f4972123`](https://github.com/FormidableLabs/victory/commit/6f49721238332bb5ee879571a45b34a04e44d416), [`6f4972123`](https://github.com/FormidableLabs/victory/commit/6f49721238332bb5ee879571a45b34a04e44d416)]:
  - victory-zoom-container@36.6.5
  - victory-core@36.6.5
  - victory-area@36.6.5
  - victory-axis@36.6.5
  - victory-bar@36.6.5
  - victory-box-plot@36.6.5
  - victory-brush-container@36.6.5
  - victory-brush-line@36.6.5
  - victory-candlestick@36.6.5
  - victory-canvas@36.6.5
  - victory-chart@36.6.5
  - victory-create-container@36.6.5
  - victory-cursor-container@36.6.5
  - victory-errorbar@36.6.5
  - victory-group@36.6.5
  - victory-histogram@36.6.5
  - victory-legend@36.6.5
  - victory-line@36.6.5
  - victory-pie@36.6.5
  - victory-polar-axis@36.6.5
  - victory-scatter@36.6.5
  - victory-selection-container@36.6.5
  - victory-shared-events@36.6.5
  - victory-stack@36.6.5
  - victory-tooltip@36.6.5
  - victory-voronoi@36.6.5
  - victory-voronoi-container@36.6.5

## 36.6.4

### Patch Changes

- Added explicit `any` type defs (fixes [#2358](https://github.com/FormidableLabs/victory/issues/2358)) ([`57ed0fe30`](https://github.com/FormidableLabs/victory/commit/57ed0fe304dbc8753da1126a02d44de8004e96aa))

* Allow data accessors to accept any data types (fixes [#2360](https://github.com/FormidableLabs/victory/issues/2360)) ([#2436](https://github.com/FormidableLabs/victory/pull/2436))

* Updated dependencies [[`57ed0fe30`](https://github.com/FormidableLabs/victory/commit/57ed0fe304dbc8753da1126a02d44de8004e96aa), [`9a6319cff`](https://github.com/FormidableLabs/victory/commit/9a6319cffbc480711b8c286dcae00575081170f0)]:
  - victory-canvas@36.6.4
  - victory-create-container@36.6.4
  - victory-selection-container@36.6.4
  - victory-voronoi-container@36.6.4
  - victory-zoom-container@36.6.4
  - victory-core@36.6.4
  - victory-area@36.6.4
  - victory-axis@36.6.4
  - victory-bar@36.6.4
  - victory-box-plot@36.6.4
  - victory-brush-container@36.6.4
  - victory-brush-line@36.6.4
  - victory-candlestick@36.6.4
  - victory-chart@36.6.4
  - victory-cursor-container@36.6.4
  - victory-errorbar@36.6.4
  - victory-group@36.6.4
  - victory-histogram@36.6.4
  - victory-legend@36.6.4
  - victory-line@36.6.4
  - victory-pie@36.6.4
  - victory-polar-axis@36.6.4
  - victory-scatter@36.6.4
  - victory-shared-events@36.6.4
  - victory-stack@36.6.4
  - victory-tooltip@36.6.4
  - victory-voronoi@36.6.4

## 36.6.3

### Patch Changes

- Do not generate \*.js.map sourcemaps (fixes [#2346](https://github.com/FormidableLabs/victory/issues/2346)) ([#2432](https://github.com/FormidableLabs/victory/pull/2432))

- Updated dependencies [[`4bfc65df5`](https://github.com/FormidableLabs/victory/commit/4bfc65df5a10aa6a10084882ed5c6d0d894dec6f)]:
  - victory-area@36.6.3
  - victory-axis@36.6.3
  - victory-bar@36.6.3
  - victory-box-plot@36.6.3
  - victory-brush-container@36.6.3
  - victory-brush-line@36.6.3
  - victory-candlestick@36.6.3
  - victory-canvas@36.6.3
  - victory-chart@36.6.3
  - victory-core@36.6.3
  - victory-create-container@36.6.3
  - victory-cursor-container@36.6.3
  - victory-errorbar@36.6.3
  - victory-group@36.6.3
  - victory-histogram@36.6.3
  - victory-legend@36.6.3
  - victory-line@36.6.3
  - victory-pie@36.6.3
  - victory-polar-axis@36.6.3
  - victory-scatter@36.6.3
  - victory-selection-container@36.6.3
  - victory-shared-events@36.6.3
  - victory-stack@36.6.3
  - victory-tooltip@36.6.3
  - victory-voronoi@36.6.3
  - victory-voronoi-container@36.6.3
  - victory-zoom-container@36.6.3

## 36.6.2

### Patch Changes

- Updated dependencies [[`877c16923`](https://github.com/FormidableLabs/victory/commit/877c169230c24ab02f570a21dca10a2dce0dcf4e)]:
  - victory-cursor-container@36.6.2
  - victory-area@36.6.2
  - victory-axis@36.6.2
  - victory-bar@36.6.2
  - victory-box-plot@36.6.2
  - victory-brush-container@36.6.2
  - victory-brush-line@36.6.2
  - victory-candlestick@36.6.2
  - victory-canvas@36.6.2
  - victory-chart@36.6.2
  - victory-core@36.6.2
  - victory-create-container@36.6.2
  - victory-errorbar@36.6.2
  - victory-group@36.6.2
  - victory-histogram@36.6.2
  - victory-legend@36.6.2
  - victory-line@36.6.2
  - victory-pie@36.6.2
  - victory-polar-axis@36.6.2
  - victory-scatter@36.6.2
  - victory-selection-container@36.6.2
  - victory-shared-events@36.6.2
  - victory-stack@36.6.2
  - victory-tooltip@36.6.2
  - victory-voronoi@36.6.2
  - victory-voronoi-container@36.6.2
  - victory-zoom-container@36.6.2

## 36.6.1

### Patch Changes

- Updated dependencies [[`f7d50fa38`](https://github.com/FormidableLabs/victory/commit/f7d50fa381998c068a8b91af9818a6bc726b0dcd), [`f7d50fa38`](https://github.com/FormidableLabs/victory/commit/f7d50fa381998c068a8b91af9818a6bc726b0dcd), [`d1f281104`](https://github.com/FormidableLabs/victory/commit/d1f281104c7598c43e220dafd57546ab03daeeb5)]:
  - victory-group@36.6.1
  - victory-stack@36.6.1
  - victory-core@36.6.1
  - victory-axis@36.6.1
  - victory-errorbar@36.6.1
  - victory-scatter@36.6.1
  - victory-cursor-container@36.6.1
  - victory-area@36.6.1
  - victory-bar@36.6.1
  - victory-box-plot@36.6.1
  - victory-brush-container@36.6.1
  - victory-brush-line@36.6.1
  - victory-candlestick@36.6.1
  - victory-canvas@36.6.1
  - victory-chart@36.6.1
  - victory-create-container@36.6.1
  - victory-histogram@36.6.1
  - victory-legend@36.6.1
  - victory-line@36.6.1
  - victory-pie@36.6.1
  - victory-polar-axis@36.6.1
  - victory-selection-container@36.6.1
  - victory-shared-events@36.6.1
  - victory-tooltip@36.6.1
  - victory-voronoi@36.6.1
  - victory-voronoi-container@36.6.1
  - victory-zoom-container@36.6.1

## 36.6.0

### Patch Changes

- Updated dependencies [[`0c827edb4`](https://github.com/FormidableLabs/victory/commit/0c827edb4daf6fa61ee2a561df27ddf89ccc649f), [`fed5a5072`](https://github.com/FormidableLabs/victory/commit/fed5a507299b337846eed3d873ec7eb91bc69668), [`f7bf134e5`](https://github.com/FormidableLabs/victory/commit/f7bf134e58bc1660c28f83f0eede3b19048d2656), [`a2f48555a`](https://github.com/FormidableLabs/victory/commit/a2f48555adfed15bdb004dc0793f197d90c950a2)]:
  - victory-box-plot@36.6.0
  - victory-core@36.6.0
  - victory-errorbar@36.6.0
  - victory-brush-container@36.6.0
  - victory-brush-line@36.6.0
  - victory-area@36.6.0
  - victory-axis@36.6.0
  - victory-bar@36.6.0
  - victory-candlestick@36.6.0
  - victory-canvas@36.6.0
  - victory-create-container@36.6.0
  - victory-cursor-container@36.6.0
  - victory-legend@36.6.0
  - victory-line@36.6.0
  - victory-pie@36.6.0
  - victory-polar-axis@36.6.0
  - victory-scatter@36.6.0
  - victory-selection-container@36.6.0
  - victory-shared-events@36.6.0
  - victory-stack@36.6.0
  - victory-tooltip@36.6.0
  - victory-voronoi@36.6.0
  - victory-voronoi-container@36.6.0
  - victory-zoom-container@36.6.0
  - victory-chart@36.6.0
  - victory-group@36.6.0
  - victory-histogram@36.6.0

## 36.5.3 and earlier

Change history for version 36.5.3 and earlier can be found in our root [CHANGELOG.md](https://github.com/FormidableLabs/victory/blob/main/CHANGELOG.md).
