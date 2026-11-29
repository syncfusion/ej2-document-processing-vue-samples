/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./Samples/pdf/split-pdf/main.js"
/*!***************************************!*\
  !*** ./Samples/pdf/split-pdf/main.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/pdf/split-pdf/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/main.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css"
/*!***********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************/
(module, exports, __webpack_require__) {

eval("{// Imports\nvar ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\nexports = ___CSS_LOADER_API_IMPORT___(true);\n// Module\nexports.push([module.id, \"\\n.control-section[data-v-82099fe0] { font-size: 14px; padding: 15px;\\n}\\n.pdf-container[data-v-82099fe0] { display: flex; flex-direction: column; gap: 20px; max-width: none;\\n}\\n.file-upload[data-v-82099fe0] { display: flex; align-items: center; gap: 12px;\\n}\\n.file-upload input[type=\\\"file\\\"][data-v-82099fe0] { position: absolute !important; left: -9999px !important; width: 0 !important; height: 0 !important; opacity: 0 !important;\\n}\\n.choose-file-btn[data-v-82099fe0] { display: inline-block; padding: 6px 12px; border: 1px solid #ccc; border-radius: 4px; cursor: pointer; min-width: 150px;\\n}\\n#splitBtn[data-v-82099fe0] { min-width: 150px;\\n}\\n.radio-group[data-v-82099fe0] { display: flex; align-items: center; gap: 28px; margin-top: 8px;\\n}\\n.pdf-container label[data-v-82099fe0] { display: block; margin-bottom: 5px;\\n}\\n.range-group[data-v-82099fe0], .filecount-group[data-v-82099fe0], .pagecount-group[data-v-82099fe0] { display: inline-flex; align-items: center; gap: 12px; white-space: nowrap;\\n}\\n.file-name[data-v-82099fe0] { color: #6b7280;\\n}\\n.split-label[data-v-82099fe0] {\\n    margin-bottom: 20px;\\n}\\n\", \"\",{\"version\":3,\"sources\":[\"App.vue\"],\"names\":[],\"mappings\":\";AACA,oCAAoC,eAAe,EAAE,aAAa;AAClE;AACA,kCAAkC,aAAa,EAAE,sBAAsB,EAAE,SAAS,EAAE,eAAe;AACnG;AACA,gCAAgC,aAAa,EAAE,mBAAmB,EAAE,SAAS;AAC7E;AACA,mDAAmD,6BAA6B,EAAE,wBAAwB,EAAE,mBAAmB,EAAE,oBAAoB,EAAE,qBAAqB;AAC5K;AACA,oCAAoC,qBAAqB,EAAE,iBAAiB,EAAE,sBAAsB,EAAE,kBAAkB,EAAE,eAAe,EAAE,gBAAgB;AAC3J;AACA,6BAA6B,gBAAgB;AAC7C;AACA,gCAAgC,aAAa,EAAE,mBAAmB,EAAE,SAAS,EAAE,eAAe;AAC9F;AACA,wCAAwC,cAAc,EAAE,kBAAkB;AAC1E;AACA,sGAAsG,oBAAoB,EAAE,mBAAmB,EAAE,SAAS,EAAE,mBAAmB;AAC/K;AACA,8BAA8B,cAAc;AAC5C;AACA;IACI,mBAAmB;AACvB\",\"file\":\"App.vue\",\"sourcesContent\":[\"\\n.control-section[data-v-82099fe0] { font-size: 14px; padding: 15px;\\n}\\n.pdf-container[data-v-82099fe0] { display: flex; flex-direction: column; gap: 20px; max-width: none;\\n}\\n.file-upload[data-v-82099fe0] { display: flex; align-items: center; gap: 12px;\\n}\\n.file-upload input[type=\\\"file\\\"][data-v-82099fe0] { position: absolute !important; left: -9999px !important; width: 0 !important; height: 0 !important; opacity: 0 !important;\\n}\\n.choose-file-btn[data-v-82099fe0] { display: inline-block; padding: 6px 12px; border: 1px solid #ccc; border-radius: 4px; cursor: pointer; min-width: 150px;\\n}\\n#splitBtn[data-v-82099fe0] { min-width: 150px;\\n}\\n.radio-group[data-v-82099fe0] { display: flex; align-items: center; gap: 28px; margin-top: 8px;\\n}\\n.pdf-container label[data-v-82099fe0] { display: block; margin-bottom: 5px;\\n}\\n.range-group[data-v-82099fe0], .filecount-group[data-v-82099fe0], .pagecount-group[data-v-82099fe0] { display: inline-flex; align-items: center; gap: 12px; white-space: nowrap;\\n}\\n.file-name[data-v-82099fe0] { color: #6b7280;\\n}\\n.split-label[data-v-82099fe0] {\\n    margin-bottom: 20px;\\n}\\n\"]}]);\n// Exports\nmodule.exports = exports;\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=script&lang=ts"
/*!**************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=script&lang=ts ***!
  \**************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_vue_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-vue-buttons */ \"./node_modules/@syncfusion/ej2-vue-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_vue_inputs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-vue-inputs */ \"./node_modules/@syncfusion/ej2-vue-inputs/index.js\");\n/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @syncfusion/ej2-pdf */ \"./node_modules/@syncfusion/ej2-pdf/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n\nvar DEFAULT_PDF_NAME = 'pdf-succinctly.pdf';\nvar DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: 'SplitPdf',\n    components: {\n        'ejs-button': _syncfusion_ej2_vue_buttons__WEBPACK_IMPORTED_MODULE_1__.ButtonComponent,\n        'ejs-radiobutton': _syncfusion_ej2_vue_buttons__WEBPACK_IMPORTED_MODULE_1__.RadioButtonComponent,\n        'ejs-numerictextbox': _syncfusion_ej2_vue_inputs__WEBPACK_IMPORTED_MODULE_2__.NumericTextBoxComponent\n    },\n    setup: function () {\n        var splitOption = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('fixed');\n        var fromPageValue = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(1);\n        var toPageValue = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(1);\n        var fileCountValue = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(2);\n        var pagesPerFileValue = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(1);\n        var fileName = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(DEFAULT_PDF_NAME);\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var fileInput = document.getElementById('fileUpload');\n            if (fileInput) {\n                fileInput.addEventListener('change', function () {\n                    var _a;\n                    var selectedFile = (_a = fileInput.files) === null || _a === void 0 ? void 0 : _a[0];\n                    fileName.value = (selectedFile === null || selectedFile === void 0 ? void 0 : selectedFile.name) || DEFAULT_PDF_NAME;\n                });\n            }\n        });\n        function onSplitOptionChange(args) {\n            if (args && args.value) {\n                splitOption.value = args.value;\n            }\n        }\n        function splitPdf() {\n            return __awaiter(this, void 0, void 0, function () {\n                var bytes, pdf, total, from, to, startIndex, endIndex, n, ranges, per, err_1;\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0:\n                            _a.trys.push([0, 2, , 3]);\n                            return [4 /*yield*/, getInputPdfBytes()];\n                        case 1:\n                            bytes = _a.sent();\n                            pdf = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfDocument(bytes);\n                            pdf.splitEvent = function (_sender, args) {\n                                var part = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfDocument(args.pdfData);\n                                part.save(\"SplittedDoc_\".concat(args.index + 1, \".pdf\"));\n                                part.destroy();\n                            };\n                            total = pdf.pageCount || 0;\n                            if (total <= 0) {\n                                pdf.destroy();\n                                alert('The input PDF has no pages.');\n                                return [2 /*return*/];\n                            }\n                            if (splitOption.value === 'fixed') {\n                                from = fromPageValue.value;\n                                to = toPageValue.value;\n                                if (isNaN(from) || isNaN(to) || from < 1 || to < from || to > total) {\n                                    alert(\"Please enter a valid page range between 1 and \".concat(total, \".\"));\n                                    pdf.destroy();\n                                    return [2 /*return*/];\n                                }\n                                startIndex = from - 1;\n                                endIndex = to - 1;\n                                pdf.splitByPageRanges([[startIndex, endIndex]]);\n                            }\n                            else if (splitOption.value === 'fileCount') {\n                                n = Math.max(1, fileCountValue.value);\n                                ranges = buildRangesForFileCount(total, n);\n                                pdf.splitByPageRanges(ranges);\n                            }\n                            else if (splitOption.value === 'pageCount') {\n                                per = Math.max(1, pagesPerFileValue.value);\n                                pdf.splitByFixedNumber(per);\n                            }\n                            pdf.destroy();\n                            return [3 /*break*/, 3];\n                        case 2:\n                            err_1 = _a.sent();\n                            console.error(err_1);\n                            alert((err_1 === null || err_1 === void 0 ? void 0 : err_1.message) || 'Failed to split PDF.');\n                            return [3 /*break*/, 3];\n                        case 3: return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        function getInputPdfBytes() {\n            var _a;\n            return __awaiter(this, void 0, void 0, function () {\n                var fileInput, chosen, buf_1, res, buf;\n                return __generator(this, function (_b) {\n                    switch (_b.label) {\n                        case 0:\n                            fileInput = document.getElementById('fileUpload');\n                            chosen = (_a = fileInput === null || fileInput === void 0 ? void 0 : fileInput.files) === null || _a === void 0 ? void 0 : _a[0];\n                            if (!chosen) return [3 /*break*/, 2];\n                            return [4 /*yield*/, chosen.arrayBuffer()];\n                        case 1:\n                            buf_1 = _b.sent();\n                            return [2 /*return*/, new Uint8Array(buf_1)];\n                        case 2: return [4 /*yield*/, fetch(DEFAULT_PDF_URL, { cache: 'no-cache' })];\n                        case 3:\n                            res = _b.sent();\n                            if (!res.ok)\n                                throw new Error(\"Failed to fetch default PDF: \".concat(res.status, \" \").concat(res.statusText));\n                            return [4 /*yield*/, res.arrayBuffer()];\n                        case 4:\n                            buf = _b.sent();\n                            return [2 /*return*/, new Uint8Array(buf)];\n                    }\n                });\n            });\n        }\n        function buildRangesForFileCount(totalPages, numberOfFiles) {\n            var ranges = [];\n            var per = Math.ceil(totalPages / Math.max(1, numberOfFiles));\n            var start = 0;\n            while (start < totalPages) {\n                var end = Math.min(start + per - 1, totalPages - 1);\n                ranges.push([start, end]);\n                start = end + 1;\n            }\n            return ranges;\n        }\n        return {\n            splitOption: splitOption,\n            fromPageValue: fromPageValue,\n            toPageValue: toPageValue,\n            fileCountValue: fileCountValue,\n            pagesPerFileValue: pagesPerFileValue,\n            fileName: fileName,\n            onSplitOptionChange: onSplitOptionChange,\n            splitPdf: splitPdf\n        };\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true"
/*!**************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nvar _hoisted_1 = { class: \"control-section\" };\nvar _hoisted_2 = { class: \"pdf-container\" };\nvar _hoisted_3 = { class: \"file-upload\" };\nvar _hoisted_4 = {\n    id: \"fileName\",\n    \"aria-live\": \"polite\",\n    class: \"file-name\"\n};\nvar _hoisted_5 = {\n    class: \"radio-group\",\n    role: \"radiogroup\",\n    \"aria-label\": \"Split options\"\n};\nvar _hoisted_6 = { id: \"fileCountSection\" };\nvar _hoisted_7 = { class: \"filecount-group\" };\nvar _hoisted_8 = { id: \"pageCountSection\" };\nvar _hoisted_9 = { class: \"pagecount-group\" };\nvar _hoisted_10 = { id: \"rangeSection\" };\nvar _hoisted_11 = { class: \"range-group\" };\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    var _component_ejs_radiobutton = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"ejs-radiobutton\");\n    var _component_ejs_numerictextbox = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"ejs-numerictextbox\");\n    var _component_ejs_button = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"ejs-button\");\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", _hoisted_1, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_2, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_3, [\n                _cache[4] || (_cache[4] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", {\n                    type: \"file\",\n                    id: \"fileUpload\",\n                    accept: \".pdf,application/pdf\"\n                }, null, -1 /* HOISTED */)),\n                _cache[5] || (_cache[5] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", {\n                    for: \"fileUpload\",\n                    class: \"e-btn file-btn choose-file-btn\"\n                }, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, \"Choose File\")\n                ], -1 /* HOISTED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", _hoisted_4, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(_ctx.fileName), 1 /* TEXT */)\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", null, [\n                _cache[6] || (_cache[6] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", {\n                    class: \"split-label\",\n                    style: { \"margin-bottom\": \"20px\", \"display\": \"block\" }\n                }, \"Select the below options to split by:\", -1 /* HOISTED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_5, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_radiobutton, {\n                        label: \"Fixed Range\",\n                        name: \"splitOption\",\n                        value: \"fixed\",\n                        checked: _ctx.splitOption === 'fixed',\n                        onChange: _ctx.onSplitOptionChange\n                    }, null, 8 /* PROPS */, [\"checked\", \"onChange\"]),\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_radiobutton, {\n                        label: \"File Count\",\n                        name: \"splitOption\",\n                        value: \"fileCount\",\n                        checked: _ctx.splitOption === 'fileCount',\n                        onChange: _ctx.onSplitOptionChange\n                    }, null, 8 /* PROPS */, [\"checked\", \"onChange\"]),\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_radiobutton, {\n                        label: \"Page Count\",\n                        name: \"splitOption\",\n                        value: \"pageCount\",\n                        checked: _ctx.splitOption === 'pageCount',\n                        onChange: _ctx.onSplitOptionChange\n                    }, null, 8 /* PROPS */, [\"checked\", \"onChange\"])\n                ])\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_6, [\n                _cache[7] || (_cache[7] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", { for: \"fileCountInput\" }, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, \"Number of files\")\n                ], -1 /* HOISTED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_7, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_numerictextbox, {\n                        id: \"fileCountInput\",\n                        modelValue: _ctx.fileCountValue,\n                        \"onUpdate:modelValue\": _cache[0] || (_cache[0] = function ($event) { return ((_ctx.fileCountValue) = $event); }),\n                        min: 1,\n                        step: 1,\n                        format: \"n0\",\n                        width: \"120px\",\n                        showSpinButton: true\n                    }, null, 8 /* PROPS */, [\"modelValue\"])\n                ])\n            ], 512 /* NEED_PATCH */), [\n                [vue__WEBPACK_IMPORTED_MODULE_0__.vShow, _ctx.splitOption === 'fileCount']\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_8, [\n                _cache[8] || (_cache[8] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", { for: \"pagesPerFileInput\" }, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, \"Pages per file\")\n                ], -1 /* HOISTED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_9, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_numerictextbox, {\n                        id: \"pagesPerFileInput\",\n                        modelValue: _ctx.pagesPerFileValue,\n                        \"onUpdate:modelValue\": _cache[1] || (_cache[1] = function ($event) { return ((_ctx.pagesPerFileValue) = $event); }),\n                        min: 1,\n                        step: 1,\n                        format: \"n0\",\n                        width: \"120px\",\n                        showSpinButton: true\n                    }, null, 8 /* PROPS */, [\"modelValue\"])\n                ])\n            ], 512 /* NEED_PATCH */), [\n                [vue__WEBPACK_IMPORTED_MODULE_0__.vShow, _ctx.splitOption === 'pageCount']\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_10, [\n                _cache[11] || (_cache[11] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", {\n                    class: \"split-label\",\n                    style: { \"margin-bottom\": \"20px\", \"display\": \"block\" }\n                }, \"Enter page ranges to split:\", -1 /* HOISTED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_11, [\n                    _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", { for: \"fromPage\" }, \"From\", -1 /* HOISTED */)),\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_numerictextbox, {\n                        id: \"fromPage\",\n                        modelValue: _ctx.fromPageValue,\n                        \"onUpdate:modelValue\": _cache[2] || (_cache[2] = function ($event) { return ((_ctx.fromPageValue) = $event); }),\n                        min: 1,\n                        step: 1,\n                        format: \"n0\",\n                        width: \"120px\",\n                        placeholder: \"From\",\n                        showSpinButton: true\n                    }, null, 8 /* PROPS */, [\"modelValue\"]),\n                    _cache[10] || (_cache[10] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", { for: \"toPage\" }, \"To\", -1 /* HOISTED */)),\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_numerictextbox, {\n                        id: \"toPage\",\n                        modelValue: _ctx.toPageValue,\n                        \"onUpdate:modelValue\": _cache[3] || (_cache[3] = function ($event) { return ((_ctx.toPageValue) = $event); }),\n                        min: 1,\n                        step: 1,\n                        format: \"n0\",\n                        width: \"120px\",\n                        placeholder: \"To\",\n                        showSpinButton: true\n                    }, null, 8 /* PROPS */, [\"modelValue\"])\n                ])\n            ], 512 /* NEED_PATCH */), [\n                [vue__WEBPACK_IMPORTED_MODULE_0__.vShow, _ctx.splitOption === 'fixed']\n            ]),\n            _cache[13] || (_cache[13] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { style: { \"margin-top\": \"10px\" } }, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \" Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document. \")\n            ], -1 /* HOISTED */)),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", null, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_button, {\n                    id: \"splitBtn\",\n                    isPrimary: false,\n                    onClick: _ctx.splitPdf\n                }, {\n                    default: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () { return _cache[12] || (_cache[12] = [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\"Split PDF\")\n                    ]); }),\n                    _: 1 /* STABLE */\n                }, 8 /* PROPS */, [\"onClick\"])\n            ])\n        ]),\n        _cache[14] || (_cache[14] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"action-description\\\" data-v-82099fe0><p data-v-82099fe0> This sample demonstrates how to split the pages of a PDF into multiple PDF documents. </p></div><div id=\\\"description\\\" data-v-82099fe0><p data-v-82099fe0>This sample demonstrates the comprehensive PDF splitting and document division features of the Syncfusion JavaScript PDF Library. It showcases how to split large PDF documents into smaller files using multiple strategies: fixed page ranges, even file distribution, and fixed pages per file. The sample demonstrates flexible document partitioning for managing large documents, creating file size-optimized PDFs, and organizing document content.</p><p data-v-82099fe0><strong data-v-82099fe0>Key Features</strong></p><ul data-v-82099fe0><li data-v-82099fe0><strong data-v-82099fe0>Fixed range splitting</strong> - Split PDF documents by specifying exact page ranges (e.g., pages 1-5 into one file).</li><li data-v-82099fe0><strong data-v-82099fe0>File count splitting</strong> - Divide a PDF into a specific number of files with evenly distributed pages.</li><li data-v-82099fe0><strong data-v-82099fe0>Page count splitting</strong> - Split PDF documents based on a fixed number of pages per output file.</li><li data-v-82099fe0><strong data-v-82099fe0>Selective page extraction</strong> - Extract specific pages into separate documents.</li><li data-v-82099fe0><strong data-v-82099fe0>Batch splitting</strong> - Split multiple pages or sections efficiently.</li><li data-v-82099fe0><strong data-v-82099fe0>File size optimization</strong> - Create manageable file sizes from large PDF documents.</li></ul><p data-v-82099fe0><strong data-v-82099fe0>Documentation Links</strong></p><ul data-v-82099fe0><li data-v-82099fe0><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents\\\" data-v-82099fe0>Split PDF</a></li><li data-v-82099fe0><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents#splitting-a-specified-range-of-pages\\\" data-v-82099fe0>Splitting by Page Range</a></li><li data-v-82099fe0><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents#splitting-by-a-fixed-number-of-pages\\\" data-v-82099fe0>Splitting by Page Count</a></li></ul><p data-v-82099fe0><strong data-v-82099fe0>More Resources</strong></p><ul data-v-82099fe0><li data-v-82099fe0><a target=\\\"_blank\\\" href=\\\"https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview\\\" data-v-82099fe0>JavaScript PDF Library API Reference</a></li><li data-v-82099fe0><a target=\\\"_blank\\\" href=\\\"https://www.syncfusion.com/document-sdk/javascript-pdf-library\\\" data-v-82099fe0>JavaScript PDF Library Overview</a></li></ul></div>\", 2))\n    ]));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/pdf/split-pdf/App.vue"
/*!***************************************!*\
  !*** ./Samples/pdf/split-pdf/App.vue ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_82099fe0_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true */ \"./Samples/pdf/split-pdf/App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/pdf/split-pdf/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _App_vue_vue_type_style_index_0_id_82099fe0_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css */ \"./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_82099fe0_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__scopeId',\"data-v-82099fe0\"],['__file',\"Samples/pdf/split-pdf/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/split-pdf/App.vue?vue&type=script&lang=ts"
/*!***************************************************************!*\
  !*** ./Samples/pdf/split-pdf/App.vue?vue&type=script&lang=ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/split-pdf/App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true"
/*!*****************************************************************************************!*\
  !*** ./Samples/pdf/split-pdf/App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_82099fe0_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_82099fe0_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=template&id=82099fe0&scoped=true&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css"
/*!***********************************************************************************************!*\
  !*** ./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css ***!
  \***********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_82099fe0_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader/index.js!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css */ \"./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css\");\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_82099fe0_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_82099fe0_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};\n/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_82099fe0_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== \"default\") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_82099fe0_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__[__WEBPACK_IMPORT_KEY__]\n/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?\n}");

/***/ },

/***/ "./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css"
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{// style-loader: Adds some css to the DOM by adding a <style> tag\n\n// load the styles\nvar content = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css */ \"./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/split-pdf/App.vue?vue&type=style&index=0&id=82099fe0&scoped=true&lang=css\");\nif(content.__esModule) content = content.default;\nif(typeof content === 'string') content = [[module.id, content, '']];\nif(content.locals) module.exports = content.locals;\n// add the styles to the DOM\nvar add = (__webpack_require__(/*! !../../../node_modules/vue-style-loader/lib/addStylesClient.js */ \"./node_modules/vue-style-loader/lib/addStylesClient.js\")[\"default\"])\nvar update = add(\"10303e73\", content, false, {});\n// Hot Module Replacement\nif(false) // removed by dead control flow\n{}\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/split-pdf/App.vue?./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"pdf/split-pdf/main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(self["webpackChunkej2_document_processing_vue_samples"]) ? self["webpackChunkej2_document_processing_vue_samples"] : (self["webpackChunkej2_document_processing_vue_samples"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/pdf/split-pdf/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;