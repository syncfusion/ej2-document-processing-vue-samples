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

/***/ "./Samples/excel/create/main.js"
/*!**************************************!*\
  !*** ./Samples/excel/create/main.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/excel/create/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/create/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/create/App.vue?vue&type=script&lang=ts"
/*!*************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/create/App.vue?vue&type=script&lang=ts ***!
  \*************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-xlsx */ \"./node_modules/@syncfusion/ej2-xlsx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"GettingStartedXlsIO\",\n    setup: function () {\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo(\"#gettingstartedbtn\");\n            btn.element.onclick = function () {\n                void generateGettingStarted();\n            };\n        });\n        /**\n         * Helper that loads a binary resource (workbook template or image) by URL.\n         */\n        function fetchBytes(url) {\n            return __awaiter(this, void 0, void 0, function () {\n                var response, _a;\n                return __generator(this, function (_b) {\n                    switch (_b.label) {\n                        case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];\n                        case 1:\n                            response = _b.sent();\n                            if (!response.ok)\n                                throw new Error(\"Failed to load \".concat(url, \": \").concat(response.status, \" \").concat(response.statusText));\n                            _a = Uint8Array.bind;\n                            return [4 /*yield*/, response.arrayBuffer()];\n                        case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];\n                    }\n                });\n            });\n        }\n        /**\n         * Builds an expense-report workbook from scratch: formatted cells, formulas,\n         * merged ranges, styles, and an embedded image, then downloads it.\n         */\n        function generateGettingStarted() {\n            return __awaiter(this, void 0, void 0, function () {\n                var imageBytes, workbook, sheet, accent, lightBand, grayText, column, row, column, thinEdge, boxBorder, row, column, banded, column, days, column;\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0: return [4 /*yield*/, fetchBytes('https://document.syncfusion.com/content/excel-resources/AdventureCycle.jpg')];\n                        case 1:\n                            imageBytes = _a.sent();\n                            workbook = _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.Workbook.create();\n                            sheet = workbook.activeSheet;\n                            accent = '0070C0';\n                            lightBand = 'DEEAF6';\n                            grayText = '595959';\n                            sheet.isGridLinesVisible = false;\n                            for (column = 1; column <= 4; column++)\n                                sheet.setColumnWidth(column, 30);\n                            sheet.setRowHeight(2, 40);\n                            sheet.setRowHeight(9, 24);\n                            sheet.range('A2:D2').merge();\n                            sheet.cell('A2').value = 'EXPENSE REPORT';\n                            sheet.cell('A2').style = {\n                                font: { name: 'Verdana', bold: true, size: 28, color: { rgb: accent } },\n                                alignment: { horizontal: 'center', vertical: 'center' }\n                            };\n                            sheet.addImage(imageBytes, 4, 3, 223, 72);\n                            sheet.cell('A4').value = 'Employee';\n                            sheet.cell('B4').value = 'Roger Federer';\n                            sheet.cell('A5').value = 'Department';\n                            sheet.cell('B5').value = 'Administration';\n                            for (row = 4; row <= 7; row++) {\n                                for (column = 1; column <= 2; column++) {\n                                    sheet.cell(row, column).style = {\n                                        font: {\n                                            name: 'Verdana',\n                                            bold: column === 1,\n                                            size: 11,\n                                            color: { rgb: column === 1 ? grayText : '404040' }\n                                        },\n                                        fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: lightBand } },\n                                        alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' }\n                                    };\n                                }\n                            }\n                            sheet.cell('A6').value = 'Week Ending';\n                            sheet.cell('B6').dateTime = new Date(2012, 9, 20);\n                            sheet.cell('B6').numberFormat = 'm/d/yyyy';\n                            sheet.cell('A7').value = 'Mileage Rate';\n                            sheet.cell('B7').number = 0.70;\n                            sheet.cell('B7').numberFormat = '$#,##0.00';\n                            thinEdge = function () { return ({ style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Thin, color: { rgb: 'B4C6E7' } }); };\n                            boxBorder = function () { return ({\n                                left: thinEdge(),\n                                right: thinEdge(),\n                                top: thinEdge(),\n                                bottom: thinEdge()\n                            }); };\n                            for (row = 9; row <= 20; row++) {\n                                for (column = 1; column <= 4; column++) {\n                                    banded = row > 9 && (row - 9) % 2 === 0;\n                                    sheet.cell(row, column).style = {\n                                        font: { name: 'Verdana', size: 11, color: { rgb: grayText } },\n                                        fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: banded ? 'F2F7FC' : 'FFFFFF' } },\n                                        border: boxBorder(),\n                                        alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' }\n                                    };\n                                }\n                            }\n                            ['Expenses', 'Day 1', 'Day 2', 'Day 3'].forEach(function (value, index) {\n                                sheet.cell(9, index + 1).value = value;\n                            });\n                            for (column = 1; column <= 4; column++) {\n                                sheet.cell(9, column).style = {\n                                    font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } },\n                                    fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: accent } },\n                                    border: boxBorder(),\n                                    alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' }\n                                };\n                            }\n                            ['Miles Driven', 'Miles Reimbursement', 'Parking and Tolls', 'Auto Rental',\n                                'Lodging', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Others', 'Total']\n                                .forEach(function (value, index) { return sheet.cell(10 + index, 1).value = value; });\n                            days = [\n                                [100, 0, 0, 0, 9, 12, 13, 9.5, 0],\n                                [145, 15, 0, 45, 9, 12, 15, 7, 0],\n                                [113, 17, 8, 45, 7, 11, 16, 7, 5]\n                            ];\n                            days.forEach(function (values, dayIndex) {\n                                var column = dayIndex + 2;\n                                var letter = String.fromCharCode(64 + column);\n                                sheet.cell(10, column).number = values[0];\n                                sheet.cell(11, column).formula = \"=(B7*\".concat(letter, \"10)\");\n                                for (var index = 1; index < values.length; index++) {\n                                    sheet.cell(11 + index, column).number = values[index];\n                                }\n                                sheet.cell(20, column).formula = \"=SUM(\".concat(letter, \"11:\").concat(letter, \"19)\");\n                                for (var row = 11; row <= 20; row++) {\n                                    sheet.cell(row, column).numberFormat = '$#,##0.00';\n                                }\n                            });\n                            for (column = 1; column <= 4; column++) {\n                                sheet.cell(20, column).style = {\n                                    font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } },\n                                    fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: accent } },\n                                    border: {\n                                        left: { style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Thin, color: { rgb: accent } },\n                                        right: { style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Thin, color: { rgb: accent } },\n                                        top: { style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Medium, color: { rgb: accent } },\n                                        bottom: { style: _syncfusion_ej2_xlsx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Medium, color: { rgb: accent } }\n                                    },\n                                    alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' }\n                                };\n                            }\n                            workbook.save().then(function (bytes) {\n                                var blob = new Blob([bytes.slice().buffer], {\n                                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'\n                                });\n                                var link = document.createElement('a');\n                                link.href = URL.createObjectURL(blob);\n                                link.download = 'GettingStarted.xlsx';\n                                document.body.appendChild(link);\n                                link.click();\n                                document.body.removeChild(link);\n                                URL.revokeObjectURL(link.href);\n                            });\n                            return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/create/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/create/App.vue?vue&type=template&id=0564e48c&ts=true"
