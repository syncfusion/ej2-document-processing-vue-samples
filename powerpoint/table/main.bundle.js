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

/***/ "./Samples/powerpoint/table/main.js"
/*!******************************************!*\
  !*** ./Samples/powerpoint/table/main.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/powerpoint/table/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/table/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/table/App.vue?vue&type=script&lang=ts"
/*!*****************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/table/App.vue?vue&type=script&lang=ts ***!
  \*****************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-pptx */ \"./node_modules/@syncfusion/ej2-pptx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: 'TableInPowerPoint',\n    setup: function () {\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo('#tableBtn');\n            btn.element.onclick = function () {\n                void createAndDownloadTablePresentation();\n            };\n        });\n        function createAndDownloadTablePresentation() {\n            var _a, _b;\n            return __awaiter(this, void 0, void 0, function () {\n                var presentation, slide, titleTextBox, titleTextBody, titleParagraph, titleTextPart, table, headerValues, columnIndex, headerCell, headerTextBody, headerParagraph, headerTextPart, salesData, rowIndex, columnIndex, dataCell, cellTextBody, cellParagraph, cellTextPart;\n                return __generator(this, function (_c) {\n                    switch (_c.label) {\n                        case 0:\n                            presentation = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.Presentation.create();\n                            slide = presentation.slides.add({\n                                layout: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.SlideLayoutType.Blank\n                            });\n                            titleTextBox = slide.shapes.addTextBox({\n                                bounds: {\n                                    x: 1.17 * 72,\n                                    y: 0,\n                                    width: 11 * 72,\n                                    height: 1.76 * 72,\n                                },\n                                name: 'Title',\n                            });\n                            titleTextBody = titleTextBox.textBody;\n                            titleParagraph = titleTextBody === null || titleTextBody === void 0 ? void 0 : titleTextBody.addParagraph();\n                            if (titleParagraph) {\n                                titleParagraph.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Center;\n                                titleTextPart = titleParagraph.addTextPart('TARGET VS PERFORMANCE');\n                                titleTextPart.font.fontName = 'Arial';\n                                titleTextPart.font.fontSize = 28;\n                                titleTextPart.font.bold = true;\n                            }\n                            table = slide.shapes.addTable({\n                                rows: 10,\n                                columns: 9,\n                                title: 'PerformanceTable',\n                                bounds: {\n                                    x: 0.86 * 72,\n                                    y: 1.33 * 72,\n                                    width: 11.9 * 72,\n                                    height: 5.26 * 72,\n                                },\n                            });\n                            headerValues = [\n                                'Month',\n                                'Product A',\n                                'Product B',\n                                'Product C',\n                                'Product D',\n                                'Product E',\n                                'Product F',\n                                'Average',\n                                'Target',\n                            ];\n                            for (columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {\n                                headerCell = table.getCell(0, columnIndex);\n                                headerCell.setDirectCellProperties({\n                                    anchor: 'ctr',\n                                });\n                                headerTextBody = headerCell.textBody;\n                                if (!headerTextBody) {\n                                    continue;\n                                }\n                                headerParagraph = (_a = headerTextBody.paragraphs[0]) !== null && _a !== void 0 ? _a : headerTextBody.addParagraph();\n                                headerParagraph.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Center;\n                                headerTextPart = headerParagraph.addTextPart(headerValues[columnIndex]);\n                                headerTextPart.font.fontName = 'Arial';\n                                headerTextPart.font.fontSize = 14;\n                                headerTextPart.font.bold = true;\n                            }\n                            salesData = [\n                                ['Jan', '20000', '4200', '8000', '12000', '4700', '15000', '9000', '10000'],\n                                ['Feb', '30000', '12000', '4200', '14000', '12000', '16000', '12000', '15000'],\n                                ['Mar', '43000', '30000', '15000', '20000', '15000', '11000', '22000', '20000'],\n                                ['Apr', '35000', '27000', '21000', '25000', '21000', '14000', '23800', '25000'],\n                                ['May', '40000', '33000', '26000', '30000', '25000', '17000', '28500', '30000'],\n                                ['Jun', '50000', '41000', '33000', '36000', '33000', '20000', '35500', '35000'],\n                                ['Jul', '55000', '45000', '39000', '40000', '37000', '22000', '39700', '40000'],\n                                ['Aug', '60000', '48000', '42000', '45000', '40000', '25000', '43300', '45000'],\n                                ['Sep', '63000', '52000', '48000', '48000', '44000', '27000', '46700', '50000'],\n                            ];\n                            // Populate table rows.\n                            for (rowIndex = 0; rowIndex < salesData.length; rowIndex++) {\n                                for (columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {\n                                    dataCell = table.getCell(rowIndex + 1, columnIndex);\n                                    cellTextBody = dataCell.textBody;\n                                    if (!cellTextBody) {\n                                        continue;\n                                    }\n                                    cellParagraph = (_b = cellTextBody.paragraphs[0]) !== null && _b !== void 0 ? _b : cellTextBody.addParagraph();\n                                    cellParagraph.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Left;\n                                    cellTextPart = cellParagraph.addTextPart(salesData[rowIndex][columnIndex]);\n                                    cellTextPart.font.fontName = 'Arial';\n                                    cellTextPart.font.fontSize = 14;\n                                }\n                            }\n                            // Save & Download\n                            return [4 /*yield*/, presentation.save('TablePresentation.pptx')];\n                        case 1:\n                            // Save & Download\n                            _c.sent();\n                            return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        return {};\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/table/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/table/App.vue?vue&type=template&id=8317fa60&ts=true"
