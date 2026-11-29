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

/***/ "./Samples/pdf/find-text/main.js"
/*!***************************************!*\
  !*** ./Samples/pdf/find-text/main.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/pdf/find-text/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/main.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css"
/*!***********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************/
(module, exports, __webpack_require__) {

eval("{// Imports\nvar ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\nexports = ___CSS_LOADER_API_IMPORT___(true);\n// Module\nexports.push([module.id, \"\\ntable[data-v-e555f1dc] {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\ntd[data-v-e555f1dc] {\\n  vertical-align: top;\\n}\\nlabel[data-v-e555f1dc] {\\n  display: block;\\n  margin-bottom: 10px;\\n  font-weight: 500;\\n}\\n#searchText[data-v-e555f1dc] {\\n  margin-left: 15px;\\n  margin-bottom: 10px;\\n  width: 200px;\\n}\\ntextarea[data-v-e555f1dc] {\\n  width: 100%;\\n  height: 100px;\\n  resize: vertical;\\n}\\n.error[data-v-e555f1dc] {\\n  color: #d32f2f;\\n  margin-top: 10px;\\n  padding: 10px;\\n  background-color: #ffebee;\\n  border-radius: 4px;\\n  display: none;\\n}\\n.success[data-v-e555f1dc] {\\n  color: #388e3c;\\n  margin-top: 10px;\\n  padding: 10px;\\n  background-color: #e8f5e9;\\n  border-radius: 4px;\\n  display: none;\\n}\\n.choose-btn[data-v-e555f1dc] {\\n  margin-top: 15px;\\n  max-width: 150px;\\n  display: inline-flex;\\n}\\n.file-input[data-v-e555f1dc] {\\n  position: absolute;\\n  width: 1px;\\n  height: 1px;\\n  padding: 0;\\n  margin: -1px;\\n  overflow: hidden;\\n  clip: rect(0, 0, 0, 0);\\n  border: 0;\\n}\\n.file-name[data-v-e555f1dc] {\\n  color: #6b7280;\\n  margin-left: 8px;\\n}\\n#findBtn[data-v-e555f1dc] {\\n  width: 150px;\\n  margin-bottom: 15px;\\n}\\n.text-class[data-v-e555f1dc] {\\n  font-weight: bold;\\n}\\n\", \"\",{\"version\":3,\"sources\":[\"App.vue\"],\"names\":[],\"mappings\":\";AACA;EACE,WAAW;EACX,yBAAyB;AAC3B;AACA;EACE,mBAAmB;AACrB;AACA;EACE,cAAc;EACd,mBAAmB;EACnB,gBAAgB;AAClB;AACA;EACE,iBAAiB;EACjB,mBAAmB;EACnB,YAAY;AACd;AACA;EACE,WAAW;EACX,aAAa;EACb,gBAAgB;AAClB;AACA;EACE,cAAc;EACd,gBAAgB;EAChB,aAAa;EACb,yBAAyB;EACzB,kBAAkB;EAClB,aAAa;AACf;AACA;EACE,cAAc;EACd,gBAAgB;EAChB,aAAa;EACb,yBAAyB;EACzB,kBAAkB;EAClB,aAAa;AACf;AACA;EACE,gBAAgB;EAChB,gBAAgB;EAChB,oBAAoB;AACtB;AACA;EACE,kBAAkB;EAClB,UAAU;EACV,WAAW;EACX,UAAU;EACV,YAAY;EACZ,gBAAgB;EAChB,sBAAsB;EACtB,SAAS;AACX;AACA;EACE,cAAc;EACd,gBAAgB;AAClB;AACA;EACE,YAAY;EACZ,mBAAmB;AACrB;AACA;EACE,iBAAiB;AACnB\",\"file\":\"App.vue\",\"sourcesContent\":[\"\\ntable[data-v-e555f1dc] {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\ntd[data-v-e555f1dc] {\\n  vertical-align: top;\\n}\\nlabel[data-v-e555f1dc] {\\n  display: block;\\n  margin-bottom: 10px;\\n  font-weight: 500;\\n}\\n#searchText[data-v-e555f1dc] {\\n  margin-left: 15px;\\n  margin-bottom: 10px;\\n  width: 200px;\\n}\\ntextarea[data-v-e555f1dc] {\\n  width: 100%;\\n  height: 100px;\\n  resize: vertical;\\n}\\n.error[data-v-e555f1dc] {\\n  color: #d32f2f;\\n  margin-top: 10px;\\n  padding: 10px;\\n  background-color: #ffebee;\\n  border-radius: 4px;\\n  display: none;\\n}\\n.success[data-v-e555f1dc] {\\n  color: #388e3c;\\n  margin-top: 10px;\\n  padding: 10px;\\n  background-color: #e8f5e9;\\n  border-radius: 4px;\\n  display: none;\\n}\\n.choose-btn[data-v-e555f1dc] {\\n  margin-top: 15px;\\n  max-width: 150px;\\n  display: inline-flex;\\n}\\n.file-input[data-v-e555f1dc] {\\n  position: absolute;\\n  width: 1px;\\n  height: 1px;\\n  padding: 0;\\n  margin: -1px;\\n  overflow: hidden;\\n  clip: rect(0, 0, 0, 0);\\n  border: 0;\\n}\\n.file-name[data-v-e555f1dc] {\\n  color: #6b7280;\\n  margin-left: 8px;\\n}\\n#findBtn[data-v-e555f1dc] {\\n  width: 150px;\\n  margin-bottom: 15px;\\n}\\n.text-class[data-v-e555f1dc] {\\n  font-weight: bold;\\n}\\n\"]}]);\n// Exports\nmodule.exports = exports;\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=script&lang=ts"
/*!**************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=script&lang=ts ***!
  \**************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_pdf_data_extract__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-pdf-data-extract */ \"./node_modules/@syncfusion/ej2-pdf-data-extract/index.js\");\n/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-pdf */ \"./node_modules/@syncfusion/ej2-pdf/index.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    setup: function () {\n        var _this = this;\n        var DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';\n        var DEFAULT_FILENAME = 'PDF Succinctly.pdf';\n        var selectedFile = null;\n        var currentPdfUrl = DEFAULT_PDF_URL;\n        // Refs\n        var fileInputRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var searchTextInputRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var resultTextareaRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var errorMessageRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var successMessageRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var matchCaseCheckboxRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var wholeWordCheckboxRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var findBtnRef = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();\n        var filenameDisplay = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(DEFAULT_FILENAME);\n        // File input change handler\n        var handleFileChange = function () {\n            var _a, _b;\n            var file = (_b = (_a = fileInputRef.value) === null || _a === void 0 ? void 0 : _a.files) === null || _b === void 0 ? void 0 : _b[0];\n            if (file) {\n                selectedFile = file;\n                filenameDisplay.value = file.name;\n                clearMessages();\n            }\n        };\n        // Helper function to read file as bytes\n        var readFileAsBytes = function (file) {\n            return new Promise(function (resolve, reject) {\n                var reader = new FileReader();\n                reader.onload = function () {\n                    if (reader.result instanceof ArrayBuffer) {\n                        resolve(new Uint8Array(reader.result));\n                    }\n                    else {\n                        reject(new Error('Failed to read file'));\n                    }\n                };\n                reader.onerror = function () {\n                    reject(new Error('File reading error'));\n                };\n                reader.readAsArrayBuffer(file);\n            });\n        };\n        // Helper function to fetch PDF from URL\n        var readFromPdfResources = function (url) { return __awaiter(_this, void 0, void 0, function () {\n            var res, buf;\n            return __generator(this, function (_a) {\n                switch (_a.label) {\n                    case 0: return [4 /*yield*/, fetch(url)];\n                    case 1:\n                        res = _a.sent();\n                        if (!res.ok) {\n                            throw new Error(\"Failed to fetch PDF: \".concat(res.status, \" \").concat(res.statusText));\n                        }\n                        return [4 /*yield*/, res.arrayBuffer()];\n                    case 2:\n                        buf = _a.sent();\n                        return [2 /*return*/, new Uint8Array(buf)];\n                }\n            });\n        }); };\n        // Helper function to show error message\n        var showError = function (message) {\n            if (errorMessageRef.value) {\n                errorMessageRef.value.textContent = message;\n                errorMessageRef.value.style.display = 'block';\n            }\n            if (successMessageRef.value) {\n                successMessageRef.value.style.display = 'none';\n            }\n        };\n        // Helper function to show success message\n        var showSuccess = function (message) {\n            if (successMessageRef.value) {\n                successMessageRef.value.textContent = message;\n                successMessageRef.value.style.display = 'block';\n            }\n            if (errorMessageRef.value) {\n                errorMessageRef.value.style.display = 'none';\n            }\n        };\n        // Helper function to clear messages\n        var clearMessages = function () {\n            if (errorMessageRef.value) {\n                errorMessageRef.value.style.display = 'none';\n                errorMessageRef.value.textContent = '';\n            }\n            if (successMessageRef.value) {\n                successMessageRef.value.style.display = 'none';\n                successMessageRef.value.textContent = '';\n            }\n        };\n        // Find text button click handler\n        var handleFindText = function () { return __awaiter(_this, void 0, void 0, function () {\n            var searchText, pdfBytes, pdf, extractor, options, results, occurrences_1, totalMatches_1, resultText_1, error_1, errorMsg;\n            var _a, _b, _c;\n            return __generator(this, function (_d) {\n                switch (_d.label) {\n                    case 0:\n                        searchText = ((_a = searchTextInputRef.value) === null || _a === void 0 ? void 0 : _a.value.trim()) || '';\n                        if (!searchText) {\n                            showError('Please enter text to search.');\n                            return [2 /*return*/];\n                        }\n                        clearMessages();\n                        if (resultTextareaRef.value) {\n                            resultTextareaRef.value.value = '';\n                        }\n                        _d.label = 1;\n                    case 1:\n                        _d.trys.push([1, 6, , 7]);\n                        pdfBytes = void 0;\n                        if (!selectedFile) return [3 /*break*/, 3];\n                        return [4 /*yield*/, readFileAsBytes(selectedFile)];\n                    case 2:\n                        pdfBytes = _d.sent();\n                        return [3 /*break*/, 5];\n                    case 3: return [4 /*yield*/, readFromPdfResources(currentPdfUrl)];\n                    case 4:\n                        pdfBytes = _d.sent();\n                        _d.label = 5;\n                    case 5:\n                        pdf = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfDocument(pdfBytes);\n                        extractor = new _syncfusion_ej2_pdf_data_extract__WEBPACK_IMPORTED_MODULE_1__.PdfDataExtractor(pdf);\n                        options = {\n                            caseSensitive: ((_b = matchCaseCheckboxRef.value) === null || _b === void 0 ? void 0 : _b.checked) || false,\n                            wholeWord: ((_c = wholeWordCheckboxRef.value) === null || _c === void 0 ? void 0 : _c.checked) || false\n                        };\n                        results = extractor.findTextSync(searchText, options);\n                        occurrences_1 = [];\n                        totalMatches_1 = 0;\n                        // Collect all occurrences with coordinates\n                        results.searchResults.forEach(function (boundsCollection, pageNumber) {\n                            boundsCollection.forEach(function (rectangle) {\n                                occurrences_1.push({\n                                    pageNumber: pageNumber,\n                                    x: rectangle.x,\n                                    y: rectangle.y,\n                                    width: rectangle.width,\n                                    height: rectangle.height\n                                });\n                                totalMatches_1++;\n                            });\n                        });\n                        pdf.destroy();\n                        // Display results\n                        if (totalMatches_1 > 0) {\n                            resultText_1 = \"The text \\\"\".concat(searchText, \"\\\" appears \").concat(totalMatches_1, \" times in this document\\n\");\n                            occurrences_1.forEach(function (occurrence, index) {\n                                resultText_1 += \"Occurrence \".concat(index + 1, \" is on page \").concat(occurrence.pageNumber, \" with the following coordinates: \");\n                                resultText_1 += \"X:\".concat(occurrence.x, \"; Y:\").concat(occurrence.y, \"; Width:\").concat(occurrence.width, \"; Height:\").concat(occurrence.height, \"\\n\");\n                            });\n                            if (resultTextareaRef.value) {\n                                resultTextareaRef.value.value = resultText_1;\n                            }\n                            showSuccess(\"Search complete. Found \".concat(totalMatches_1, \" match(es).\"));\n                        }\n                        else {\n                            if (resultTextareaRef.value) {\n                                resultTextareaRef.value.value = \"No matches found for \\\"\".concat(searchText, \"\\\" in the PDF.\");\n                            }\n                            showError('Search complete. No matches found.');\n                        }\n                        return [3 /*break*/, 7];\n                    case 6:\n                        error_1 = _d.sent();\n                        errorMsg = error_1 instanceof Error ? error_1.message : 'An error occurred during search';\n                        showError(errorMsg);\n                        return [3 /*break*/, 7];\n                    case 7: return [2 /*return*/];\n                }\n            });\n        }); };\n        // Initialize component\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var findButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_3__.Button();\n            if (findBtnRef.value) {\n                findBtnRef.value.addEventListener('click', handleFindText);\n            }\n            // Set default search text\n            if (searchTextInputRef.value) {\n                searchTextInputRef.value.value = 'PDF';\n            }\n        });\n        return {\n            fileInputRef: fileInputRef,\n            searchTextInputRef: searchTextInputRef,\n            resultTextareaRef: resultTextareaRef,\n            errorMessageRef: errorMessageRef,\n            successMessageRef: successMessageRef,\n            matchCaseCheckboxRef: matchCaseCheckboxRef,\n            wholeWordCheckboxRef: wholeWordCheckboxRef,\n            findBtnRef: findBtnRef,\n            filenameDisplay: filenameDisplay,\n            handleFileChange: handleFileChange,\n            handleFindText: handleFindText\n        };\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true"
/*!**************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nvar _hoisted_1 = { class: \"control-section\" };\nvar _hoisted_2 = { class: \"tablediv\" };\nvar _hoisted_3 = { class: \"tablediv\" };\nvar _hoisted_4 = { class: \"rowdiv\" };\nvar _hoisted_5 = { class: \"celldiv\" };\nvar _hoisted_6 = { align: \"left\" };\nvar _hoisted_7 = { class: \"file-name\" };\nvar _hoisted_8 = { align: \"left\" };\nvar _hoisted_9 = {\n    ref: \"searchTextInputRef\",\n    id: \"searchText\",\n    class: \"e-input\",\n    type: \"text\",\n    placeholder: \"Enter text to find\",\n    value: \"PDF\"\n};\nvar _hoisted_10 = { align: \"left\" };\nvar _hoisted_11 = { style: { \"display\": \"inline-flex\", \"align-items\": \"center\", \"margin-right\": \"30px\" } };\nvar _hoisted_12 = {\n    ref: \"matchCaseCheckboxRef\",\n    type: \"checkbox\",\n    style: { \"margin-right\": \"8px\", \"margin-top\": \"0px\" }\n};\nvar _hoisted_13 = { style: { \"display\": \"inline-flex\", \"align-items\": \"center\" } };\nvar _hoisted_14 = {\n    ref: \"wholeWordCheckboxRef\",\n    type: \"checkbox\",\n    style: { \"margin-right\": \"8px\", \"margin-top\": \"0px\" }\n};\nvar _hoisted_15 = { align: \"left\" };\nvar _hoisted_16 = {\n    ref: \"findBtnRef\",\n    id: \"findBtn\",\n    class: \"e-btn\",\n    type: \"button\"\n};\nvar _hoisted_17 = { align: \"left\" };\nvar _hoisted_18 = {\n    ref: \"resultTextareaRef\",\n    id: \"resultTextarea\",\n    style: { \"height\": \"200px\", \"background\": \"transparent\" },\n    readonly: \"\"\n};\nvar _hoisted_19 = {\n    ref: \"errorMessageRef\",\n    class: \"error\"\n};\nvar _hoisted_20 = {\n    ref: \"successMessageRef\",\n    class: \"success\"\n};\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_1, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_2, [\n                _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"rowdiv\" }, \" Click the button to find text in PDF document using JavaScript PDF Library. \", -1 /* HOISTED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_3, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_4, [\n                        _cache[7] || (_cache[7] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"br\", null, null, -1 /* HOISTED */)),\n                        _cache[8] || (_cache[8] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"text\", { class: \"text-class\" }, \"Choose a PDF file to perform find text\", -1 /* HOISTED */)),\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_5, [\n                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"table\", null, [\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", _hoisted_6, [\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", {\n                                            ref: \"fileInputRef\",\n                                            id: \"file-input\",\n                                            class: \"file-input\",\n                                            type: \"file\",\n                                            accept: \"application/pdf\",\n                                            onChange: _cache[0] || (_cache[0] =\n                                                //@ts-ignore\n                                                function () {\n                                                    var args = [];\n                                                    for (var _i = 0; _i < arguments.length; _i++) {\n                                                        args[_i] = arguments[_i];\n                                                    }\n                                                    return (_ctx.handleFileChange && _ctx.handleFileChange.apply(_ctx, args));\n                                                })\n                                        }, null, 544 /* NEED_HYDRATION, NEED_PATCH */),\n                                        _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", {\n                                            for: \"file-input\",\n                                            class: \"e-btn choose-btn\"\n                                        }, \"Choose File\", -1 /* HOISTED */)),\n                                        _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\"  \")),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", _hoisted_7, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(_ctx.filenameDisplay), 1 /* TEXT */)\n                                    ])\n                                ]),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", _hoisted_8, [\n                                        _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, [\n                                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"text\", { for: \"searchText\" }, \"Enter the text to search in the PDF:\")\n                                        ], -1 /* HOISTED */)),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", _hoisted_9, null, 512 /* NEED_PATCH */)\n                                    ])\n                                ]),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", _hoisted_10, [\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", _hoisted_11, [\n                                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", _hoisted_12, null, 512 /* NEED_PATCH */),\n                                            _cache[4] || (_cache[4] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\" Match Case \"))\n                                        ]),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", _hoisted_13, [\n                                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", _hoisted_14, null, 512 /* NEED_PATCH */),\n                                            _cache[5] || (_cache[5] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\" Whole Word \"))\n                                        ])\n                                    ])\n                                ]),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", _hoisted_15, [\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", _hoisted_16, \"Find Text\", 512 /* NEED_PATCH */)\n                                    ])\n                                ]),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", _hoisted_17, [\n                                        _cache[6] || (_cache[6] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, [\n                                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"text\", { for: \"resultTextarea\" }, \"Find Text Results:\")\n                                        ], -1 /* HOISTED */)),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"textarea\", _hoisted_18, null, 512 /* NEED_PATCH */)\n                                    ])\n                                ])\n                            ])\n                        ])\n                    ])\n                ]),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_19, null, 512 /* NEED_PATCH */),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_20, null, 512 /* NEED_PATCH */)\n            ])\n        ]),\n        _cache[10] || (_cache[10] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"action-description\\\" data-v-e555f1dc><p data-v-e555f1dc>This sample demonstrates how to search for specific text in a PDF document and retrieve the pages where the text appears.</p></div><div id=\\\"description\\\" data-v-e555f1dc><p data-v-e555f1dc>This sample demonstrates the comprehensive text search and find features of the Syncfusion JavaScript PDF Library. It showcases how to search for specific text in PDF documents with advanced search options including case-sensitive matching and whole-word searching. The sample demonstrates how to locate text occurrences, retrieve page numbers, and enable quick navigation to search results within PDF documents.</p><p data-v-e555f1dc><strong data-v-e555f1dc>Key Features</strong></p><ul data-v-e555f1dc><li data-v-e555f1dc><strong data-v-e555f1dc>Text search functionality</strong> - Search for specific text strings within PDF documents and retrieve all occurrences.</li><li data-v-e555f1dc><strong data-v-e555f1dc>Case-sensitive search</strong> - Perform case-sensitive text searches to find exact matches with matching letter case.</li><li data-v-e555f1dc><strong data-v-e555f1dc>Whole word search</strong> - Search for complete words only, excluding partial word matches within larger words.</li><li data-v-e555f1dc><strong data-v-e555f1dc>Page-level results</strong> - Retrieve page numbers and locations where search text is found for quick navigation.</li><li data-v-e555f1dc><strong data-v-e555f1dc>Multiple occurrences</strong> - Find all instances of search text throughout the entire document. </li><li data-v-e555f1dc><strong data-v-e555f1dc>Search result navigation</strong> - Retrieve position information to enable direct navigation to search results.</li></ul><p data-v-e555f1dc><strong data-v-e555f1dc>Documentation Links</strong></p><ul data-v-e555f1dc><li data-v-e555f1dc><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#find-text\\\" data-v-e555f1dc>Text Search</a></li><li data-v-e555f1dc><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#search-for-multiple-text-values-and-get-the-bounds\\\" data-v-e555f1dc>Searching Multiple Text in PDF</a></li></ul><p data-v-e555f1dc><strong data-v-e555f1dc>More Resources</strong></p><ul data-v-e555f1dc><li data-v-e555f1dc><a target=\\\"_blank\\\" href=\\\"https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview\\\" data-v-e555f1dc>JavaScript PDF Library API Reference</a></li><li data-v-e555f1dc><a target=\\\"_blank\\\" href=\\\"https://www.syncfusion.com/document-sdk/javascript-pdf-library\\\" data-v-e555f1dc>JavaScript PDF Library Overview</a></li></ul></div>\", 2))\n    ], 64 /* STABLE_FRAGMENT */));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/pdf/find-text/App.vue"
/*!***************************************!*\
  !*** ./Samples/pdf/find-text/App.vue ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_e555f1dc_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true */ \"./Samples/pdf/find-text/App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/pdf/find-text/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _App_vue_vue_type_style_index_0_id_e555f1dc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css */ \"./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_e555f1dc_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__scopeId',\"data-v-e555f1dc\"],['__file',\"Samples/pdf/find-text/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/find-text/App.vue?vue&type=script&lang=ts"
/*!***************************************************************!*\
  !*** ./Samples/pdf/find-text/App.vue?vue&type=script&lang=ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/find-text/App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true"
/*!*****************************************************************************************!*\
  !*** ./Samples/pdf/find-text/App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_e555f1dc_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_e555f1dc_scoped_true_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=template&id=e555f1dc&scoped=true&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css"
/*!***********************************************************************************************!*\
  !*** ./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css ***!
  \***********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_e555f1dc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader/index.js!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css */ \"./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css\");\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_e555f1dc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_e555f1dc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};\n/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_e555f1dc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== \"default\") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_e555f1dc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__[__WEBPACK_IMPORT_KEY__]\n/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?\n}");

/***/ },

/***/ "./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css"
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{// style-loader: Adds some css to the DOM by adding a <style> tag\n\n// load the styles\nvar content = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css */ \"./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/find-text/App.vue?vue&type=style&index=0&id=e555f1dc&scoped=true&lang=css\");\nif(content.__esModule) content = content.default;\nif(typeof content === 'string') content = [[module.id, content, '']];\nif(content.locals) module.exports = content.locals;\n// add the styles to the DOM\nvar add = (__webpack_require__(/*! !../../../node_modules/vue-style-loader/lib/addStylesClient.js */ \"./node_modules/vue-style-loader/lib/addStylesClient.js\")[\"default\"])\nvar update = add(\"00da0b14\", content, false, {});\n// Hot Module Replacement\nif(false) // removed by dead control flow\n{}\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/find-text/App.vue?./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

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
/******/ 			"pdf/find-text/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/pdf/find-text/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;