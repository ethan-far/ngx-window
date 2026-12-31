## [Unreleased]

* Added the `forceVisible` option that shifts a window into the viewport when no configured placement fits, reported through `forcedVisible` on `placementChange`
* Added the `sizeToReference` option that sizes a window according to the current size of its reference element

## [0.5.2](https://github.com/ethan-far/ngx-window/compare/v0.5.1...v0.5.2) (2026-11-13)

* Added `getBestFit()` to measure current window content before opening and report the best placement with `fitsViewport`
* Fit checks measure automatic dimensions without opening the window or changing its visibility; pending checks reject with `AbortError` on close or destroy
* Added a closed-window fit check to the adaptive positioning demo and refreshed its documentation screenshots
* Added automatic npm publishing after successful main-branch CI, with trusted publishing, tested artifacts, and version checks

## [0.5.1](https://github.com/ethan-far/ngx-window/compare/v0.5.0...v0.5.1) (2026-05-01)

* Added `placementChange` to expose the resolved adaptive placement to consumers
* Added resolved placement metadata and a live placement indicator to the adaptive positioning demo

## [0.5.0](https://github.com/ethan-far/ngx-window/compare/v0.4.0...v0.5.0) (2026-05-01)

* Added opt-in adaptive viewport positioning with ordered fallback placements
* Fixed right and bottom aligned windows when the rendered size is not supplied up front
* Refreshed the demo application and added an adaptive positioning showcase page

## [0.4.0](https://github.com/ethan-far/ngx-window/compare/v0.3.0...v0.4.0) (2026-03-18)

* Angular 21 support

## [0.3.0](https://github.com/ethan-far/ngx-window/compare/v0.2.1...v0.3.0) (2025-12-02)

* Angular 20 support

## [0.2.1](https://github.com/ethan-far/ngx-window/compare/v0.1.0...v0.2.1) (2025-12-02)

* Angular 19 support
* Fixed dependencies versions that had vulnerabilities

## [0.1.0](https://github.com/ethan-far/ngx-window/compare/v0.0.10...v0.1.0) (2024-09-15)

* Angular 18 support
* Fixed dependencies versions that had vulnerabilities

## [0.0.9](https://github.com/ethan-far/ngx-window/compare/v0.0.9...v0.0.10) (2024-04-13)

* Angular 17 support
* Fixed dependencies versions that had vulnerabilities

## [0.0.9](https://github.com/ethan-far/ngx-window/compare/v0.0.7...v0.0.9) (2023-12-31)

* Fixed bug #26 - `<input>` elements' popups are not displayed when inside an `<ngx-window>`

## [0.0.7](https://github.com/ethan-far/ngx-window/compare/v0.0.6...v0.0.7) (2023-08-25)

* Angular 16 support

## 0.0.6 (2023-03-12)

* First stable release
