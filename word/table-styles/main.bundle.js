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

/***/ "./Samples/word/table-styles/main.js"
/*!*******************************************!*\
  !*** ./Samples/word/table-styles/main.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/word/table-styles/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/table-styles/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/table-styles/App.vue?vue&type=script&lang=ts"
/*!******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/table-styles/App.vue?vue&type=script&lang=ts ***!
  \******************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-docx */ \"./node_modules/@syncfusion/ej2-docx/index.js\");\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"WordTableStyles\",\n    setup: function () {\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            button.appendTo(\"#wordTableStylesBtn\");\n            button.element.onclick = function () {\n                var doc = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.WordDocument.create();\n                var section = doc.sections[0];\n                var table = section.body.appendTable();\n                table.resetCells(11, 6);\n                var data = [\n                    [\"Supplier ID\", \"Company Name\", \"Contact Name\", \"Address\", \"City\", \"Country\"],\n                    [\"1\", \"Exotic Liquids\", \"Charlotte Cooper\", \"49 Gilbert St.\", \"London\", \"UK\"],\n                    [\"2\", \"New Orleans Cajun Delights\", \"Shelley Burke\", \"P.O. Box 78934\", \"New Orleans\", \"USA\"],\n                    [\"3\", \"Grandma Kelly's Homestead\", \"Regina Murphy\", \"707 Oxford Rd.\", \"Ann Arbor\", \"USA\"],\n                    [\"4\", \"Tokyo Traders\", \"Yoshi Nagase\", \"9-8 Sekimai Musashino-shi\", \"Tokyo\", \"Japan\"],\n                    [\"5\", \"Cooperativa de Quesos 'Las Cabras'\", \"Antonio del Valle Saavedra\", \"Calle del Rosal 4\", \"Oviedo\", \"Spain\"],\n                    [\"6\", \"Mayumi's\", \"Mayumi Ohno\", \"92 Setsuko Chuo-ku\", \"Osaka\", \"Japan\"],\n                    [\"7\", \"Pavlova, Ltd.\", \"Ian Devling\", \"74 Rose St. Moonie Ponds\", \"Melbourne\", \"Australia\"],\n                    [\"8\", \"Specialty Biscuits, Ltd.\", \"Peter Wilson\", \"29 King's Way\", \"Manchester\", \"UK\"],\n                    [\"9\", \"PB Knäckebröd AB\", \"Lars Peterson\", \"Kaloadagatan 13\", \"Göteborg\", \"Sweden\"],\n                    [\"10\", \"Refrescos Americanas LTDA\", \"Carlos Diaz\", \"Av. das Americanas 12.890\", \"São Paulo\", \"Brazil\"],\n                ];\n                for (var row = 0; row < data.length; row++) {\n                    for (var col = 0; col < data[row].length; col++) {\n                        table.rows[row].cells[col].appendParagraph().appendText(data[row][col]);\n                    }\n                }\n                var builtInStyle = document.getElementById(\"wordTableStylesRadio1\");\n                if (builtInStyle && builtInStyle.checked) {\n                    table.applyStyle(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BuiltinTableStyle.LightShading);\n                }\n                else {\n                    var borderColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.Black;\n                    var tableStyle = doc.addTableStyle(\"Tablestyle\");\n                    tableStyle.tableProperties.rowStripe = 1;\n                    tableStyle.tableProperties.columnStripe = 1;\n                    tableStyle.tableProperties.leftIndent = 0;\n                    tableStyle.tableProperties.paddings.top = 0;\n                    tableStyle.tableProperties.paddings.bottom = 0;\n                    tableStyle.tableProperties.paddings.left = 5.4;\n                    tableStyle.tableProperties.paddings.right = 5.4;\n                    var borders = tableStyle.tableProperties.borders;\n                    borders.top.borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single;\n                    borders.top.lineWidth = 1;\n                    borders.top.color = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.AliceBlue;\n                    var otherBorders = [borders.bottom, borders.left, borders.right, borders.horizontal];\n                    for (var i = 0; i < otherBorders.length; i++) {\n                        otherBorders[i].borderType = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BorderStyle.Single;\n                        otherBorders[i].lineWidth = 1;\n                        otherBorders[i].color = borderColor;\n                    }\n                    borders.space = 0;\n                    var firstRowStyle = tableStyle.conditionalFormattingStyles.add(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ConditionalFormattingType.FirstRow);\n                    firstRowStyle.characterFormat.bold = true;\n                    firstRowStyle.characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.White;\n                    firstRowStyle.cellProperties.backgroundColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.Blue;\n                    var firstColumnStyle = tableStyle.conditionalFormattingStyles.add(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ConditionalFormattingType.FirstColumn);\n                    firstColumnStyle.characterFormat.bold = true;\n                    var oddRowBandingStyle = tableStyle.conditionalFormattingStyles.add(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ConditionalFormattingType.OddRowBand);\n                    oddRowBandingStyle.cellProperties.backgroundColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.WhiteSmoke;\n                    table.applyStyle(\"Tablestyle\");\n                }\n                var bytes = doc.saveSync();\n                var copy = new Uint8Array(bytes.byteLength);\n                copy.set(bytes);\n                var blob = new Blob([copy.buffer], {\n                    type: \"application/vnd.openxmlformats-officedocument.wordprocessingml.document\",\n                });\n                var url = URL.createObjectURL(blob);\n                var anchor = document.createElement(\"a\");\n                anchor.href = url;\n                anchor.download = \"TableStyles.docx\";\n                document.body.appendChild(anchor);\n                anchor.click();\n                document.body.removeChild(anchor);\n                URL.revokeObjectURL(url);\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/table-styles/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/table-styles/App.vue?vue&type=template&id=823dd458&ts=true"
