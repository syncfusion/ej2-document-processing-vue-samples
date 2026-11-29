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

/***/ "./Samples/word/format-table/main.js"
/*!*******************************************!*\
  !*** ./Samples/word/format-table/main.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/word/format-table/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/format-table/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/format-table/App.vue?vue&type=script&lang=ts"
/*!******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/format-table/App.vue?vue&type=script&lang=ts ***!
  \******************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-docx */ \"./node_modules/@syncfusion/ej2-docx/index.js\");\n\n\n\nvar resourceBase = 'https://document.syncfusion.com/content/word-resources/';\nvar imageNames = ['Apple_Juice.png', 'Grape_Juice.png', 'Hot_Soup.png'];\nfunction fetchBytes(url) {\n    return fetch(url, { cache: 'no-cache' })\n        .then(function (res) {\n        if (!res.ok) {\n            throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);\n        }\n        return res.arrayBuffer();\n    })\n        .then(function (buf) { return new Uint8Array(buf); });\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"WordFormatTable\",\n    setup: function () {\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            button.appendTo(\"#wordFormatTableBtn\");\n            button.element.onclick = function () {\n                Promise.all(imageNames.map(function (n) { return fetchBytes(resourceBase + encodeURIComponent(n)); }))\n                    .then(function (images) {\n                    var document = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.WordDocument.create();\n                    var section = document.sections[0];\n                    section.pageSetup.margins.all = 50;\n                    section.pageSetup.differentFirstPage = true;\n                    var paragraph = section.body.paragraphs[0];\n                    var textRange;\n                    // ---------------- Table Cell Spacing ----------------\n                    textRange = paragraph.appendTextRange();\n                    textRange.text = 'Table Cell spacing...';\n                    textRange.characterFormat.fontSize = 14;\n                    section.body.appendParagraph();\n                    var table = section.body.appendTable();\n                    table.resetCells(25, 5);\n                    table.tableFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.DotDash;\n                    table.tableFormat.paddings.all = 5;\n                    table.tableFormat.cellSpacing = 2;\n                    for (var r = 0; r < table.rows.length; r++) {\n                        table.rows[r].rowFormat.isBreakAcrossPages = true;\n                    }\n                    table.rows[0].isHeader = true;\n                    for (var i = 0; i < table.rows[0].cells.length; i++) {\n                        var cell = table.rows[0].cells[i];\n                        paragraph = cell.paragraphs[0] || cell.appendParagraph();\n                        paragraph.paragraphFormat.afterSpacing = 0;\n                        paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                        textRange = paragraph.appendTextRange();\n                        textRange.text = 'Header ' + (i + 1);\n                        textRange.characterFormat.fontName = 'Bitstream Vera Serif';\n                        textRange.characterFormat.fontSize = 10;\n                        textRange.characterFormat.bold = true;\n                        textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.DarkBlue;\n                        cell.cellFormat.backColor = 'CBD3E2';\n                    }\n                    for (var i = 1; i < table.rows.length; i++) {\n                        for (var j = 0; j < 5; j++) {\n                            var cell = table.rows[i].cells[j];\n                            paragraph = cell.paragraphs[0] || cell.appendParagraph();\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                            textRange = paragraph.appendTextRange();\n                            textRange.text = 'Cell ' + i + ' , ' + (j + 1);\n                            textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.Orange;\n                            textRange.characterFormat.bold = true;\n                            cell.cellFormat.backColor = i % 2 === 1 ? 'E7EBF5' : 'F6F9FF';\n                        }\n                    }\n                    table.autoFit(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.AutoFitType.FitToContent);\n                    // ---------------- Nested Table ----------------\n                    section.body.appendParagraph();\n                    paragraph = section.body.appendParagraph();\n                    paragraph.paragraphFormat.pageBreakBefore = true;\n                    textRange = paragraph.appendTextRange();\n                    textRange.text = 'Nested Table...';\n                    textRange.characterFormat.fontSize = 14;\n                    section.body.appendParagraph();\n                    table = section.body.appendTable();\n                    table.resetCells(5, 3);\n                    table.tableFormat.paddings.all = 5;\n                    table.tableFormat.cellSpacing = 2.5;\n                    table.tableFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.DotDash;\n                    for (var i = 0; i < table.rows.length; i++) {\n                        for (var j = 0; j < 3; j++) {\n                            var cell = table.rows[i].cells[j];\n                            paragraph = cell.paragraphs[0] || cell.appendParagraph();\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                            textRange = paragraph.appendTextRange();\n                            if (i === 0) {\n                                textRange.text = 'Header ' + (j + 1);\n                                textRange.characterFormat.fontName = 'Bitstream Vera Serif';\n                                textRange.characterFormat.fontSize = 10;\n                                textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.DarkBlue;\n                                cell.cellFormat.backColor = 'F29732';\n                            }\n                            else {\n                                textRange.text = i === 2 && j === 2 ? 'Nested Table' : 'Cell ' + i + ' , ' + (j + 1);\n                                textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.Orange;\n                            }\n                            textRange.characterFormat.bold = true;\n                            if (j === 2) {\n                                cell.width = 200;\n                            }\n                        }\n                    }\n                    // Adding a nested table.\n                    var nestTable = table.rows[2].cells[2].appendTable();\n                    nestTable.resetCells(3, 3);\n                    nestTable.tableFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.DotDash;\n                    nestTable.tableFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TableAlignment.Center;\n                    for (var i = 0; i < nestTable.rows.length; i++) {\n                        for (var j = 0; j < 3; j++) {\n                            var cell = nestTable.rows[i].cells[j];\n                            paragraph = cell.paragraphs[0] || cell.appendParagraph();\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                            cell.cellFormat.backColor = 'E7EBF5';\n                            textRange = paragraph.appendTextRange();\n                            textRange.text = 'Cell ' + i + ' , ' + (j + 1);\n                            textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.Black;\n                            textRange.characterFormat.bold = true;\n                        }\n                    }\n                    nestTable.autoFit(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.AutoFitType.FitToContent);\n                    table.autoFit(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.AutoFitType.FitToWindow);\n                    // ---------------- Table with Images ----------------\n                    section = document.addSection();\n                    paragraph = section.body.appendParagraph();\n                    textRange = paragraph.appendTextRange();\n                    textRange.text = 'Table with Images';\n                    textRange.characterFormat.fontSize = 13;\n                    textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.DarkBlue;\n                    textRange.characterFormat.bold = true;\n                    section.body.appendParagraph();\n                    table = section.body.appendTable();\n                    table.resetCells(1, 3);\n                    var headings = ['SNO', 'Drinks', 'Showcase Image'];\n                    table.rows[0].height = 25;\n                    for (var i = 0; i < 3; i++) {\n                        var cell = table.rows[0].cells[i];\n                        paragraph = cell.paragraphs[0] || cell.appendParagraph();\n                        paragraph.paragraphFormat.afterSpacing = 0;\n                        paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                        textRange = paragraph.appendTextRange();\n                        textRange.text = headings[i];\n                        textRange.characterFormat.bold = true;\n                        textRange.characterFormat.fontName = 'Cambria';\n                        textRange.characterFormat.fontSize = 11;\n                        textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.White;\n                        if (i === 0) {\n                            cell.width = 50;\n                        }\n                        if (i === 2) {\n                            cell.width = 200;\n                        }\n                        cell.cellFormat.verticalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TableCellVerticalAlignment.Center;\n                        cell.cellFormat.backColor = '9DA1BE';\n                        cell.cellFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single;\n                    }\n                    var names = ['Apple Juice', 'Grape Juice', 'Hot Soup'];\n                    for (var k = 0; k < names.length; k++) {\n                        var row = table.appendRow();\n                        var values = [String(k + 1), names[k]];\n                        for (var c = 0; c < 2; c++) {\n                            paragraph = row.cells[c].paragraphs[0] || row.cells[c].appendParagraph();\n                            paragraph.paragraphFormat.afterSpacing = 0;\n                            paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                            textRange = paragraph.appendTextRange();\n                            textRange.text = values[c];\n                            textRange.characterFormat.bold = true;\n                            textRange.characterFormat.fontSize = 10;\n                            if (c === 1) {\n                                textRange.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.DarkSlateBlue;\n                            }\n                        }\n                        paragraph = row.cells[2].paragraphs[0] || row.cells[2].appendParagraph();\n                        paragraph.paragraphFormat.afterSpacing = 0;\n                        paragraph.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n                        paragraph.appendImage(images[k]);\n                        for (var c = 0; c < 3; c++) {\n                            row.cells[c].cellFormat.verticalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TableCellVerticalAlignment.Center;\n                            row.cells[c].cellFormat.borders.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single;\n                            row.cells[c].cellFormat.backColor = 'D9DFEF';\n                        }\n                    }\n                    table.autoFit(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.AutoFitType.FixedColumnWidth);\n                    document.save('FormatTable.docx');\n                }).catch(function (err) {\n                    console.error('Generate DOCX failed:', err);\n                });\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/format-table/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/format-table/App.vue?vue&type=template&id=ce87c4ea&ts=true"
