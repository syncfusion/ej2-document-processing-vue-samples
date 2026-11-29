/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./Samples/pdf/built-in-styles/main.js"
/*!*********************************************!*\
  !*** ./Samples/pdf/built-in-styles/main.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/pdf/built-in-styles/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/built-in-styles/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/built-in-styles/App.vue?vue&type=script&lang=ts"
/*!********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/built-in-styles/App.vue?vue&type=script&lang=ts ***!
  \********************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-dropdowns */ \"./node_modules/@syncfusion/ej2-dropdowns/index.js\");\n/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @syncfusion/ej2-pdf */ \"./node_modules/@syncfusion/ej2-pdf/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: 'BuiltInStyles',\n    setup: function () {\n        var styleElement = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(null);\n        var generateElement = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(null);\n        var styleDropDown = null;\n        var generateButton = null;\n        var generateHandler = null;\n        var styleData = Object.keys(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfGridBuiltinStyle)\n            .filter(function (key) { return isNaN(Number(key)); })\n            .map(function (key) {\n            var enumValue = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfGridBuiltinStyle[key];\n            return { text: key.charAt(0).toUpperCase() + key.slice(1), value: enumValue };\n        });\n        function generatePdf() {\n            return __awaiter(this, void 0, void 0, function () {\n                var dataSource, columns, selectedStyle, grid, document_1, page, error_1;\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0:\n                            if (!generateButton || !styleDropDown) {\n                                return [2 /*return*/];\n                            }\n                            generateButton.disabled = true;\n                            _a.label = 1;\n                        case 1:\n                            _a.trys.push([1, 3, 4, 5]);\n                            return [4 /*yield*/, loadOrderData('https://document.syncfusion.com/content/pdf-resources/Orders.json')];\n                        case 2:\n                            dataSource = _a.sent();\n                            columns = [\n                                { field: 'OrderID', headerText: 'Order ID' },\n                                { field: 'CustomerID', headerText: 'Customer ID' },\n                                { field: 'ShipName', headerText: 'Ship Name' },\n                                { field: 'ShipAddress', headerText: 'Ship Address' },\n                                { field: 'ShipCity', headerText: 'Ship City' },\n                                { field: 'ShipPostalCode', headerText: 'Postal Code' },\n                                { field: 'ShipCountry', headerText: 'Ship Country' }\n                            ];\n                            selectedStyle = styleDropDown.value === null || styleDropDown.value === undefined ? _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfGridBuiltinStyle.gridTable4 : Number(styleDropDown.value);\n                            grid = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfGrid(dataSource, columns, {\n                                builtInStyle: selectedStyle,\n                                style: {\n                                    padding: { left: 2, right: 2 },\n                                    textProperties: { font: new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfStandardFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfFontFamily.helvetica, 7) }\n                                }\n                            });\n                            document_1 = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfDocument();\n                            page = document_1.addPage();\n                            grid.draw(page, { x: 0, y: 0, width: page.graphics.clientSize.width, height: page.graphics.clientSize.height }, new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfLayoutFormat());\n                            document_1.save('GridDrawing.pdf');\n                            document_1.destroy();\n                            return [3 /*break*/, 5];\n                        case 3:\n                            error_1 = _a.sent();\n                            console.error('Unable to generate GridDrawing.pdf.', error_1);\n                            alert('Unable to load Orders.json or generate the PDF document.');\n                            return [3 /*break*/, 5];\n                        case 4:\n                            if (generateButton) {\n                                generateButton.disabled = false;\n                            }\n                            return [7 /*endfinally*/];\n                        case 5: return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        function loadOrderData(jsonPath) {\n            return __awaiter(this, void 0, void 0, function () {\n                var response, orders;\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0: return [4 /*yield*/, fetch(jsonPath, { cache: 'no-cache' })];\n                        case 1:\n                            response = _a.sent();\n                            if (!response.ok) {\n                                throw new Error('Failed to load ' + jsonPath + ': ' + response.status + ' ' + response.statusText);\n                            }\n                            return [4 /*yield*/, response.json()];\n                        case 2:\n                            orders = _a.sent();\n                            if (!Array.isArray(orders) || orders.length === 0) {\n                                throw new Error('No order records were found in Orders.json.');\n                            }\n                            return [2 /*return*/, orders];\n                    }\n                });\n            });\n        }\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            if (!styleElement.value || !generateElement.value) {\n                return;\n            }\n            styleDropDown = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_2__.DropDownList({\n                dataSource: styleData,\n                fields: { text: 'text', value: 'value' },\n                value: _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_3__.PdfGridBuiltinStyle.gridTable4,\n                width: '260px',\n                popupHeight: '300px',\n                placeholder: 'Choose style'\n            });\n            styleDropDown.appendTo(styleElement.value);\n            generateButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            generateButton.appendTo(generateElement.value);\n            generateHandler = function () {\n                void generatePdf();\n            };\n            generateButton.element.addEventListener('click', generateHandler);\n        });\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeUnmount)(function () {\n            if (generateButton && generateHandler) {\n                generateButton.element.removeEventListener('click', generateHandler);\n            }\n            if (styleDropDown) {\n                styleDropDown.destroy();\n                styleDropDown = null;\n            }\n            if (generateButton) {\n                generateButton.destroy();\n                generateButton = null;\n            }\n            generateHandler = null;\n        });\n        return { styleElement: styleElement, generateElement: generateElement };\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/built-in-styles/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/built-in-styles/App.vue?vue&type=template&id=621e15e8&ts=true"
