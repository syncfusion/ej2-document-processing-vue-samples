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

/***/ "./Samples/word/hello-world/main.js"
/*!******************************************!*\
  !*** ./Samples/word/hello-world/main.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/word/hello-world/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/hello-world/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/hello-world/App.vue?vue&type=script&lang=ts"
/*!*****************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/hello-world/App.vue?vue&type=script&lang=ts ***!
  \*****************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-docx */ \"./node_modules/@syncfusion/ej2-docx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\nvar MOUNTAIN_200_URL = \"https://document.syncfusion.com/content/word-resources/Mountain-200.png\";\nvar MOUNTAIN_300_URL = \"https://document.syncfusion.com/content/word-resources/Mountain-300.png\";\nvar ROAD_550_URL = \"https://document.syncfusion.com/content/word-resources/Road-550-W.png\";\nfunction fetchImageBytes(url) {\n    return __awaiter(this, void 0, void 0, function () {\n        var response, _a;\n        return __generator(this, function (_b) {\n            switch (_b.label) {\n                case 0: return [4 /*yield*/, fetch(url, { cache: \"no-cache\" })];\n                case 1:\n                    response = _b.sent();\n                    if (!response.ok) {\n                        throw new Error(\"Failed to load \".concat(url, \": \").concat(response.status, \" \").concat(response.statusText));\n                    }\n                    _a = Uint8Array.bind;\n                    return [4 /*yield*/, response.arrayBuffer()];\n                case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];\n            }\n        });\n    });\n}\nfunction appendDetail(cell, text) {\n    var paragraph = cell.appendParagraph();\n    paragraph.paragraphFormat.afterSpacing = 0;\n    paragraph.paragraphFormat.lineSpacing = 12;\n    paragraph.breakCharacterFormat.fontSize = 12;\n    paragraph.breakCharacterFormat.fontName = \"Times New Roman\";\n    var textRange = paragraph.appendText(text);\n    textRange.characterFormat.fontSize = 12;\n    textRange.characterFormat.fontName = \"Times New Roman\";\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"WordHelloWorld\",\n    setup: function () {\n        var _this = this;\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            button.appendTo(\"#wordGettingStartedBtn\");\n            button.element.onclick = function () { return __awaiter(_this, void 0, void 0, function () {\n                var mountain200, mountain300, road550, wordDocument, section, style, paragraph, textRange, table, picture;\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0: return [4 /*yield*/, fetchImageBytes(MOUNTAIN_200_URL)];\n                        case 1:\n                            mountain200 = _a.sent();\n                            return [4 /*yield*/, fetchImageBytes(MOUNTAIN_300_URL)];\n                        case 2:\n                            mountain300 = _a.sent();\n                            return [4 /*yield*/, fetchImageBytes(ROAD_550_URL)];\n                        case 3:\n                            road550 = _a.sent();\n                            wordDocument = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.WordDocument.create();\n                            section = wordDocument.sections[0];\n                            section.pageSetup.margins.all = 74;\n                            section.pageSetup.pageSize.width = 614;\n                            section.pageSetup.pageSize.height = 794;\n                            style = wordDocument.styles.getStyle(\"Normal\");\n                            style.characterFormat.fontName = \"Calibri\";\n                            style.characterFormat.fontSize = 11;\n                            style.paragraphFormat.beforeSpacing = 2;\n                            style.paragraphFormat.afterSpacing = 10;\n                            style.paragraphFormat.lineSpacing = 13.8;\n                            paragraph = section.body.paragraphs[0];\n                            paragraph.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltInStyle.Heading1);\n                            paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                            // Heading 1 style\n                            style = wordDocument.styles.getStyle('Heading1');\n                            style.characterFormat.fontName = 'Calibri Light';\n                            style.characterFormat.fontSize = 16;\n                            style.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.RoyalBlue;\n                            style.paragraphFormat.beforeSpacing = 12;\n                            style.paragraphFormat.afterSpacing = 10;\n                            style.paragraphFormat.keepLines = true;\n                            style.paragraphFormat.keepFollow = true;\n                            style.paragraphFormat.outlineLevel = 1;\n                            textRange = paragraph.appendText(\"Adventure Works Cycles\");\n                            textRange.characterFormat.fontSize = 18;\n                            textRange.characterFormat.fontName = \"Calibri\";\n                            paragraph = section.body.appendParagraph();\n                            paragraph.paragraphFormat.firstLineIndent = 38;\n                            paragraph.breakCharacterFormat.fontSize = 12;\n                            textRange = paragraph.appendText(\"Adventure Works Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is in Bothell, Washington with 290 employees, several regional sales teams are located throughout their market base.\");\n                            textRange.characterFormat.fontSize = 12;\n                            paragraph = section.body.appendParagraph();\n                            paragraph.paragraphFormat.firstLineIndent = 38;\n                            paragraph.breakCharacterFormat.fontSize = 12;\n                            textRange = paragraph.appendText(\"In 2000, AdventureWorks Cycles bought a small manufacturing plant, Importadores Neptuno, located in Mexico. Importadores Neptuno manufactures several critical subcomponents for the AdventureWorks Cycles product line. These subcomponents are shipped to the Bothell location for final product assembly. In 2001, Importadores Neptuno became the sole manufacturer and distributor of the touring bicycle product group.\");\n                            textRange.characterFormat.fontSize = 12;\n                            paragraph = section.body.appendParagraph();\n                            paragraph.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltInStyle.Heading1);\n                            paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Left;\n                            textRange = paragraph.appendText(\"Product Overview\");\n                            textRange.characterFormat.fontSize = 16;\n                            textRange.characterFormat.fontName = \"Calibri\";\n                            table = section.body.appendTable();\n                            table.resetCells(3, 2);\n                            table.tableFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.None;\n                            table.tableFormat.isAutoResized = true;\n                            paragraph = table.rows[0].cells[0].appendParagraph();\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.breakCharacterFormat.fontSize = 12;\n                            picture = paragraph.appendImage(mountain200, { width: 150, height: 100 });\n                            picture.textWrappingStyle = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TextWrappingStyle.TopAndBottom;\n                            picture.verticalOrigin = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.VerticalOrigin.Paragraph;\n                            picture.verticalPosition = 4.5;\n                            picture.horizontalOrigin = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.HorizontalOrigin.Column;\n                            picture.horizontalPosition = -2.15;\n                            paragraph = table.rows[0].cells[1].appendParagraph();\n                            paragraph.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltInStyle.Heading1);\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.paragraphFormat.lineSpacing = 12;\n                            paragraph.appendText(\"Mountain-200\");\n                            appendDetail(table.rows[0].cells[1], \"Product No: BK-M68B-38\");\n                            appendDetail(table.rows[0].cells[1], \"Size: 38\");\n                            appendDetail(table.rows[0].cells[1], \"Weight: 25\");\n                            appendDetail(table.rows[0].cells[1], \"Price: $2,294.99\");\n                            paragraph = table.rows[1].cells[0].appendParagraph();\n                            paragraph.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltInStyle.Heading1);\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.paragraphFormat.lineSpacing = 12;\n                            paragraph.appendText(\"Mountain-300\");\n                            appendDetail(table.rows[1].cells[0], \"Product No: BK-M47B-38\");\n                            appendDetail(table.rows[1].cells[0], \"Size: 35\");\n                            appendDetail(table.rows[1].cells[0], \"Weight: 22\");\n                            appendDetail(table.rows[1].cells[0], \"Price: $1,079.99\");\n                            paragraph = table.rows[1].cells[1].appendParagraph();\n                            paragraph.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltInStyle.Heading1);\n                            paragraph.paragraphFormat.lineSpacing = 12;\n                            picture = paragraph.appendImage(mountain300, { width: 150, height: 100 });\n                            picture.textWrappingStyle = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TextWrappingStyle.TopAndBottom;\n                            picture.verticalOrigin = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.VerticalOrigin.Paragraph;\n                            picture.verticalPosition = 8.2;\n                            picture.horizontalOrigin = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.HorizontalOrigin.Column;\n                            picture.horizontalPosition = -14.95;\n                            paragraph = table.rows[2].cells[0].appendParagraph();\n                            paragraph.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltInStyle.Heading1);\n                            paragraph.paragraphFormat.lineSpacing = 12;\n                            picture = paragraph.appendImage(road550, { width: 150, height: 100 });\n                            picture.textWrappingStyle = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TextWrappingStyle.TopAndBottom;\n                            picture.verticalOrigin = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.VerticalOrigin.Paragraph;\n                            picture.verticalPosition = 3.75;\n                            picture.horizontalOrigin = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.HorizontalOrigin.Column;\n                            picture.horizontalPosition = -5;\n                            paragraph = table.rows[2].cells[1].appendParagraph();\n                            paragraph.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltInStyle.Heading1);\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.paragraphFormat.lineSpacing = 12;\n                            paragraph.appendText(\"Road-150\");\n                            appendDetail(table.rows[2].cells[1], \"Product No: BK-R93R-44\");\n                            appendDetail(table.rows[2].cells[1], \"Size: 44\");\n                            appendDetail(table.rows[2].cells[1], \"Weight: 14\");\n                            appendDetail(table.rows[2].cells[1], \"Price: $3,578.27\");\n                            wordDocument.save(\"HelloWorld.docx\");\n                            return [2 /*return*/];\n                    }\n                });\n            }); };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/hello-world/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/hello-world/App.vue?vue&type=template&id=53f73490&ts=true"
