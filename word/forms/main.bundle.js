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

/***/ "./Samples/word/forms/main.js"
/*!************************************!*\
  !*** ./Samples/word/forms/main.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/word/forms/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/forms/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/forms/App.vue?vue&type=script&lang=ts"
/*!***********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/forms/App.vue?vue&type=script&lang=ts ***!
  \***********************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-docx */ \"./node_modules/@syncfusion/ej2-docx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"WordForms\",\n    setup: function () {\n        var _this = this;\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            button.appendTo(\"#wordFormsBtn\");\n            button.element.onclick = function () { return __awaiter(_this, void 0, void 0, function () {\n                var response, imageBytes, _a, doc, section, table, row, cellPara, picture, txt, txtField, dropField;\n                return __generator(this, function (_b) {\n                    switch (_b.label) {\n                        case 0: return [4 /*yield*/, fetch('https://document.syncfusion.com/content/word-resources/Image.jpg', { cache: 'no-cache' })];\n                        case 1:\n                            response = _b.sent();\n                            if (!response.ok) {\n                                throw new Error('Failed to fetch image: ' + response.status + ' ' + response.statusText);\n                            }\n                            _a = Uint8Array.bind;\n                            return [4 /*yield*/, response.arrayBuffer()];\n                        case 2:\n                            imageBytes = new (_a.apply(Uint8Array, [void 0, _b.sent()]))();\n                            doc = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.WordDocument.create();\n                            section = doc.lastSection;\n                            section.pageSetup.margins.all = 30;\n                            section.pageSetup.pageSize.width = 600;\n                            section.pageSetup.pageSize.height = 600;\n                            table = section.body.appendTable();\n                            table.resetCells(1, 2);\n                            row = table.rows[0];\n                            row.height = 25;\n                            cellPara = row.cells[0].appendParagraph();\n                            picture = cellPara.appendImage(imageBytes);\n                            picture.height = 80;\n                            picture.width = 180;\n                            cellPara = row.cells[1].appendParagraph();\n                            row.cells[1].cellFormat.verticalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TableCellVerticalAlignment.Center;\n                            row.cells[1].cellFormat.backColor = '#ADD7FF';\n                            txt = cellPara.appendText('Job Application Form');\n                            cellPara.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                            txt.characterFormat.bold = true;\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 18;\n                            row.cells[0].width = 200;\n                            row.cells[1].width = 300;\n                            row.cells[1].cellFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single;\n                            /* General Information */\n                            table = section.body.appendTable();\n                            table.tableFormat.paddings.all = 5.4;\n                            table.resetCells(2, 1);\n                            row = table.rows[0];\n                            row.height = 20;\n                            row.cells[0].width = 500;\n                            cellPara = row.cells[0].appendParagraph();\n                            row.cells[0].cellFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Thick;\n                            row.cells[0].cellFormat.borders.color = '#9BCDFF';\n                            row.cells[0].cellFormat.backColor = '#C6E3FF';\n                            row.cells[0].cellFormat.verticalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TableCellVerticalAlignment.Center;\n                            txt = cellPara.appendText(' General Information');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.bold = true;\n                            txt.characterFormat.fontSize = 11;\n                            row = table.rows[1];\n                            row.cells[0].width = 500;\n                            row.cells[0].cellFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single;\n                            row.cells[0].cellFormat.borders.color = '#9BCDFF';\n                            row.cells[0].cellFormat.backColor = '#DEEFFF';\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText(' Full Name: ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            txtField = cellPara.appendTextFormField('John');\n                            txtField.textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.MidnightBlue;\n                            txtField.textRange.characterFormat.fontName = 'Arial';\n                            txtField.textRange.characterFormat.fontSize = 11;\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText(' Birth Date: ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            txtField = cellPara.appendTextFormField('BirthDayField', new Date().toLocaleDateString());\n                            txtField.stringFormat = 'M/d/yyyy';\n                            txtField.type = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TextFormFieldType.DateText;\n                            txtField.textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.MidnightBlue;\n                            txtField.textRange.characterFormat.fontName = 'Arial';\n                            txtField.textRange.characterFormat.fontSize = 11;\n                            txtField.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.MidnightBlue;\n                            txtField.characterFormat.fontName = 'Arial';\n                            txtField.characterFormat.fontSize = 11;\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText(' Address: ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            txtField = cellPara.appendTextFormField('221b Baker Street');\n                            txtField.type = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TextFormFieldType.RegularText;\n                            txtField.textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.MidnightBlue;\n                            txtField.textRange.characterFormat.fontName = 'Arial';\n                            txtField.textRange.characterFormat.fontSize = 11;\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText(' Phone: ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            txtField = cellPara.appendTextFormField('(206)555-3412');\n                            txtField.textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.MidnightBlue;\n                            txtField.textRange.characterFormat.fontName = 'Arial';\n                            txtField.textRange.characterFormat.fontSize = 11;\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText(' Email: ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            txtField = cellPara.appendTextFormField('John@company.com');\n                            txtField.textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.MidnightBlue;\n                            txtField.textRange.characterFormat.fontName = 'Arial';\n                            txtField.textRange.characterFormat.fontSize = 11;\n                            /* Educational Qualification */\n                            table = section.body.appendTable();\n                            table.resetCells(2, 1);\n                            table.tableFormat.paddings.all = 5.4;\n                            row = table.rows[0];\n                            row.height = 20;\n                            row.cells[0].width = 500;\n                            cellPara = row.cells[0].appendParagraph();\n                            row.cells[0].cellFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Thick;\n                            row.cells[0].cellFormat.borders.color = '#9BCDFF';\n                            row.cells[0].cellFormat.backColor = '#C6E3FF';\n                            row.cells[0].cellFormat.verticalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TableCellVerticalAlignment.Center;\n                            txt = cellPara.appendText(' Educational Qualification');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.bold = true;\n                            txt.characterFormat.fontSize = 11;\n                            row = table.rows[1];\n                            cellPara = row.cells[0].appendParagraph();\n                            row.cells[0].width = 500;\n                            row.cells[0].cellFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single;\n                            row.cells[0].cellFormat.borders.color = '#9BCDFF';\n                            row.cells[0].cellFormat.backColor = '#DEEFFF';\n                            txt = cellPara.appendText(' Type: ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            dropField = cellPara.appendDropDownFormField();\n                            dropField.dropDownItems.add('Higher');\n                            dropField.dropDownItems.add('Vocational');\n                            dropField.dropDownItems.add('Universal');\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText(' Institution: ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            txtField = cellPara.appendTextFormField('Michigan University');\n                            txtField.textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.MidnightBlue;\n                            txtField.textRange.characterFormat.fontName = 'Arial';\n                            txtField.characterFormat.fontSize = 11;\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText(' Programming Languages:');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 11;\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText('     C#:          ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 9;\n                            dropField = cellPara.appendDropDownFormField();\n                            dropField.dropDownItems.add('Perfect');\n                            dropField.dropDownItems.add('Good');\n                            dropField.dropDownItems.add('Excellent');\n                            cellPara = row.cells[0].appendParagraph();\n                            txt = cellPara.appendText('     VB:          ');\n                            txt.characterFormat.fontName = 'Arial';\n                            txt.characterFormat.fontSize = 9;\n                            dropField = cellPara.appendDropDownFormField();\n                            dropField.dropDownItems.add('Perfect');\n                            dropField.dropDownItems.add('Good');\n                            dropField.dropDownItems.add('Excellent');\n                            doc.save('Forms.docx');\n                            return [2 /*return*/];\n                    }\n                });\n            }); };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/forms/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/forms/App.vue?vue&type=template&id=4dc13760&ts=true"
