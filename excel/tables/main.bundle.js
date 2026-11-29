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

/***/ "./Samples/excel/tables/main.js"
/*!**************************************!*\
  !*** ./Samples/excel/tables/main.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/excel/tables/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/tables/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/tables/App.vue?vue&type=script&lang=ts"
/*!*************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/tables/App.vue?vue&type=script&lang=ts ***!
  \*************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-xlsx */ \"./node_modules/@syncfusion/ej2-xlsx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\nfunction solidFill(rgb) {\n    return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };\n}\nvar XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';\nfunction downloadBytes(bytes, fileName) {\n    var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });\n    var link = document.createElement('a');\n    link.href = URL.createObjectURL(blob);\n    link.download = fileName;\n    document.body.appendChild(link);\n    link.click();\n    document.body.removeChild(link);\n    URL.revokeObjectURL(link.href);\n}\nvar TABLE_PRODUCTS = [\n    { name: 'Alfreds Futterkiste', quarters: [744.6, 162.56, 5079.6, 1249.2] },\n    { name: 'Antonio Moreno Taqueria', quarters: [5079.6, 1249.2, 943.89, 349.6] },\n    { name: 'Around the Horn', quarters: [1267.5, 1062.5, 744.6, 162.56] },\n    { name: 'Bon app', quarters: [1418, 756, 1267.5, 1062.5] },\n    { name: 'Eastern Connection', quarters: [4728, 4547.92, 1418, 756] },\n    { name: 'Ernst Handel', quarters: [943.89, 349.6, 4728, 4547.92] }\n];\nvar CURRENCY_NUMBER_FORMAT = '_($* #,##0.00_);_($* (#,##0.00);_($* \" - \"??_);_(@_)';\nfunction generateTables(customStyle) {\n    return __awaiter(this, void 0, void 0, function () {\n        var workbook, sheet, table, column, row, column, column, row, column, column, _a;\n        return __generator(this, function (_b) {\n            switch (_b.label) {\n                case 0:\n                    workbook = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.Workbook.create();\n                    sheet = workbook.activeSheet;\n                    ['Products', 'Qtr1', 'Qtr2', 'Qtr3', 'Qtr4'].forEach(function (header, index) {\n                        sheet.cell(1, index + 1).value = header;\n                    });\n                    TABLE_PRODUCTS.forEach(function (product, row) {\n                        sheet.cell(row + 2, 1).value = product.name;\n                        product.quarters.forEach(function (quarter, column) {\n                            sheet.cell(row + 2, column + 2).number = quarter;\n                        });\n                    });\n                    table = sheet.tables.add('Table1', 'A1:E7');\n                    table.totalsRowEnabled = true;\n                    table.totalsRowShown = true;\n                    table.columns[0].totalsRowLabel = 'Total';\n                    for (column = 1; column < table.columns.length; column++) {\n                        table.columns[column].totalsRowFunction = 'sum';\n                    }\n                    if (customStyle) {\n                        // Custom look built with regular cell styles.\n                        table.style = undefined;\n                        sheet.cell('A1').style = { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: solidFill('0070C0') };\n                        for (row = 2; row <= 7; row++) {\n                            sheet.cell(row, 1).style = { font: { color: { rgb: '808080' } } };\n                            for (column = 2; column <= 4; column += 2) {\n                                sheet.cell(row, column).style = { fill: solidFill('D9E1F2') };\n                            }\n                        }\n                        for (column = 1; column <= 5; column++) {\n                            sheet.cell(8, column).style = { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: solidFill('0070C0') };\n                        }\n                    }\n                    else {\n                        // Built-in table style.\n                        table.style = {\n                            name: 'TableStyleMedium9',\n                            showFirstColumn: true,\n                            showLastColumn: false,\n                            showRowStripes: true,\n                            showColumnStripes: true\n                        };\n                    }\n                    for (row = 2; row <= 8; row++) {\n                        for (column = 2; column <= 5; column++) {\n                            sheet.cell(row, column).numberFormat = CURRENCY_NUMBER_FORMAT;\n                        }\n                    }\n                    sheet.setColumnWidth(1, 30);\n                    for (column = 2; column <= 5; column++) {\n                        sheet.setColumnWidth(column, 14);\n                    }\n                    _a = downloadBytes;\n                    return [4 /*yield*/, workbook.save()];\n                case 1:\n                    _a.apply(void 0, [_b.sent(), 'Tables.xlsx']);\n                    return [2 /*return*/];\n            }\n        });\n    });\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"TablesXlsIO\",\n    setup: function () {\n        var customStyle = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            var isGenerating = false;\n            btn.appendTo(\"#tablesbtn\");\n            btn.element.onclick = function () {\n                if (isGenerating) {\n                    return;\n                }\n                isGenerating = true;\n                btn.disabled = true;\n                var errorMessage = document.getElementById(\"tables-error\");\n                if (errorMessage) {\n                    errorMessage.style.display = \"none\";\n                    errorMessage.textContent = \"\";\n                }\n                generateTables(customStyle.value).catch(function (error) {\n                    if (errorMessage) {\n                        errorMessage.textContent = error instanceof Error ? error.message : \"Unable to generate the Excel workbook.\";\n                        errorMessage.style.display = \"inline\";\n                    }\n                    console.error(\"Tables Excel sample failed\", error);\n                }).then(function () {\n                    btn.disabled = false;\n                    isGenerating = false;\n                });\n            };\n        });\n        return { customStyle: customStyle };\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/tables/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/tables/App.vue?vue&type=template&id=4083b223&ts=true"
