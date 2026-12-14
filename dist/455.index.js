import * as __WEBPACK_EXTERNAL_MODULE_node_child_process_7aa195c7__ from "node:child_process";
import * as __WEBPACK_EXTERNAL_MODULE_node_crypto_803ecaf5__ from "node:crypto";
import * as __WEBPACK_EXTERNAL_MODULE_node_fs_75ed2103__ from "node:fs";
import * as __WEBPACK_EXTERNAL_MODULE_node_path_02319fef__ from "node:path";
import * as __WEBPACK_EXTERNAL_MODULE_node_util_1f093676__ from "node:util";
import "node:os";
export const __webpack_esm_id__ = 455;
export const __webpack_esm_ids__ = [455];
export const __webpack_esm_modules__ = {

/***/ 6564
(module, __unused_webpack_exports, __webpack_require__) {

var x = (y) => {
	var x = {}; __webpack_require__.d(x, y); return x
} 
var y = (x) => (() => (x))
module.exports = x({ ["execFile"]: () => (__WEBPACK_EXTERNAL_MODULE_node_child_process_7aa195c7__.execFile), ["spawn"]: () => (__WEBPACK_EXTERNAL_MODULE_node_child_process_7aa195c7__.spawn) });

/***/ },

/***/ 2561
(module, __unused_webpack_exports, __webpack_require__) {

var x = (y) => {
	var x = {}; __webpack_require__.d(x, y); return x
} 
var y = (x) => (() => (x))
module.exports = x({ ["createHash"]: () => (__WEBPACK_EXTERNAL_MODULE_node_crypto_803ecaf5__.createHash), ["randomBytes"]: () => (__WEBPACK_EXTERNAL_MODULE_node_crypto_803ecaf5__.randomBytes), ["randomUUID"]: () => (__WEBPACK_EXTERNAL_MODULE_node_crypto_803ecaf5__.randomUUID) });

/***/ },

/***/ 9627
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE_node_fs_75ed2103__;

/***/ },

/***/ 5663
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE_node_path_02319fef__;

/***/ },

/***/ 4472
(module, __unused_webpack_exports, __webpack_require__) {

var x = (y) => {
	var x = {}; __webpack_require__.d(x, y); return x
} 
var y = (x) => (() => (x))
module.exports = x({ ["deprecate"]: () => (__WEBPACK_EXTERNAL_MODULE_node_util_1f093676__.deprecate), ["promisify"]: () => (__WEBPACK_EXTERNAL_MODULE_node_util_1f093676__.promisify), ["types"]: () => (__WEBPACK_EXTERNAL_MODULE_node_util_1f093676__.types) });

/***/ },

/***/ 8455
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  fs: () => (/* reexport */ external_node_fs_),
  path: () => (/* reexport */ external_node_path_)
});

// UNUSED EXPORTS: child_process, crypto, os, stream, util

// EXTERNAL MODULE: external "node:child_process"
var external_node_child_process_ = __webpack_require__(6564);
// EXTERNAL MODULE: external "node:crypto"
var external_node_crypto_ = __webpack_require__(2561);
// EXTERNAL MODULE: external "node:fs"
var external_node_fs_ = __webpack_require__(9627);
;// external "node:os"

// EXTERNAL MODULE: external "node:path"
var external_node_path_ = __webpack_require__(5663);
// EXTERNAL MODULE: external "node:stream"
var external_node_stream_ = __webpack_require__(9068);
// EXTERNAL MODULE: external "node:util"
var external_node_util_ = __webpack_require__(4472);
;// ./node_modules/@anthropic-ai/sdk/internal/node.mjs
/**
 * The one module under `src/` that may import Node built-ins (eslint enforces this).
 * The package.json `browser` field swaps it for `./node.browser`, so only touch its
 * exports on code paths that run on Node-compatible runtimes.
 */








//# sourceMappingURL=node.mjs.map

/***/ }

};

//# sourceMappingURL=455.index.js.map