/*!*****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/table/App.vue?vue&type=template&id=8317fa60&ts=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\" Main control section for the table sample. \"),\n        _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tr><td> Click the button to view a PowerPoint presentation generated. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"tableBtn\\\" class=\\\"e-btn\\\" value=\\\"Create Presentation\\\" style=\\\"width:150px;text-transform:capitalize;\\\" type=\\\"button\\\"></td></tr></table></div></div></div></div>\", 1)),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\" Provides a short description of the sample. \"),\n        _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"action-description\" }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\" This sample demonstrates how to create and customize a table in a PowerPoint presentation using the \"),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"a\", {\n                    href: \"https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview\",\n                    style: { \"text-decoration\": \"none\" }\n                }, \"Javascript PowerPoint Library\"),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\". \")\n            ])\n        ], -1 /* HOISTED */)),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\" Provides detailed information about the sample features. \"),\n        _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"description\\\"><p> This sample demonstrates the table creation and formatting features of the Syncfusion Vue PowerPoint Library. </p><!-- Lists the primary features supported by the table. --><p><strong>Key Features</strong></p><ul><li><strong>Table creation</strong> - Creates structured tables in PowerPoint presentations. </li><li><strong>Table formatting</strong> - Applies formatting such as cell background colors, font styles, and text alignment. </li><li><strong>Header styling</strong> - Formats the header row with bold text, white font color, and blue background. </li><li><strong>Alternating row colors</strong> - Applies alternating background colors to data rows for better readability. </li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/working-with-tables\\\">Working with Tables</a></li></ul></div>\", 1))\n    ]));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/table/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/powerpoint/table/App.vue"
/*!******************************************!*\
  !*** ./Samples/powerpoint/table/App.vue ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_8317fa60_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=8317fa60&ts=true */ \"./Samples/powerpoint/table/App.vue?vue&type=template&id=8317fa60&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/powerpoint/table/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_8317fa60_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/powerpoint/table/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/table/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/table/App.vue?vue&type=script&lang=ts"
/*!******************************************************************!*\
  !*** ./Samples/powerpoint/table/App.vue?vue&type=script&lang=ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/table/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/table/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/table/App.vue?vue&type=template&id=8317fa60&ts=true"
/*!********************************************************************************!*\
  !*** ./Samples/powerpoint/table/App.vue?vue&type=template&id=8317fa60&ts=true ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_8317fa60_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_8317fa60_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=8317fa60&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/table/App.vue?vue&type=template&id=8317fa60&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/table/App.vue?\n}");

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
/******/ 			"powerpoint/table/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/powerpoint/table/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;