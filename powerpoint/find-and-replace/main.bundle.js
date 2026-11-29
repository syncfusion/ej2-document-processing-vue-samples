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

/***/ "./Samples/powerpoint/find-and-replace/main.js"
/*!*****************************************************!*\
  !*** ./Samples/powerpoint/find-and-replace/main.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/powerpoint/find-and-replace/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/find-and-replace/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/find-and-replace/App.vue?vue&type=script&lang=ts"
/*!****************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/find-and-replace/App.vue?vue&type=script&lang=ts ***!
  \****************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-pptx */ \"./node_modules/@syncfusion/ej2-pptx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: 'FindAndReplacePptx',\n    setup: function () {\n        var inputTemplateUrl = 'https://document.syncfusion.com/content/powerpoint-resources/FindAndReplaceInput.pptx';\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var viewButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            viewButton.appendTo('#viewTemplate');\n            viewButton.element.onclick = function () {\n                downloadTemplate(inputTemplateUrl, 'FindAndReplaceInput.pptx');\n            };\n            var replaceButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            replaceButton.appendTo('#findAndReplace');\n            replaceButton.element.onclick = function () {\n                void findAndReplace();\n            };\n            var findUsingElement = document.getElementById('findUsing');\n            if (findUsingElement) {\n                findUsingElement.onchange = function (e) {\n                    isFindUsingChanged(e.target);\n                };\n            }\n        });\n        function isFindUsingChanged(element) {\n            var selectedValue = element.value;\n            var findTextContainer = document.getElementById('findTextContainer');\n            var findRegexContainer = document.getElementById('findRegexContainer');\n            var matchCase = document.getElementById('matchCase');\n            var matchWholeWord = document.getElementById('matchWholeWord');\n            var replaceFirst = document.getElementById('replaceFirst');\n            if (selectedValue === '1') {\n                findTextContainer.style.display = 'none';\n                findRegexContainer.style.display = 'block';\n                matchCase.checked = false;\n                matchWholeWord.checked = false;\n                replaceFirst.checked = false;\n                matchCase.disabled = true;\n                matchWholeWord.disabled = true;\n            }\n            else {\n                findTextContainer.style.display = 'block';\n                findRegexContainer.style.display = 'none';\n                matchCase.checked = false;\n                matchWholeWord.checked = false;\n                replaceFirst.checked = false;\n                matchCase.disabled = false;\n                matchWholeWord.disabled = false;\n            }\n        }\n        function downloadTemplate(url, fileName) {\n            fetch(url, { cache: 'no-cache' })\n                .then(function (res) {\n                if (!res.ok) {\n                    throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);\n                }\n                return res.blob();\n            })\n                .then(function (blob) {\n                var objectUrl = URL.createObjectURL(blob);\n                var a = document.createElement('a');\n                a.href = objectUrl;\n                a.download = fileName;\n                document.body.appendChild(a);\n                a.click();\n                document.body.removeChild(a);\n                URL.revokeObjectURL(objectUrl);\n            })\n                .catch(function (err) {\n                console.error('View Template failed:', err);\n            });\n        }\n        function findAndReplace() {\n            return __awaiter(this, void 0, void 0, function () {\n                var response, pptxBytes, _a, presentation, findUsing, replaceFirst, findText, replaceText, matchCase, matchWholeWord, textSelection, textSelections, _i, textSelections_1, textSelection, regexPattern, replaceText, regex, textSelections, _b, textSelections_2, textSelection;\n                return __generator(this, function (_c) {\n                    switch (_c.label) {\n                        case 0: return [4 /*yield*/, fetch(inputTemplateUrl)];\n                        case 1:\n                            response = _c.sent();\n                            _a = Uint8Array.bind;\n                            return [4 /*yield*/, response.arrayBuffer()];\n                        case 2:\n                            pptxBytes = new (_a.apply(Uint8Array, [void 0, _c.sent()]))();\n                            return [4 /*yield*/, _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.Presentation.open(pptxBytes)];\n                        case 3:\n                            presentation = _c.sent();\n                            findUsing = document.getElementById('findUsing').value;\n                            replaceFirst = document.getElementById('replaceFirst').checked;\n                            if (findUsing === '0') {\n                                findText = document.getElementById('findText').value;\n                                replaceText = document.getElementById('replaceText').value;\n                                matchCase = document.getElementById('matchCase').checked;\n                                matchWholeWord = document.getElementById('matchWholeWord')\n                                    .checked;\n                                if (replaceFirst) {\n                                    textSelection = presentation.find(findText, matchCase, matchWholeWord);\n                                    if (textSelection) {\n                                        textSelection.getAsOneTextPart().text = replaceText;\n                                    }\n                                }\n                                else {\n                                    textSelections = presentation.findAll(findText, matchCase, matchWholeWord);\n                                    for (_i = 0, textSelections_1 = textSelections; _i < textSelections_1.length; _i++) {\n                                        textSelection = textSelections_1[_i];\n                                        textSelection.getAsOneTextPart().text = replaceText;\n                                    }\n                                }\n                            }\n                            else {\n                                regexPattern = document.getElementById('findRegex').value;\n                                replaceText = document.getElementById('replaceTextRegex')\n                                    .value;\n                                regex = new RegExp(regexPattern, 'g');\n                                textSelections = presentation.findAll(regex);\n                                for (_b = 0, textSelections_2 = textSelections; _b < textSelections_2.length; _b++) {\n                                    textSelection = textSelections_2[_b];\n                                    textSelection.getAsOneTextPart().text = replaceText;\n                                }\n                            }\n                            return [4 /*yield*/, presentation.save('FindAndReplace.pptx')];\n                        case 4:\n                            _c.sent();\n                            return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        return {};\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/find-and-replace/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/find-and-replace/App.vue?vue&type=template&id=4fd1aa88&ts=true"