/*!*************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/create/App.vue?vue&type=template&id=0564e48c&ts=true ***!
  \*************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\" style=\\\"height:calc(100vh - 250px);\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tbody><tr><td> Click the button to view an expense report workbook generated by the Vue XLSX Library. Please note that Microsoft Excel or an equivalent application is required to view the generated workbook. </td></tr><tr><td align=\\\"left\\\"><br><input type=\\\"submit\\\" id=\\\"gettingstartedbtn\\\" class=\\\"e-btn\\\" value=\\\"Generate Excel\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></tbody></table></div></div></div></div><div id=\\\"action-description\\\"><p> This sample creates an expense report workbook from scratch using the Vue XLSX library. </p></div><div id=\\\"description\\\"><p> This sample shows how to create an Excel workbook, add worksheets, and fill cells with data and formulas. It also covers cell styling and saving the completed workbook as an XLSX file. </p><p><strong>Key Features</strong></p><ul><li>Create and edit Excel workbooks.</li><li>Add and manage worksheets.</li><li>Set cell values and formulas.</li><li>Apply styles to individual cells.</li><li>Save workbooks as XLSX files.</li></ul><p><strong>Documentation Link</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/excel/excel-library/javascript/overview\\\">Getting Started</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/create/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/excel/create/App.vue"
/*!**************************************!*\
  !*** ./Samples/excel/create/App.vue ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_0564e48c_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=0564e48c&ts=true */ \"./Samples/excel/create/App.vue?vue&type=template&id=0564e48c&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/excel/create/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_0564e48c_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/excel/create/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/create/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/create/App.vue?vue&type=script&lang=ts"
/*!**************************************************************!*\
  !*** ./Samples/excel/create/App.vue?vue&type=script&lang=ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/create/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/create/App.vue?\n}");

/***/ },

/***/ "./Samples/excel/create/App.vue?vue&type=template&id=0564e48c&ts=true"
/*!****************************************************************************!*\
  !*** ./Samples/excel/create/App.vue?vue&type=template&id=0564e48c&ts=true ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_0564e48c_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_0564e48c_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=0564e48c&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/excel/create/App.vue?vue&type=template&id=0564e48c&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/excel/create/App.vue?\n}");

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
/******/ 			"excel/create/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/excel/create/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;