/*!******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/format-table/App.vue?vue&type=template&id=ce87c4ea&ts=true ***!
  \******************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tr><td> Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"wordFormatTableBtn\\\" type=\\\"button\\\" class=\\\"e-btn\\\" value=\\\"Generate Document\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></table></div></div></div></div><div id=\\\"action-description\\\"><p>This sample demonstrates how to format the tables in the Word document using JavaScript Word Library.</p></div><div id=\\\"description\\\"><p> This sample creates a Word document with formatted tables: a table with cell spacing and borders, a nested table, and a table containing images. </p><p><strong>Key Features</strong></p><ul><li><strong>Cell spacing, padding and borders</strong> — configure through <code>tableFormat</code>.</li><li><strong>Nested tables</strong> — add a table inside a cell.</li><li><strong>Auto fit</strong> — fit to content, window or fixed column width.</li><li><strong>Images in cells</strong> — insert pictures with vertical alignment and shading.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables\\\">Working with Tables</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/format-table/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/word/format-table/App.vue"
/*!*******************************************!*\
  !*** ./Samples/word/format-table/App.vue ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_ce87c4ea_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=ce87c4ea&ts=true */ \"./Samples/word/format-table/App.vue?vue&type=template&id=ce87c4ea&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/word/format-table/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_ce87c4ea_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/word/format-table/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/format-table/App.vue?\n}");

/***/ },

/***/ "./Samples/word/format-table/App.vue?vue&type=script&lang=ts"
/*!*******************************************************************!*\
  !*** ./Samples/word/format-table/App.vue?vue&type=script&lang=ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/format-table/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/format-table/App.vue?\n}");

/***/ },

/***/ "./Samples/word/format-table/App.vue?vue&type=template&id=ce87c4ea&ts=true"
/*!*********************************************************************************!*\
  !*** ./Samples/word/format-table/App.vue?vue&type=template&id=ce87c4ea&ts=true ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_ce87c4ea_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_ce87c4ea_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=ce87c4ea&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/format-table/App.vue?vue&type=template&id=ce87c4ea&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/format-table/App.vue?\n}");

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
/******/ 			"word/format-table/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/word/format-table/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;