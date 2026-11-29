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

/***/ "./Samples/excel/format-cells/main.js"
/*!********************************************!*\
  !*** ./Samples/excel/format-cells/main.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/excel/format-cells/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/format-cells/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/format-cells/App.vue?vue&type=script&lang=ts"
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/format-cells/App.vue?vue&type=script&lang=ts ***!
  \*******************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-xlsx */ \"./node_modules/@syncfusion/ej2-xlsx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\nfunction solidFill(rgb) {\n    return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };\n}\nvar XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';\nfunction downloadBytes(bytes, fileName) {\n    var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });\n    var link = document.createElement('a');\n    link.href = URL.createObjectURL(blob);\n    link.download = fileName;\n    document.body.appendChild(link);\n    link.click();\n    document.body.removeChild(link);\n    URL.revokeObjectURL(link.href);\n}\nvar EMPLOYEE_IMAGE_URL = 'https://document.syncfusion.com/content/excel-resources/EMPID1.png';\nfunction generateFormatCells() {\n    return __awaiter(this, void 0, void 0, function () {\n        var response, imageBytes, _a, accent, reportFill, noteFill, mediumEdge, boxMedium, workbook, sheet, row, column, row, column, titleFont, labels, values, _b;\n        return __generator(this, function (_c) {\n            switch (_c.label) {\n                case 0: return [4 /*yield*/, fetch(EMPLOYEE_IMAGE_URL, { cache: 'no-cache' })];\n                case 1:\n                    response = _c.sent();\n                    if (!response.ok) {\n                        throw new Error(\"Failed to load employee image: \".concat(response.status, \" \").concat(response.statusText));\n                    }\n                    _a = Uint8Array.bind;\n                    return [4 /*yield*/, response.arrayBuffer()];\n                case 2:\n                    imageBytes = new (_a.apply(Uint8Array, [void 0, _c.sent()]))();\n                    accent = '395D94';\n                    reportFill = 'C6D7EF';\n                    noteFill = 'E7EBF7';\n                    mediumEdge = function () { return ({ style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Medium, color: { rgb: '000000' } }); };\n                    boxMedium = function () { return ({ left: mediumEdge(), right: mediumEdge(), top: mediumEdge(), bottom: mediumEdge() }); };\n                    workbook = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.Workbook.create();\n                    sheet = workbook.activeSheet;\n                    sheet.isGridLinesVisible = false;\n                    sheet.setColumnWidth(1, 2.29);\n                    sheet.setColumnWidth(2, 1);\n                    sheet.setColumnWidth(3, 1);\n                    sheet.setColumnWidth(4, 15);\n                    sheet.setColumnWidth(5, 5);\n                    sheet.setColumnWidth(8, 25);\n                    sheet.setColumnWidth(10, 2.29);\n                    sheet.setRowHeight(3, 30);\n                    sheet.setRowHeight(27, 66);\n                    for (row = 9; row <= 29; row++) {\n                        for (column = 2; column <= 9; column++) {\n                            sheet.cell(row, column).style = { fill: solidFill(reportFill) };\n                        }\n                    }\n                    for (row = 7; row <= 30; row++) {\n                        sheet.cell(row, 1).style = { fill: solidFill(accent) };\n                        sheet.cell(row, 10).style = { fill: solidFill(accent) };\n                    }\n                    for (column = 1; column <= 10; column++) {\n                        sheet.cell(30, column).style = { fill: solidFill(accent) };\n                    }\n                    // Title with rich text formatting.\n                    sheet.range('D3:F3').merge();\n                    sheet.cell('D3').text = 'Employee Report';\n                    sheet.cell('D3').style = {\n                        alignment: { horizontal: 'center', vertical: 'center' },\n                        font: { name: 'Arial', bold: true, italic: true, size: 16, color: { rgb: '822E1B' }, underline: 'double' }\n                    };\n                    titleFont = workbook.createFont();\n                    titleFont.name = 'Arial';\n                    titleFont.size = 16;\n                    titleFont.bold = true;\n                    titleFont.italic = true;\n                    titleFont.color = { rgb: '822E1B' };\n                    titleFont.underline = 'double';\n                    sheet.cell('D3').richText.characters(0, 14).font = titleFont;\n                    // Employee name banner.\n                    sheet.range('B7:J8').merge();\n                    sheet.cell('B7').text = 'Antony Jose';\n                    sheet.cell('B7').style = {\n                        font: { name: 'Arial', size: 12, bold: true, color: { rgb: 'FFFFFF' } },\n                        fill: solidFill(accent),\n                        alignment: { horizontal: 'left', vertical: 'center', indent: 6, readingOrder: 1 }\n                    };\n                    // Employee photo.\n                    sheet.range('C10:D17').merge();\n                    sheet.addImage(imageBytes, 10, 3, 90, 120);\n                    labels = ['Name', 'Title', 'Birth Date', 'Hire date', 'Home phone', 'Extension', 'Home address', 'Salary'];\n                    values = ['Antony Jose', 'Sales Manager', '', '', '(206) 555-3412', '', '722 Moss Bay Blvd', ''];\n                    labels.forEach(function (label, index) {\n                        var row = 10 + index * 2;\n                        sheet.cell(row, 6).text = label;\n                        sheet.cell(row, 8).text = values[index];\n                        sheet.cell(row, 6).style = {\n                            font: { name: 'Arial', size: 10, bold: true, color: { rgb: '404040' } },\n                            alignment: { horizontal: 'right', vertical: 'center' },\n                            fill: solidFill(reportFill)\n                        };\n                        sheet.cell(row, 8).style = {\n                            fill: solidFill(reportFill),\n                            alignment: { horizontal: 'left', vertical: 'center' },\n                            border: boxMedium()\n                        };\n                    });\n                    sheet.cell('H20').number = 3355;\n                    sheet.cell('H14').text = '03/08/1963';\n                    sheet.cell('H16').text = '04/01/1992';\n                    sheet.cell('H24').text = '$5,000';\n                    // Wrapped biography text.\n                    sheet.range('F27:H28').merge();\n                    sheet.cell('F27').text = 'Antony Jose graduated from St. Andrews University, Scotland, with a BSC degree in 1976. Upon joining the company as a sales representative in 1992, he spent 6 months in an orientation program at the Seattle office and then returned to his permanent post in London. He was promoted to sales manager in March 1993.';\n                    sheet.cell('F27').style = {\n                        font: { name: 'Arial', size: 9, color: { rgb: '404040' } },\n                        fill: solidFill(noteFill),\n                        alignment: { horizontal: 'left', vertical: 'center', wrapText: true }\n                    };\n                    _b = downloadBytes;\n                    return [4 /*yield*/, workbook.save()];\n                case 3:\n                    _b.apply(void 0, [_c.sent(), 'FormatCells.xlsx']);\n                    return [2 /*return*/];\n            }\n        });\n    });\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"FormatCellsXlsIO\",\n    setup: function () {\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo(\"#formatcellsbtn\");\n            btn.element.onclick = function () {\n                var errorMessage = document.getElementById(\"formatcells-error\");\n                if (errorMessage) {\n                    errorMessage.style.display = \"none\";\n                    errorMessage.textContent = \"\";\n                }\n                generateFormatCells().catch(function (error) {\n                    if (errorMessage) {\n                        errorMessage.textContent = error instanceof Error ? error.message : \"Unable to generate the Excel workbook.\";\n                        errorMessage.style.display = \"inline\";\n                    }\n                    console.error(\"Format Cells Excel sample failed\", error);\n                });\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/format-cells/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/format-cells/App.vue?vue&type=template&id=feb8fe8e&ts=true"
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/format-cells/App.vue?vue&type=template&id=feb8fe8e&ts=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n            class: \"control-section\",\n            style: { \"height\": \"calc(100vh - 250px)\" }\n        }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n                class: \"tablediv\",\n                style: { \"font-size\": \"14px\" }\n            }, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"rowdiv\" }, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"celldiv\" }, [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"table\", { width: \"100%\" }, [\n                            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tbody\", null, [\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", null, \" Generate an Excel workbook that demonstrates rich text, number formats, alignment, merged cells, fonts, borders, fills, and text wrapping. \")\n                                ]),\n                                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"tr\", null, [\n                                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"td\", { align: \"left\" }, [\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"br\"),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"input\", {\n                                            type: \"submit\",\n                                            id: \"formatcellsbtn\",\n                                            class: \"e-btn\",\n                                            value: \"Generate Excel\",\n                                            style: { \"width\": \"150px\", \"text-transform\": \"capitalize\" }\n                                        }),\n                                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", {\n                                            id: \"formatcells-error\",\n                                            role: \"alert\",\n                                            style: { \"display\": \"none\", \"color\": \"#a4262c\", \"margin-left\": \"12px\" }\n                                        })\n                                    ])\n                                ])\n                            ])\n                        ])\n                    ])\n                ])\n            ])\n        ], -1 /* HOISTED */),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"action-description\" }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \"This sample demonstrates how to format cells in an Excel workbook using the Vue XLSX library.\")\n        ], -1 /* HOISTED */),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"description\" }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \"Create an employee report and apply rich-text formatting, date and currency number formats, text alignment, merged cells, font styles, borders, background colors, text direction, indentation, and wrapped text.\"),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \"The employee photo is embedded in the generated workbook.\")\n        ], -1 /* HOISTED */)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/format-cells/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/excel/format-cells/App.vue"
/*!********************************************!*\
  !*** ./Samples/excel/format-cells/App.vue ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_feb8fe8e_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=feb8fe8e&ts=true */ \"./Samples/excel/format-cells/App.vue?vue&type=template&id=feb8fe8e&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/excel/format-cells/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_feb8fe8e_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/excel/format-cells/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/format-cells/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/format-cells/App.vue?vue&type=script&lang=ts"
/*!********************************************************************!*\
  !*** ./Samples/excel/format-cells/App.vue?vue&type=script&lang=ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/format-cells/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/format-cells/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/format-cells/App.vue?vue&type=template&id=feb8fe8e&ts=true"
/*!**********************************************************************************!*\
  !*** ./Samples/excel/format-cells/App.vue?vue&type=template&id=feb8fe8e&ts=true ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_feb8fe8e_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_feb8fe8e_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=feb8fe8e&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/format-cells/App.vue?vue&type=template&id=feb8fe8e&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/format-cells/App.vue?\n}");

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
/******/ 			"excel/format-cells/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/excel/format-cells/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;