/*!***********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/forms/App.vue?vue&type=template&id=4dc13760&ts=true ***!
  \***********************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tr><td> Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"wordFormsBtn\\\" type=\\\"button\\\" class=\\\"e-btn\\\" value=\\\"Generate Document\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></table></div></div></div></div><div id=\\\"action-description\\\"> This sample demonstrates how to create a simple job application form and fill the form using the Syncfusion JavaScript Library. </div><div id=\\\"description\\\"><p> This sample creates a job application form in a Word document with text, date and drop-down form fields using the Syncfusion JavaScript Word Library. </p><p><strong>Key Features</strong></p><ul><li><strong>appendTextFormField</strong> — add regular text and date form fields with default values.</li><li><strong>appendDropDownFormField</strong> — add drop-down form fields with a list of items.</li><li><strong>Tables and images</strong> — lay out the form using formatted tables and a logo image.</li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/forms/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/word/forms/App.vue"
/*!************************************!*\
  !*** ./Samples/word/forms/App.vue ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_4dc13760_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=4dc13760&ts=true */ \"./Samples/word/forms/App.vue?vue&type=template&id=4dc13760&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/word/forms/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_4dc13760_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/word/forms/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/forms/App.vue?\n}");

/***/ },

/***/ "./Samples/word/forms/App.vue?vue&type=script&lang=ts"
/*!************************************************************!*\
  !*** ./Samples/word/forms/App.vue?vue&type=script&lang=ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/forms/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/forms/App.vue?\n}");

/***/ },

/***/ "./Samples/word/forms/App.vue?vue&type=template&id=4dc13760&ts=true"
/*!**************************************************************************!*\
  !*** ./Samples/word/forms/App.vue?vue&type=template&id=4dc13760&ts=true ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_4dc13760_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_4dc13760_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=4dc13760&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/forms/App.vue?vue&type=template&id=4dc13760&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/forms/App.vue?\n}");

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
/******/ 			"word/forms/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/word/forms/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;