/*!********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/built-in-styles/App.vue?vue&type=template&id=621e15e8&ts=true ***!
  \********************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nvar _hoisted_1 = { class: \"control-section\" };\nvar _hoisted_2 = {\n    class: \"tablediv\",\n    style: { \"font-size\": \"14px\" }\n};\nvar _hoisted_3 = { class: \"rowdiv\" };\nvar _hoisted_4 = { class: \"celldiv\" };\nvar _hoisted_5 = { style: { \"width\": \"100%\" } };\nvar _hoisted_6 = { style: { \"padding-top\": \"18px\", \"padding-bottom\": \"18px\" } };\nvar _hoisted_7 = {\n    id: \"styleName\",\n    ref: \"styleElement\",\n    type: \"text\"\n};\nvar _hoisted_8 = { style: { \"padding-top\": \"22px\" } };\nvar _hoisted_9 = {\n    id: \"generateBtn\",\n    ref: \"generateElement\",\n    type: \"button\"\n};\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_1, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_2, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_3, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_4, [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"table\", _hoisted_5, [\n                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tbody\", null, [\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", _hoisted_6, [\n                                        _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", {\n                                            for: \"styleName\",\n                                            style: { \"display\": \"inline-block\", \"margin-right\": \"18px\" }\n                                        }, \"Choose built-in style\", -1 /* HOISTED */)),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", _hoisted_7, null, 512 /* NEED_PATCH */)\n                                    ])\n                                ]),\n                                _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", null, \" Click Generate PDF to create a document containing a styled PDF grid. The selected built-in table style, along with the configured header and banded row settings, will be applied to the table. \")\n                                ], -1 /* HOISTED */))\n                            ])\n                        ]),\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_8, [\n                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", _hoisted_9, \"Generate PDF\", 512 /* NEED_PATCH */)\n                        ])\n                    ])\n                ])\n            ])\n        ]),\n        _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"action-description\\\"><p> This sample demonstrates how to create and customize a PDF grid using the Syncfusion JavaScript PDF Library. Choose a built-in table style to apply predefined formatting to the PDF grid. </p></div><div id=\\\"description\\\"><p> This sample demonstrates the table drawing capabilities of the Syncfusion JavaScript PDF Library. It generates a PDF grid from structured JSON data, applies the built-in table style selected from the drop-down list, and renders the grid across multiple PDF pages. </p><p><strong>Key Features</strong></p><ul><li><strong>PDF grid creation</strong> - Creates structured tables in PDF documents using the <code>PdfGrid</code> API.</li><li><strong>Built-in table styles</strong> - Applies the selected table style using the <code>PdfGridBuiltinStyle</code> enumeration.</li><li><strong>Grid pagination</strong> - Automatically distributes large datasets across multiple PDF pages while preserving the table layout and structure.</li><li><strong>Grid, row, and cell customization</strong> - Supports extensive formatting options at the grid, row, and cell levels, including fonts, padding, borders, colors, and text styling.</li><li><strong>Nested grid drawing</strong> - Enables rendering a child grid within a parent grid cell to represent hierarchical or related data.</li><li><strong>Horizontal overflow</strong> - Supports managing grids that extend beyond the available page width for improved layout control.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" rel=\\\"noopener noreferrer\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/tables\\\">Working with Tables</a></li></ul><p><strong>More Resources</strong></p><ul><li><a target=\\\"_blank\\\" rel=\\\"noopener noreferrer\\\" href=\\\"https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview\\\">JavaScript PDF Library API Reference</a></li><li><a target=\\\"_blank\\\" rel=\\\"noopener noreferrer\\\" href=\\\"https://www.syncfusion.com/document-sdk/javascript-pdf-library\\\">JavaScript PDF Library Overview</a></li></ul></div>\", 2))\n    ]));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/built-in-styles/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/pdf/built-in-styles/App.vue"
/*!*********************************************!*\
  !*** ./Samples/pdf/built-in-styles/App.vue ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_621e15e8_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=621e15e8&ts=true */ \"./Samples/pdf/built-in-styles/App.vue?vue&type=template&id=621e15e8&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/pdf/built-in-styles/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n;\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_621e15e8_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/pdf/built-in-styles/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/built-in-styles/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/built-in-styles/App.vue?vue&type=script&lang=ts"
/*!*********************************************************************!*\
  !*** ./Samples/pdf/built-in-styles/App.vue?vue&type=script&lang=ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/built-in-styles/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/built-in-styles/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/built-in-styles/App.vue?vue&type=template&id=621e15e8&ts=true"
/*!***********************************************************************************!*\
  !*** ./Samples/pdf/built-in-styles/App.vue?vue&type=template&id=621e15e8&ts=true ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_621e15e8_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_621e15e8_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=621e15e8&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/built-in-styles/App.vue?vue&type=template&id=621e15e8&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/built-in-styles/App.vue?\n}");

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
/******/ 			// no module.id needed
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
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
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
/******/ 			"pdf/built-in-styles/main": 0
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
/******/ 		const chunkLoadingGlobal = self["webpackChunkej2_document_processing_vue_samples"] = self["webpackChunkej2_document_processing_vue_samples"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/pdf/built-in-styles/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;