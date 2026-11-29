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

/***/ "./Samples/word/form-filling-and-protection/main.js"
/*!**********************************************************!*\
  !*** ./Samples/word/form-filling-and-protection/main.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/word/form-filling-and-protection/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/form-filling-and-protection/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/form-filling-and-protection/App.vue?vue&type=script&lang=ts"
/*!*********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/form-filling-and-protection/App.vue?vue&type=script&lang=ts ***!
  \*********************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-docx */ \"./node_modules/@syncfusion/ej2-docx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n// Collections may be exposed as arrays or as list objects with toArray().\nvar toList = function (c) { return Array.isArray(c) ? c : c.toArray(); };\nfunction generate() {\n    return __awaiter(this, void 0, void 0, function () {\n        var res, document, _a, _b, _c, body, day, today, formatted, cellPara, table0, para1, table2, table3, contact, setText, setLines, addItems, status, csharp, platform, f;\n        return __generator(this, function (_d) {\n            switch (_d.label) {\n                case 0: return [4 /*yield*/, fetch('https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx', { cache: 'no-cache' })];\n                case 1:\n                    res = _d.sent();\n                    if (!res.ok) {\n                        throw new Error('Failed to fetch input document: ' + res.status + ' ' + res.statusText);\n                    }\n                    _b = (_a = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.WordDocument).load;\n                    _c = Uint8Array.bind;\n                    return [4 /*yield*/, res.arrayBuffer()];\n                case 2:\n                    document = _b.apply(_a, [new (_c.apply(Uint8Array, [void 0, _d.sent()]))()]);\n                    body = toList(document.sections[0].body.items);\n                    day = 86400000, today = new Date();\n                    formatted = [];\n                    cellPara = function (t, r, c) {\n                        return toList(toList(t.rows[r].cells[c].items)[0].items);\n                    };\n                    table0 = body[0];\n                    para1 = toList(body[1].items);\n                    table2 = body[2];\n                    table3 = body[3];\n                    contact = body[5];\n                    setText = function (cc, text) {\n                        var tr = toList(cc.paragraphItems)[0];\n                        tr.text = text;\n                        cc.contentControlProperties.lockContents = true;\n                        formatted.push(tr);\n                    };\n                    setLines = function (cc, lines) {\n                        cc.paragraphItems.clear();\n                        cc.contentControlProperties.multiline = true;\n                        for (var i = 0; i < lines.length; i++) {\n                            if (i > 0) {\n                                cc.paragraphItems.add(new _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Break(_syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.BreakType.LineBreak));\n                            }\n                            var tr = new _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.TextRange(document);\n                            cc.paragraphItems.add(tr);\n                            tr.text = lines[i];\n                            formatted.push(tr);\n                        }\n                        cc.contentControlProperties.lockContents = true;\n                    };\n                    addItems = function (cc, names) {\n                        for (var i = 0; i < names.length; i++) {\n                            var li = new _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.ContentControlListItem();\n                            li.displayText = names[i];\n                            li.value = String(i + 2);\n                            cc.contentControlProperties.contentControlListItems.add(li);\n                        }\n                    };\n                    status = cellPara(table0, 0, 1)[2];\n                    setText(status, 'In-Progress');\n                    addItems(status, ['Testing', 'Review', 'Completed']);\n                    // ReportDate: last item of paragraph 1\n                    setText(para1[para1.length - 1], today.toLocaleDateString());\n                    // Project details table\n                    setText(cellPara(table2, 0, 1)[0], 'Website for Adventure works cycle'); // ProjectName\n                    setText(cellPara(table2, 0, 3)[0], 'Nancy Davolio'); // ProjectManager\n                    setText(cellPara(table2, 1, 1)[0], '10'); // TeamSize\n                    setText(cellPara(table2, 1, 3)[0], 'Adventure Works Cycle'); // TeamName\n                    csharp = cellPara(table2, 2, 1)[0];\n                    csharp.contentControlProperties.lockContents = true;\n                    csharp.contentControlProperties.isChecked = true;\n                    platform = cellPara(table2, 2, 3)[0];\n                    setText(platform, 'ASP.NET');\n                    addItems(platform, ['ASP.NET MVC', 'ASP.NET Core', 'Blazor']);\n                    setText(cellPara(table2, 3, 1)[0], new Date(today.getTime() - 6 * day).toLocaleDateString()); // StartDate\n                    setText(cellPara(table2, 3, 3)[1], new Date(today.getTime() - 1 * day).toLocaleDateString()); // EndDate\n                    // Vision / Issues / Milestones table (cell 1: [space text, cc])\n                    setText(cellPara(table3, 0, 1)[1], 'Launch a website on ' +\n                        new Date(today.getTime() + 50 * day).toLocaleDateString() +\n                        ' that allows customers to purchase products online and reflects Adventure Works Cycle ' +\n                        'having the highest quality and the best products in its category.');\n                    setText(cellPara(table3, 1, 1)[1], 'By the end of next month, if we do not have a finalized product image, ' +\n                        'we will not be able to meet our deployment deadline.');\n                    setLines(cellPara(table3, 2, 1)[1], ['Framed the basic structure of website.', ' Applied for design review.']);\n                    setLines(cellPara(table3, 3, 1)[1], ['Prepare design files for development.',\n                        ' Start development - Sprint 1 (Homepage & Product Detail Page).']);\n                    setLines(cellPara(table3, 4, 1)[1], [\n                        new Date(today.getTime() + 15 * day).toLocaleDateString() + ' : Design Approval',\n                        ' ' + new Date(today.getTime() + 30 * day).toLocaleDateString() + ' : Development Begins',\n                        ' ' + new Date(today.getTime() + 45 * day).toLocaleDateString() + ' : Deployment'\n                    ]);\n                    // Block content control\n                    contact.contentControlProperties.lockContents = true;\n                    for (f = 0; f < formatted.length; f++) {\n                        formatted[f].characterFormat.fontName = 'Century Gothic';\n                        formatted[f].characterFormat.fontSize = 12;\n                        formatted[f].characterFormat.textColor = _syncfusion_ej2_docx__WEBPACK_IMPORTED_MODULE_2__.Color.Black;\n                    }\n                    document.save('FormFillingAndProtection.docx');\n                    return [2 /*return*/];\n            }\n        });\n    });\n}\nfunction downloadTemplate(url, fileName) {\n    fetch(url, { cache: 'no-cache' })\n        .then(function (res) {\n        if (!res.ok) {\n            throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);\n        }\n        return res.blob();\n    })\n        .then(function (blob) {\n        var objectUrl = URL.createObjectURL(blob);\n        var a = document.createElement('a');\n        a.href = objectUrl;\n        a.download = fileName;\n        document.body.appendChild(a);\n        a.click();\n        document.body.removeChild(a);\n        URL.revokeObjectURL(objectUrl);\n    })\n        .catch(function (err) { console.error('View Template failed:', err); });\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: \"WordFormFillingAndProtection\",\n    setup: function () {\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            var viewBtn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            viewBtn.appendTo(\"#wordViewTemplateFormFillingBtn\");\n            viewBtn.element.onclick = function () {\n                downloadTemplate(\"https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx\", \"ContentControlTemplate.docx\");\n            };\n            button.appendTo(\"#wordFormFillingBtn\");\n            button.element.onclick = function () {\n                generate()\n                    .catch(function (err) { console.error('Generate DOCX failed:', err); });\n            };\n        });\n        return {};\n    },\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/form-filling-and-protection/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/form-filling-and-protection/App.vue?vue&type=template&id=044504b2&ts=true"