/*!******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/table-styles/App.vue?vue&type=template&id=823dd458&ts=true ***!
  \******************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><div style=\\\"margin-top:10px;font-size:14px;\\\"> Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document. <div style=\\\"margin-top:10px;\\\"><div><input type=\\\"radio\\\" id=\\\"wordTableStylesRadio1\\\" name=\\\"wordTableStylesGroup\\\" value=\\\"Built-in\\\" checked=\\\"checked\\\"><label for=\\\"wordTableStylesRadio1\\\" style=\\\"font-size:13px;font-weight:normal;text-align:match-parent;\\\" data-toggle=\\\"tooltip\\\">Built-In Styles</label>   <input type=\\\"radio\\\" id=\\\"wordTableStylesRadio2\\\" name=\\\"wordTableStylesGroup\\\" value=\\\"custom\\\"><label for=\\\"wordTableStylesRadio2\\\" style=\\\"font-size:13px;font-weight:normal;text-align:match-parent;\\\" data-toggle=\\\"tooltip\\\">Custom Styles</label></div><div style=\\\"margin-top:8px;\\\"><input id=\\\"wordTableStylesBtn\\\" name=\\\"Button\\\" class=\\\"e-btn\\\" type=\\\"submit\\\" value=\\\"Generate Document\\\" style=\\\"text-transform:capitalize;\\\"></div></div></div></div></div></div></div><div id=\\\"action-description\\\"><p> This sample demonstrates applying built-in and custom table styles to a table using the JavaScript Word Library. </p></div><div id=\\\"description\\\"><p> Choose <strong>Built-In Styles</strong> to apply <code>BuiltinTableStyle.LightShading</code>, or <strong>Custom Styles</strong> to create a table style with borders, padding, and conditional formatting, then download the generated document. </p><p><strong>Key Features</strong></p><ul><li><strong>Built-in table styles</strong> — apply a predefined style with <code>table.applyStyle</code>.</li><li><strong>Custom table styles</strong> — define borders, padding, and conditional formatting, then apply the style by name.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables\\\">Working with Tables</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables#working-with-table-style\\\">Working with TableStyle</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/table-styles/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/word/table-styles/App.vue"
/*!*******************************************!*\
  !*** ./Samples/word/table-styles/App.vue ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_823dd458_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=823dd458&ts=true */ \"./Samples/word/table-styles/App.vue?vue&type=template&id=823dd458&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/word/table-styles/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_823dd458_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/word/table-styles/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/table-styles/App.vue?\n}");

/***/ },

/***/ "./Samples/word/table-styles/App.vue?vue&type=script&lang=ts"
/*!*******************************************************************!*\
  !*** ./Samples/word/table-styles/App.vue?vue&type=script&lang=ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/table-styles/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/table-styles/App.vue?\n}");

/***/ },

/***/ "./Samples/word/table-styles/App.vue?vue&type=template&id=823dd458&ts=true"
/*!*********************************************************************************!*\
  !*** ./Samples/word/table-styles/App.vue?vue&type=template&id=823dd458&ts=true ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_823dd458_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_823dd458_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=823dd458&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/table-styles/App.vue?vue&type=template&id=823dd458&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/table-styles/App.vue?\n}");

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
/******/ 			"word/table-styles/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/word/table-styles/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;