/*!****************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/find-and-replace/App.vue?vue&type=template&id=4fd1aa88&ts=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div style=\\\"font-size:14px;\\\"> Click the button to view the generated PowerPoint document. Please note that Microsoft PowerPoint Viewer or Microsoft PowerPoint is required to view the resultant PowerPoint document. <div style=\\\"margin-top:10px;display:flex;align-items:center;\\\"><span style=\\\"margin-right:10px;\\\">Find using:</span><select id=\\\"findUsing\\\" class=\\\"e-input\\\" style=\\\"width:auto;\\\"><option value=\\\"0\\\" selected>Text</option><option value=\\\"1\\\">Regex</option></select></div><div style=\\\"margin-top:10px;display:flex;align-items:center;flex-wrap:wrap;\\\" id=\\\"findTextContainer\\\"><span style=\\\"margin-right:10px;\\\">Text to Find :</span><input type=\\\"text\\\" id=\\\"findText\\\" class=\\\"e-input\\\" value=\\\"{product}\\\" style=\\\"width:300px;margin-right:20px;\\\"><span style=\\\"margin-right:10px;\\\">Text to Replace :</span><input type=\\\"text\\\" id=\\\"replaceText\\\" class=\\\"e-input\\\" value=\\\"Service\\\" style=\\\"width:300px;\\\"></div><div style=\\\"margin-top:10px;display:none;align-items:center;flex-wrap:wrap;\\\" id=\\\"findRegexContainer\\\"><span style=\\\"margin-right:10px;\\\">Regex to Find :</span><input type=\\\"text\\\" id=\\\"findRegex\\\" class=\\\"e-input\\\" value=\\\"{[A-Za-z]+}\\\" style=\\\"width:300px;margin-right:20px;\\\"><span style=\\\"margin-right:10px;\\\">Text to Replace :</span><input type=\\\"text\\\" id=\\\"replaceTextRegex\\\" class=\\\"e-input\\\" value=\\\"Service\\\" style=\\\"width:300px;\\\"></div><div style=\\\"margin-top:10px;display:flex;align-items:center;flex-wrap:wrap;\\\"><label style=\\\"display:inline-flex;align-items:center;margin-right:25px;font-weight:normal;cursor:pointer;\\\"><input type=\\\"checkbox\\\" id=\\\"matchCase\\\" style=\\\"margin-right:8px;margin-top:0px;\\\"> Match case </label><label style=\\\"display:inline-flex;align-items:center;margin-right:25px;font-weight:normal;cursor:pointer;\\\"><input type=\\\"checkbox\\\" id=\\\"matchWholeWord\\\" style=\\\"margin-right:8px;margin-top:0px;\\\"> Match whole word </label><label style=\\\"display:inline-flex;align-items:center;font-weight:normal;cursor:pointer;\\\"><input type=\\\"checkbox\\\" id=\\\"replaceFirst\\\" style=\\\"margin-right:8px;margin-top:0px;\\\"> Replace only the first occurrence </label></div><div style=\\\"margin-top:15px;\\\"><button type=\\\"button\\\" id=\\\"viewTemplate\\\" class=\\\"e-btn\\\" style=\\\"margin-right:10px;\\\"> View Input Template </button><button type=\\\"button\\\" id=\\\"findAndReplace\\\" class=\\\"e-btn\\\"> Replace </button></div></div></div><div id=\\\"action-description\\\"><p>This sample demonstrates how to find and replace text in a PowerPoint presentation using the <a href=\\\"https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview\\\" style=\\\"text-decoration:none;\\\">JavaScript PowerPoint library</a>.</p></div><div id=\\\"description\\\"><p>This sample demonstrates how to find and replace text in an existing PowerPoint presentation using text matching or regular expressions.</p><p><strong>Key Features</strong></p><ul><li><strong>Find using text</strong> - Find and replace text with options to match case and whole word.</li><li><strong>Find using regular expressions</strong> - Search and replace text based on regex patterns.</li><li><strong>Replace first or all occurrences</strong> - Replace only the first occurrence or all occurrences across the presentation.</li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/find-and-replace/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/powerpoint/find-and-replace/App.vue"
/*!*****************************************************!*\
  !*** ./Samples/powerpoint/find-and-replace/App.vue ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_4fd1aa88_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=4fd1aa88&ts=true */ \"./Samples/powerpoint/find-and-replace/App.vue?vue&type=template&id=4fd1aa88&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/powerpoint/find-and-replace/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_4fd1aa88_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/powerpoint/find-and-replace/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/find-and-replace/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/find-and-replace/App.vue?vue&type=script&lang=ts"
/*!*****************************************************************************!*\
  !*** ./Samples/powerpoint/find-and-replace/App.vue?vue&type=script&lang=ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/find-and-replace/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/find-and-replace/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/find-and-replace/App.vue?vue&type=template&id=4fd1aa88&ts=true"
/*!*******************************************************************************************!*\
  !*** ./Samples/powerpoint/find-and-replace/App.vue?vue&type=template&id=4fd1aa88&ts=true ***!
  \*******************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_4fd1aa88_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_4fd1aa88_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=4fd1aa88&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/find-and-replace/App.vue?vue&type=template&id=4fd1aa88&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/find-and-replace/App.vue?\n}");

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
/******/ 			"powerpoint/find-and-replace/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/powerpoint/find-and-replace/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;