/*!*********************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/form-filling-and-protection/App.vue?vue&type=template&id=044504b2&ts=true ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tbody><tr><td> Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"wordViewTemplateFormFillingBtn\\\" type=\\\"button\\\" class=\\\"e-btn\\\" value=\\\"View Template\\\" style=\\\"width:150px;text-transform:capitalize;\\\"><input id=\\\"wordFormFillingBtn\\\" type=\\\"button\\\" class=\\\"e-btn\\\" value=\\\"Generate Document\\\" style=\\\"width:150px;text-transform:capitalize;margin-left:10px;\\\"></td></tr></tbody></table></div></div></div></div><div id=\\\"action-description\\\"><p>This sample demonstrates how to fill a form and protect the content controls in an existing Word document using the Syncfusion JavaScript Library.</p></div><div id=\\\"description\\\"><p>This sample loads a Word template that contains content controls, fills the text, date, drop-down and check box content controls with data, and locks their contents to protect them from editing, then downloads the updated DOCX document using the Syncfusion JavaScript Word Library.</p><p><strong>Key Features</strong></p><ul><li><strong>Fill content controls</strong> — set the text of inline content controls in tables and paragraphs.</li><li><strong>Drop-down and check box</strong> — add list items to a drop-down content control and check a check box content control.</li><li><strong>Protect content</strong> — set <code>lockContents</code> on inline and block content controls.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-content-controls\\\">Working with Content Controls</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/form-filling-and-protection/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/word/form-filling-and-protection/App.vue"
/*!**********************************************************!*\
  !*** ./Samples/word/form-filling-and-protection/App.vue ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_044504b2_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=044504b2&ts=true */ \"./Samples/word/form-filling-and-protection/App.vue?vue&type=template&id=044504b2&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/word/form-filling-and-protection/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_044504b2_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/word/form-filling-and-protection/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/form-filling-and-protection/App.vue?\n}");

/***/ },

/***/ "./Samples/word/form-filling-and-protection/App.vue?vue&type=script&lang=ts"
/*!**********************************************************************************!*\
  !*** ./Samples/word/form-filling-and-protection/App.vue?vue&type=script&lang=ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/form-filling-and-protection/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/form-filling-and-protection/App.vue?\n}");

/***/ },

/***/ "./Samples/word/form-filling-and-protection/App.vue?vue&type=template&id=044504b2&ts=true"
/*!************************************************************************************************!*\
  !*** ./Samples/word/form-filling-and-protection/App.vue?vue&type=template&id=044504b2&ts=true ***!
  \************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_044504b2_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_044504b2_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=044504b2&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/word/form-filling-and-protection/App.vue?vue&type=template&id=044504b2&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/word/form-filling-and-protection/App.vue?\n}");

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
/******/ 			"word/form-filling-and-protection/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/word/form-filling-and-protection/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;