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

/***/ "./Samples/word/header-footer/main.js"
/*!********************************************!*\
  !*** ./Samples/word/header-footer/main.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/word/header-footer/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/header-footer/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/header-footer/App.vue?vue&type=script&lang=ts"
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/header-footer/App.vue?vue&type=script&lang=ts ***!
  \*******************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-docx */ \"./node_modules/@syncfusion/ej2-docx/index.js\");\n\n\n\nvar resourceBase = 'https://document.syncfusion.com/content/word-resources/';\nfunction fetchBytes(url) {\n    return fetch(url, { cache: 'no-cache' })\n        .then(function (res) {\n        if (!res.ok) {\n            throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);\n        }\n        return res.arrayBuffer();\n    })\n        .then(function (buf) { return new Uint8Array(buf); });\n}\nfunction insertHeaderFooter(document, section, header, footer, headerText, borderType, logoBytes, includeNumPages) {\n    if (includeNumPages === void 0) { includeNumPages = false; }\n    var headerPar;\n    var table = header.appendTable();\n    table.tableFormat.borders.borderType = borderType;\n    table.resetCells(1, 2);\n    for (var r = 0; r < table.rows.length; r++) {\n        for (var c = 0; c < table.rows[r].cells.length; c++) {\n            table.rows[r].cells[c].width = 265;\n        }\n    }\n    // Logo\n    headerPar = table.rows[0].cells[0].appendParagraph();\n    headerPar.paragraphFormat.afterSpacing = 0;\n    var picture = headerPar.appendImage(logoBytes);\n    picture.width = 232.5;\n    picture.height = 54.75;\n    // Address\n    headerPar = table.rows[0].cells[1].appendParagraph();\n    headerPar.paragraphFormat.afterSpacing = 0;\n    var txt = headerPar.appendText('Company Headquarters,\\n2501 Aerial Center Parkway,\\nSuite 110, Morrisville, NC 27560,\\nTEL 1-888-936-8638.');\n    txt.characterFormat.fontSize = 12;\n    txt.characterFormat.characterSpacing = 1.7;\n    headerPar.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Right;\n    // Header text\n    headerPar = header.appendParagraph();\n    headerPar.paragraphFormat.horizontalAlignment = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ParagraphAlignment.Center;\n    txt = headerPar.appendText(headerText);\n    txt.characterFormat.characterSpacing = 1.7;\n    // Footer\n    var footerPar = footer.appendParagraph();\n    footerPar.paragraphFormat.tabs.addTab(523, _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TabJustification.Right, _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TabLeader.NoLeader);\n    footerPar.appendText('Copyright Northwind Inc. 2001 - 2017');\n    footerPar.appendText('\\tPage ');\n    footerPar.appendField('Page', _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.FieldType.Page);\n    if (includeNumPages) {\n        footerPar.appendText(' of ');\n        footerPar.appendField('TotalNumberOfPages', _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.FieldType.NumPages);\n    }\n    section.pageSetup.restartPageNumbering = true;\n    section.pageSetup.pageStartingNumber = 1;\n    section.pageSetup.pageNumberStyle = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.PageNumberStyle.Arabic;\n}\nfunction insertFirstPageHeaderFooter(document, section, logo) {\n    insertHeaderFooter(document, section, section.headersFooters.firstPageHeader, section.headersFooters.firstPageFooter, 'First Page Header', _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.None, logo);\n}\nfunction insertOddPageHeaderFooter(document, section, logo) {\n    insertHeaderFooter(document, section, section.headersFooters.oddHeader, section.headersFooters.oddFooter, 'Odd Page Header', _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.None, logo);\n}\nfunction insertEvenPageHeaderFooter(document, section, logo) {\n    insertHeaderFooter(document, section, section.headersFooters.evenHeader, section.headersFooters.evenFooter, 'Even Page Header', _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single, logo, true);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"WordHeaderFooter\",\n    setup: function () {\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            button.appendTo(\"#wordHeaderFooterBtn\");\n            var firstPageCheckbox = document.getElementById('differentFirstPage');\n            var oddEvenCheckbox = document.getElementById('differentOddEvenPages');\n            button.element.onclick = function () {\n                var differentFirstPage = firstPageCheckbox.checked;\n                var differentOddEvenPages = oddEvenCheckbox.checked;\n                Promise.all([\n                    fetchBytes(resourceBase + 'Northwind_logo.png'),\n                    fetchBytes(resourceBase + 'WinFAQ.txt')\n                ]).then(function (_a) {\n                    var logo = _a[0], textBytes = _a[1];\n                    var text = new TextDecoder('utf-16le').decode(textBytes);\n                    var doc = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.WordDocument.create();\n                    var section = doc.lastSection;\n                    if (differentFirstPage) {\n                        section.pageSetup.differentFirstPage = true;\n                        insertFirstPageHeaderFooter(doc, section, logo);\n                        if (differentOddEvenPages) {\n                            section.pageSetup.differentOddAndEvenPages = true;\n                            insertOddPageHeaderFooter(doc, section, logo);\n                            insertEvenPageHeaderFooter(doc, section, logo);\n                        }\n                        else {\n                            insertOddPageHeaderFooter(doc, section, logo);\n                        }\n                    }\n                    else if (differentOddEvenPages) {\n                        section.pageSetup.differentOddAndEvenPages = true;\n                        insertOddPageHeaderFooter(doc, section, logo);\n                        insertEvenPageHeaderFooter(doc, section, logo);\n                    }\n                    else {\n                        insertOddPageHeaderFooter(doc, section, logo);\n                    }\n                    var paragraph = section.body.paragraphs[0];\n                    paragraph.paragraphFormat.afterSpacing = 0;\n                    paragraph.appendText(text);\n                    doc.save('HeaderAndFooter.docx');\n                }).catch(function (err) {\n                    console.error('Generate DOCX failed:', err);\n                });\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/header-footer/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/header-footer/App.vue?vue&type=template&id=033e19fc&ts=true"
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/header-footer/App.vue?vue&type=template&id=033e19fc&ts=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tr><td> Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document. </td></tr><tr><td align=\\\"left\\\"><br><label style=\\\"display:inline-flex;align-items:center;\\\"><input type=\\\"checkbox\\\" id=\\\"differentFirstPage\\\" checked style=\\\"margin-right:8px;margin-top:0px;\\\"> Different first page </label></td></tr><tr><td align=\\\"left\\\"><label style=\\\"display:inline-flex;align-items:center;\\\"><input type=\\\"checkbox\\\" id=\\\"differentOddEvenPages\\\" checked style=\\\"margin-right:8px;margin-top:0px;\\\"> Different odd and even pages </label></td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"wordHeaderFooterBtn\\\" type=\\\"button\\\" class=\\\"e-btn\\\" value=\\\"Generate Document\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></table></div></div></div></div><div id=\\\"action-description\\\"><p>This sample demonstrates how to insert headers and footers to the Word document using JavaScript Word Library</p></div><div id=\\\"description\\\"><p> This sample creates a Word document with headers and footers that contain a logo, company address, header text and page number fields. The first page and odd/even pages can optionally have different headers and footers. </p><p><strong>Key Features</strong></p><ul><li><strong>Different first page</strong> — use a separate header and footer for the first page.</li><li><strong>Different odd and even pages</strong> — use separate headers and footers for odd and even pages.</li><li><strong>Page number fields</strong> — insert <code>Page</code> and <code>NumPages</code> fields in the footer.</li><li><strong>Tables and images</strong> — lay out the header using a table with an image.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-sections\\\">Working with Sections</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/header-footer/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/word/header-footer/App.vue"
/*!********************************************!*\
  !*** ./Samples/word/header-footer/App.vue ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_033e19fc_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=033e19fc&ts=true */ \"./Samples/word/header-footer/App.vue?vue&type=template&id=033e19fc&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/word/header-footer/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_033e19fc_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/word/header-footer/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/header-footer/App.vue?\n}");

/***/ },

/***/ "./Samples/word/header-footer/App.vue?vue&type=script&lang=ts"
/*!********************************************************************!*\
  !*** ./Samples/word/header-footer/App.vue?vue&type=script&lang=ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/header-footer/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/header-footer/App.vue?\n}");

/***/ },

/***/ "./Samples/word/header-footer/App.vue?vue&type=template&id=033e19fc&ts=true"
/*!**********************************************************************************!*\
  !*** ./Samples/word/header-footer/App.vue?vue&type=template&id=033e19fc&ts=true ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_033e19fc_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_033e19fc_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=033e19fc&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/header-footer/App.vue?vue&type=template&id=033e19fc&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/header-footer/App.vue?\n}");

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
/******/ 			"word/header-footer/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/word/header-footer/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;