/*!*****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/hello-world/App.vue?vue&type=template&id=53f73490&ts=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tbody><tr><td> Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"wordGettingStartedBtn\\\" type=\\\"button\\\" class=\\\"e-btn\\\" value=\\\"Generate Document\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></tbody></table></div></div></div></div><div id=\\\"action-description\\\"><p> This sample demonstrates how to create a simple Word document with text, image and table using Syncfusion JavaScript Word Library. </p></div><div id=\\\"description\\\"><p> This sample demonstrates how to create a simple Word document with text, image and table using Syncfusion JavaScript Word Library. </p><p><strong>Key Features</strong></p><ul><li><strong>Document and page setup</strong> — create a document and set section margins and page size.</li><li><strong>Styles</strong> — update the Normal style and add a Heading 1 paragraph style.</li><li><strong>paragraphs</strong> — add body paragraphs and text.</li><li><strong>Tables and images</strong> — build a borderless table and insert product pictures with <code>paragraph.appendImage</code>.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/getting-started\\\">Getting Started</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-word-document\\\">Working with Word Document</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-paragraph\\\">Working with Paragraph</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables\\\">Working with Tables</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-images\\\">Working with Images</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/hello-world/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/word/hello-world/App.vue"
/*!******************************************!*\
  !*** ./Samples/word/hello-world/App.vue ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_53f73490_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=53f73490&ts=true */ \"./Samples/word/hello-world/App.vue?vue&type=template&id=53f73490&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/word/hello-world/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_53f73490_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/word/hello-world/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/hello-world/App.vue?\n}");

/***/ },

/***/ "./Samples/word/hello-world/App.vue?vue&type=script&lang=ts"
/*!******************************************************************!*\
  !*** ./Samples/word/hello-world/App.vue?vue&type=script&lang=ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/hello-world/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/hello-world/App.vue?\n}");

/***/ },

/***/ "./Samples/word/hello-world/App.vue?vue&type=template&id=53f73490&ts=true"
/*!********************************************************************************!*\
  !*** ./Samples/word/hello-world/App.vue?vue&type=template&id=53f73490&ts=true ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_53f73490_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_53f73490_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=53f73490&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/hello-world/App.vue?vue&type=template&id=53f73490&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/hello-world/App.vue?\n}");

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
/******/ 			"word/hello-world/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/word/hello-world/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;