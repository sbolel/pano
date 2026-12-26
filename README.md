# Pano.js

[![Build Status][build-image]][build-url]
[![License][license-image]][license-url]
[![NPM version][npm-image]][npm-url]
[![Code Style][code-style-image]][code-style-url]
[![NPM downloads][npm-downloads-image]][npm-url]

_Add multiple [Panolens.js](https://github.com/sbolel/panolens.js) 360-panoramic viewers to a page with ease._

* Requires [Panolens.js](https://github.com/sbolel/panolens.js), which is based on [Panolens.js](https://github.com/sbolel/panolens.js) by [pchen66](https://github.com/pchen66)
* Implements `PanoElement` and `PanoPage`

## Installation

You can either install via npm and include the scripts in your build process, or use a CDN.

* **Using npm packages**

  Install dependencies

    ```bash
    # with yarn
    yarn add pano

    # with npm
    npm install --save pano
    ```

  Import Pano

    ```js
    import * as Pano from 'pano'
    ```

* **Using the browser build**

  Serve both files from the same build and load the vendor file first.

  ```html
  <script src="./dist/pano-vendor.min.js"></script>
  <script src="./dist/pano.min.js"></script>
  ```

  Pano requires WebGL 2. When using the browser build without an existing Three.js global, Pano exposes its bundled Three.js as `window.THREE`. Use that instance for Three.js objects you add to a viewer. The npm module and CommonJS entrypoints instead share the application's installed Three.js r188 dependency.

### Extending a viewer

Use `Pano.PANOLENS` for objects added to a Pano viewer, including infospots. The npm builds also interoperate with an independently imported copy of the matching fork when both use the same Three.js instance. Keep module formats consistent. Browser builds carry the third-party notices inline.

```js
const page = new Pano.Page('pano')
const spot = new Pano.PANOLENS.Infospot(350)
spot.position.set(1000, 100, -2000)
page.panos[0].pano.add(spot)
page.init()
```

## Usage

1. Instantiate `Pano.Page` object

    ```js
    /** ES6 */
    import { Page } from 'pano'
    const panoPage = new Page('pano')
    panoPage.init()

    /** ES5 */
    var Pano = require('pano')
    var panoPage = new Pano.Page('pano')
    panoPage.init()
    ```

2. Add `<pano>` elemement HTML

    Give each `<pano>` element a block layout and include its `width`, `height`, and `src` attributes. The caption is optional. Captioned elements group the viewport and caption in a single full-width child so the caption stays below the canvas in block, flex and grid layouts. Pano’s `Element.container` remains the original host and its `viewer.container` refers to the rendering surface. Pano uses `position: relative` on static containers and `display: flow-root` on block containers so each settings overlay stays aligned with its own canvas. Existing grid and flex layouts are preserved.

    ```html
    <pano style="display: block" width="1024" height="512" src="https://sbolel.github.io/pano/img/588ca1b0bf_o.jpg" caption="Equirectangular Panorama"></pano>
    ```

1. Initialize all `<pano>` elements on the page

    ```js
    var panoPage = new Pano.Page('pano')
    panoPage.init()
    ```

## Local development

Use Node.js 24.15 or later on the 24 LTS line, or Node.js 26 or later. Install the exact lockfile with `node .yarn/releases/yarn-4.19.0.cjs install --immutable`, then run `npm run lint`, `npm test`, and `npm run build`.

The build runs `npm run test:dist` against the generated ESM, CommonJS and browser artifacts. After a build, open `test/settings.html` in desktop Chrome to check caption visibility, resizing, Settings isolation, reticle targeting and teardown. The first viewer defaults to flex. Use `?layout=grid` and `?layout=block` for the other layouts. The vendored archive was built from `sbolel/panolens.js@cd3221fc7f93225216c81b99bd0275476bb13f0b`.

The build uses the local Panolens package in `vendor/` and bundles it into all Pano entrypoints. To refresh it, run `npm ci` and `npm run build-closure` in the sibling panolens.js checkout, then run `npm pack --ignore-scripts --pack-destination /path/to/pano/vendor` there. Run the pinned Yarn CLI with `install` in Pano to refresh its lockfile and verify both projects together. The vendored package is a build dependency and is recorded in the lockfile by checksum, so Pano's CI can reproduce the build from its own checkout.

## Release history

The [GitHub v3.0.0 release](https://github.com/sbolel/pano/releases/tag/v3.0.0) is the 2023 release from commit [`4838dc3`](https://github.com/sbolel/pano/commit/4838dc3d63173dfd039de523a20ba74ea73e56bd). The [npm `pano@3.0.0` package](https://www.npmjs.com/package/pano/v/3.0.0) came from the 2026 build at [`2d50888`](https://github.com/sbolel/pano/commit/2d50888dba49fe3b4c2a3e770808f13ed553868a). Both releases retain their original addresses. Pano 4.0.0 uses a new version for the breaking changes since the 2023 GitHub release and gives future GitHub and npm releases a common version and source commit.

## Credits

* [prescottprue](http://github.com/prescottprue) - Webpack implementation, tests, coverage
* [pchen66](http://github.com/pchen66) - Original Panolens.js implementation

<!-- links -->

[npm-image]: https://img.shields.io/npm/v/pano.svg?style=flat-square
[npm-url]: https://npmjs.org/package/pano
[npm-downloads-image]: https://img.shields.io/npm/dm/pano.svg?style=flat-square
[build-image]: https://circleci.com/gh/sbolel/pano.svg?style=shield
[build-url]: https://circleci.com/gh/sbolel/pano
[daviddm-image]: https://img.shields.io/david/sbolel/pano.svg?style=flat-square
[daviddm-url]: https://david-dm.org/sbolel/pano
[climate-image]: https://img.shields.io/codeclimate/github/sbolel/pano.svg?style=flat-square
[climate-url]: https://img.shields.io/codeclimate/github/sbolel/pano.svg?style=flat-square
[coverage-image]: https://img.shields.io/codeclimate/coverage/github/sbolel/pano.svg?style=flat-square
[coverage-url]: https://img.shields.io/codeclimate/coverage/github/sbolel/pano.svg?style=flat-square
[license-image]: https://img.shields.io/npm/l/pano.svg?style=flat-square
[license-url]: https://github.com/sbolel/pano/blob/master/LICENSE
[code-style-image]: https://img.shields.io/badge/code%20style-standard-brightgreen.svg?style=flat-square
[code-style-url]: http://standardjs.com/