/*!*************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/tables/App.vue?vue&type=template&id=4083b223&ts=true ***!
  \*************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nvar _hoisted_1 = {\n    class: \"control-section\",\n    style: { \"height\": \"calc(100vh - 250px)\" }\n};\nvar _hoisted_2 = {\n    class: \"tablediv\",\n    style: { \"font-size\": \"14px\" }\n};\nvar _hoisted_3 = { class: \"rowdiv\" };\nvar _hoisted_4 = { class: \"celldiv\" };\nvar _hoisted_5 = { width: \"100%\" };\nvar _hoisted_6 = { align: \"left\" };\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_1, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_2, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_3, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_4, [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"table\", _hoisted_5, [\n                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tbody\", null, [\n                                _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", null, \" Create an Excel table with quarterly product sales, a totals row, and a built-in or custom cell style. Microsoft Excel or an equivalent application is required to view the generated workbook. \")\n                                ], -1 /* HOISTED */)),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", _hoisted_6, [\n                                        _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"br\", null, null, -1 /* HOISTED */)),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", {\n                                            id: \"customStyle\",\n                                            type: \"checkbox\",\n                                            \"onUpdate:modelValue\": _cache[0] || (_cache[0] = function ($event) { return ((_ctx.customStyle) = $event); })\n                                        }, null, 512 /* NEED_PATCH */), [\n                                            [vue__WEBPACK_IMPORTED_MODULE_0__.vModelCheckbox, _ctx.customStyle]\n                                        ]),\n                                        _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", {\n                                            for: \"customStyle\",\n                                            style: { \"font-weight\": \"normal\" }\n                                        }, \"Apply Custom Style\", -1 /* HOISTED */))\n                                    ])\n                                ]),\n                                _cache[4] || (_cache[4] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", { align: \"left\" }, [\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"br\"),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", {\n                                            type: \"submit\",\n                                            id: \"tablesbtn\",\n                                            class: \"e-btn\",\n                                            value: \"Create Document\",\n                                            style: { \"width\": \"160px\", \"text-transform\": \"capitalize\" }\n                                        }),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", {\n                                            id: \"tables-error\",\n                                            role: \"alert\",\n                                            style: { \"display\": \"none\", \"color\": \"#a4262c\", \"margin-left\": \"12px\" }\n                                        })\n                                    ])\n                                ], -1 /* HOISTED */))\n                            ])\n                        ])\n                    ])\n                ])\n            ])\n        ]),\n        _cache[5] || (_cache[5] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"action-description\\\"><p>This sample creates a sales table in Excel with quarterly values, built-in or custom formatting, and column totals.</p></div><div id=\\\"description\\\"><p>The worksheet data is converted to a native Excel table with filter support and a totals row. The built-in option uses Table Style Medium 9; the custom option applies the blue header and total row, gray first column, and alternating quarter-column shading using worksheet cell styles.</p><p><strong>Key Features</strong></p><ul><li>Create a native table from a worksheet range.</li><li>Show a totals row with sum calculations.</li><li>Apply a built-in table style or custom cell formatting.</li></ul><p><strong>Documentation Link</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/excel/excel-library/javascript/tables\\\">Tables</a></li></ul></div>\", 2))\n    ]));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/tables/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/excel/tables/App.vue"
/*!**************************************!*\
  !*** ./Samples/excel/tables/App.vue ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_4083b223_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=4083b223&ts=true */ \"./Samples/excel/tables/App.vue?vue&type=template&id=4083b223&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/excel/tables/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_4083b223_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/excel/tables/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/tables/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/tables/App.vue?vue&type=script&lang=ts"
/*!**************************************************************!*\
  !*** ./Samples/excel/tables/App.vue?vue&type=script&lang=ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/tables/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/tables/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/tables/App.vue?vue&type=template&id=4083b223&ts=true"
/*!****************************************************************************!*\
  !*** ./Samples/excel/tables/App.vue?vue&type=template&id=4083b223&ts=true ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_4083b223_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_4083b223_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=4083b223&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/tables/App.vue?vue&type=template&id=4083b223&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/tables/App.vue?\n}");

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
/******/ 			"excel/tables/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/excel/tables/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;